<script setup lang="ts">
// A round of the listening game: the Beet, the bouquet (a blossom for each right answer), a button that plays the two tones,
// the answers, and after an answer the feedback with a hint and buttons to compare. It shows the core's state, emits
// the actions "heard", "answer", "next" and "again", and plays the tones itself (src/ui/audio.ts).
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { announce } from "@lernapps/tooling/a11y";
import { createStorage } from "@lernapps/tooling/storage";
import { translator } from "@lernapps/tooling/i18n";
import type { Input } from "@lernapps/app-templates/interactive";
import { layoutMeadow, levelOf, SING_TOLERANCE_CENTS, type MeadowBloom, type State } from "../core/index.ts";
import { LEVELS } from "../data/levels.ts";
import { playHz, playInterval, playTone } from "./audio.ts";
import { centsFromTarget, listen, TUNE_SETTLE_MS } from "./pitch.ts";
import Bouquet from "./Bouquet.vue";
import { hintFor } from "./hint.ts";
import { meadowImage } from "./meadow-image.ts";
import de from "../messages/de.json";

const props = defineProps<{ state: State; lang: string }>();
const emit = defineEmits<{ input: [input: Input] }>();
const t = translator(de as Record<string, string>);

/** What the device keeps: the meadow and the Beete filled so far (rule storage-through-wrapper). */
interface Saved {
  meadow: MeadowBloom[];
  completed: string[];
}
const storage = createStorage("intervall-garten");
const isSaved = (value: unknown): value is Saved =>
  typeof value === "object" &&
  value !== null &&
  Array.isArray((value as Saved).meadow) &&
  Array.isArray((value as Saved).completed);

/** Hands the core what the device kept; called when the page starts and when the Beet changes. */
function restore(): void {
  const saved = storage.load("garden", isSaved);
  if (saved !== undefined)
    emit("input", {
      kind: "action",
      name: "restore",
      value: { meadow: saved.meadow.map(({ kind, turn }) => ({ kind, turn })), completed: saved.completed },
    });
}
/** The browser's media devices, taken once the page is in the browser (the build renders without one). */
const devices = ref<MediaDevices | undefined>(undefined);
onMounted(() => {
  devices.value = navigator.mediaDevices;
  restore();
});
watch([() => props.state.route, () => props.state.seed], restore);
// Only a meadow with blossoms is saved: a fresh state of a new Beet is empty until the core has restored the kept one.
watch([() => props.state.meadow, () => props.state.completed], ([meadow, completed]) => {
  if (meadow.length > 0 || completed.length > 0) storage.save("garden", { meadow, completed });
});

const layout = computed(() => layoutMeadow(props.state.meadow));
const beete = computed(() =>
  LEVELS.map((entry) => {
    const done = props.state.completed.includes(entry.route);
    const locked = entry.opensAfter !== null && !props.state.completed.includes(entry.opensAfter);
    return { route: entry.route, done, locked, before: entry.opensAfter };
  }),
);
const lockedBy = computed(() => {
  const before = levelOf(props.state.route).opensAfter;
  return before === null ? "" : (t(`level.${before}`).split(" · ")[0] ?? "");
});

const image = ref("");
const link = ref<HTMLAnchorElement | null>(null);
const saveFailed = ref(false);
/** Draws the meadow as a picture and hands it to the learner as a download. */
async function saveImage(): Promise<void> {
  saveFailed.value = false;
  try {
    const picture = await meadowImage(layout.value.blooms, layout.value.size);
    if (image.value !== "") URL.revokeObjectURL(image.value);
    image.value = URL.createObjectURL(picture);
    await nextTick();
    link.value?.click();
  } catch {
    saveFailed.value = true;
  }
}

const level = computed(() => levelOf(props.state.route));
const playButton = ref<HTMLButtonElement | null>(null);
/** The text of an answer: its name, and where the Beet asks for it, its second name too. */
function label(id: string): string {
  return t(`${level.value.enharmonic ? "answer.also" : "answer"}.${id}`);
}
const correctName = computed(() => t(`answer.${props.state.task.correct}`));
const chosenName = computed(() => (props.state.chosen === null ? "" : t(`answer.${props.state.chosen}`)));
const hint = computed(() =>
  level.value.sing
    ? ""
    : hintFor(de as Record<string, string>, t, level.value, props.state.task.correct, props.state.chosen ?? ""),
);
const chosenExample = computed(
  () => level.value.answers.find((answer) => answer.id === props.state.chosen)?.example ?? 0,
);

function play(): void {
  const { task } = props.state;
  if (level.value.sing) playTone(task.root);
  else playInterval(task.root, task.halftones, task.direction, task.mode);
  emit("input", { kind: "action", name: "heard" });
}

/** Beet 3: the same two tones, one after the other, to hear each tone alone. */
function playSeparately(): void {
  const { task } = props.state;
  playInterval(task.root, task.halftones, task.direction, "melodic");
  emit("input", { kind: "action", name: "heard" });
}

/** The number of half steps of an answer, as text ("4 Halbtöne"), for the Beete that show it. */
function halfText(id: string): string {
  const count = level.value.answers.find((answer) => answer.id === id)?.halftones[0] ?? 0;
  return t(count === 1 ? "halftones.one" : "halftones.many", { count });
}
const chosen = computed(() => props.state.chosen ?? "");
const correctHalf = computed(() => halfText(props.state.task.correct));

function playChosen(): void {
  playInterval(props.state.task.root, chosenExample.value, props.state.task.direction, props.state.task.mode);
}

/** The target tone of a singing task (just that tone, not the interval). */
function playTarget(): void {
  const { task } = props.state;
  playTone(task.root + task.halftones);
}

const listening = ref(false);
/** The learner is singing along with the root tone (practice, no result). */
const tuning = ref(false);
const tuneDone = ref(false);
const micProblem = ref("");
/** The tone the learner sang last, in Hz, to play it back (kept in memory only, never stored). */
const sungHz = ref<number | null>(null);
/** Whether the live tone display is shown: after a miss, on the second try. */
const guided = ref(false);
/** Where the sung tone is right now, in cents from the target (null: no tone). */
const live = ref<number | null>(null);
/** How loud the microphone hears the learner right now, 0 to 1, and whether a clear tone is among it. */
const loudness = ref(0);
const voiced = ref(false);
const levelWidth = computed(() => `${Math.round(Math.min(1, loudness.value * 20) * 100)}%`);
const levelText = computed(() =>
  voiced.value ? t("levelTone") : loudness.value > 0.004 ? t("levelNoise") : t("levelNothing"),
);
const meterLeft = computed(() => `${50 + Math.max(-300, Math.min(300, live.value ?? 0)) / 6}%`);
const meterText = computed(() =>
  live.value === null
    ? t("meterNone")
    : Math.abs(live.value) <= 50
      ? t("meterHit")
      : live.value > 0
        ? t("meterLow")
        : t("meterHigh"),
);

/** Listens to the singing and hands the core how far it was from the target (nothing is kept). */
async function sing(): Promise<void> {
  if (listening.value) return;
  const { task } = props.state;
  const target = task.root + task.halftones;
  micProblem.value = "";
  live.value = null;
  listening.value = true;
  announce(t("singListening"));
  const heard = await listen(
    devices.value,
    (hz, loud) => {
      live.value = hz === null ? null : centsFromTarget(hz, target);
      voiced.value = hz !== null;
      loudness.value = loud;
    },
    guided.value ? (hz) => Math.abs(centsFromTarget(hz, target)) <= SING_TOLERANCE_CENTS : undefined,
  );
  listening.value = false;
  live.value = null;
  loudness.value = 0;
  voiced.value = false;
  if (heard.kind === "sung") {
    sungHz.value = heard.hz;
    emit("input", { kind: "action", name: "sung", value: centsFromTarget(heard.hz, target) });
  } else {
    micProblem.value = t(`mic.${heard.kind}`);
    announce(micProblem.value);
  }
}

/** Practice: the root tone sounds, then the microphone listens and the display shows how near the learner is to it. */
async function tune(): Promise<void> {
  if (listening.value) return;
  const { task } = props.state;
  micProblem.value = "";
  tuneDone.value = false;
  live.value = null;
  tuning.value = true;
  listening.value = true;
  playTone(task.root);
  announce(t("tuneListening"));
  const heard = await listen(
    devices.value,
    (hz, loud) => {
      live.value = hz === null ? null : centsFromTarget(hz, task.root);
      voiced.value = hz !== null;
      loudness.value = loud;
    },
    (hz) => Math.abs(centsFromTarget(hz, task.root)) <= SING_TOLERANCE_CENTS,
    TUNE_SETTLE_MS,
  );
  listening.value = false;
  tuning.value = false;
  live.value = null;
  loudness.value = 0;
  voiced.value = false;
  if (heard.kind === "sung") {
    tuneDone.value = Math.abs(centsFromTarget(heard.hz, task.root)) <= SING_TOLERANCE_CENTS;
    announce(tuneDone.value ? t("tuneHit") : t("tuneMiss"));
  } else {
    micProblem.value = t(`mic.${heard.kind}`);
    announce(micProblem.value);
  }
}

/** After a miss: the same task again, now with the tone display, and listening starts at once. */
function retry(): void {
  guided.value = true;
  emit("input", { kind: "action", name: "retry" });
  void sing();
}
/** The feedback after a miss of a singing task. */
const singHint = computed(() => {
  const { sung, chosen } = props.state;
  if (sung === null || (chosen !== "hoch" && chosen !== "tief")) return "";
  if (Math.abs(sung) >= 300) return t("sing.far");
  return t(`sing.${chosen}`, { size: t(Math.abs(sung) >= 100 ? "sing.big" : "sing.small") });
});

function answer(id: string): void {
  emit("input", { kind: "action", name: "answer", value: id });
}

watch([() => props.state.result, () => props.state.blooms, () => props.state.done], () => {
  const { state } = props;
  if (state.done) announce(t("done", { needed: state.bloomsNeeded }));
  else if (state.result === "right") announce(t("right"));
  else if (state.result === "wrong")
    announce(
      level.value.sing
        ? `${t("singMiss")} ${singHint.value}`
        : `${t("wrong", { answer: correctName.value })} ${hint.value}`,
    );
});

watch(
  () => props.state.task,
  async () => {
    guided.value = false;
    sungHz.value = null;
    tuneDone.value = false;
    await nextTick();
    playButton.value?.focus();
  },
);
</script>

<template>
  <section v-if="state.view === 'wiese'" class="garden" :aria-label="t('app')">
    <h2 class="beet">{{ t("wiese.title") }}</h2>
    <p v-if="state.meadow.length === 0" class="note">{{ t("wiese.empty") }}</p>
    <Bouquet
      v-else
      :bouquet="layout.blooms"
      :size="layout.size"
      :animate="false"
      :label="t('wiese.label', { count: state.meadow.length })"
    />
    <p v-if="state.meadow.length > 0" class="count">{{ t("wiese.count", { count: state.meadow.length }) }}</p>
    <h3 class="beete">{{ t("wiese.beete") }}</h3>
    <ul class="beete-list">
      <li v-for="entry in beete" :key="entry.route">
        <a :href="`#${entry.route}`">{{ t(`level.${entry.route}`) }}</a>
        <span class="status">
          {{
            entry.done
              ? t("status.done")
              : entry.locked
                ? t("status.locked", { beet: t(`level.${entry.before ?? ""}`).split(" · ")[0] ?? "" })
                : t("status.open")
          }}
        </span>
      </li>
    </ul>
    <template v-if="state.meadow.length > 0">
      <button type="button" class="primary save" @click="saveImage">{{ t("save") }}</button>
      <p class="note">{{ t("saveHint") }}</p>
      <p v-if="saveFailed" class="note" role="alert">{{ t("saveFailed") }}</p>
      <a
        ref="link"
        :href="image"
        download="intervall-garten-wiese.png"
        class="hidden-link"
        tabindex="-1"
        aria-hidden="true"
      ></a>
    </template>
  </section>

  <section v-else-if="state.locked" class="garden" :aria-label="t('app')">
    <h2 class="beet">{{ t(`level.${state.route}`) }}</h2>
    <p class="result">{{ t("locked", { beet: lockedBy }) }}</p>
    <a href="#wiese">{{ t("level.wiese") }}</a>
  </section>

  <section v-else class="garden" :aria-label="t('app')">
    <h2 class="beet">{{ t(`level.${state.route}`) }}</h2>

    <Bouquet :bouquet="state.bouquet" :label="t('blooms', { blooms: state.blooms, needed: state.bloomsNeeded })" />
    <p class="count" aria-hidden="true">
      {{ t("blooms", { blooms: state.blooms, needed: state.bloomsNeeded }) }}
    </p>

    <template v-if="state.done">
      <p class="result">{{ t("done", { needed: state.bloomsNeeded }) }}</p>
      <button type="button" class="primary" @click="emit('input', { kind: 'action', name: 'again' })">
        {{ t("again") }}
      </button>
    </template>

    <template v-else>
      <p class="question">{{ t(`question.${state.route}`) }}</p>
      <div v-if="level.sing" class="target">
        <span class="target-label">{{ t("targetLabel") }}</span>
        <strong class="target-name">{{ correctName }}</strong>
        <span class="target-half">{{ t("targetHalf", { half: correctHalf }) }}</span>
      </div>
      <p v-if="level.sing" class="note">{{ t("octaveNote") }}</p>
      <div class="playrow">
        <button ref="playButton" type="button" class="primary play" @click="play">
          ▶ {{ level.sing ? t("playRoot") : state.heard ? t("playAgain") : t("play") }}
        </button>
        <button
          v-if="state.result === 'wrong'"
          type="button"
          class="primary next"
          @click="emit('input', { kind: 'action', name: 'next' })"
        >
          {{ t("next") }} →
        </button>
      </div>
      <button v-if="level.separate" type="button" class="secondary separate" @click="playSeparately">
        ▶ {{ t("playSeparate") }}
      </button>

      <template v-if="level.sing">
        <button
          v-if="state.result === 'open'"
          type="button"
          class="primary sing"
          :disabled="!state.heard || listening"
          @click="sing"
        >
          🎤 {{ listening && !tuning ? t("singListening") : state.heard ? t("singButton") : t("singFirstButton") }}
        </button>
        <button v-if="state.result === 'open'" type="button" class="secondary tune" :disabled="listening" @click="tune">
          🎤 {{ tuning ? t("tuneListening") : t("tune") }}
        </button>
        <p v-if="tuneDone" class="note" role="status">{{ t("tuneHit") }}</p>
        <div v-if="listening" class="meter" aria-hidden="true">
          <div class="level" :class="{ tone: voiced }">
            <span class="level-bar" :style="{ width: levelWidth }"></span>
          </div>
          <p class="meter-text">{{ levelText }}</p>
          <template v-if="guided || tuning">
            <div class="track">
              <span class="zone"></span>
              <span v-if="live !== null" class="needle" :style="{ left: meterLeft }"></span>
            </div>
            <p class="meter-text">{{ meterText }}</p>
          </template>
        </div>
        <p class="note">{{ t("singPrivacy") }}</p>
        <p v-if="micProblem !== ''" class="note" role="alert">{{ micProblem }}</p>
        <div v-if="state.result === 'wrong'" class="feedback bad">
          <p class="verdict">{{ t("singMiss") }}</p>
          <p>{{ singHint }}</p>
          <div class="compare" role="group" :aria-label="t('compare')">
            <button v-if="sungHz !== null" type="button" class="secondary" @click="playHz(sungHz)">
              ▶ {{ t("singMine") }}
            </button>
            <button type="button" class="secondary" @click="playTarget">▶ {{ t("singTarget") }}</button>
          </div>
          <button type="button" class="primary" @click="retry">🎤 {{ t("singRetry") }}</button>
        </div>
      </template>

      <div v-else-if="state.result !== 'wrong'" class="answers-wrap">
        <div class="answers" role="group" :aria-label="t('answers')">
          <button
            v-for="option in level.answers"
            :key="option.id"
            type="button"
            class="answer"
            :class="{
              chosen: state.chosen === option.id,
              right: state.result !== 'open' && option.id === state.task.correct,
              waiting: !state.heard,
            }"
            :disabled="state.result !== 'open' || !state.heard"
            @click="answer(option.id)"
          >
            <span v-if="state.result !== 'open' && option.id === state.task.correct" aria-hidden="true">✓ </span>
            {{ label(option.id) }}
            <small v-if="level.showHalftones" class="half">{{ halfText(option.id) }}</small>
          </button>
        </div>
        <p v-if="!state.heard" class="overlay">{{ t("hearFirst") }}</p>
      </div>

      <div v-if="!level.sing && state.result === 'wrong'" class="feedback bad">
        <p class="verdict">{{ t("wrong", { answer: correctName }) }}</p>
        <div class="versus">
          <div class="card mine">
            <span class="card-label"><span aria-hidden="true">✗ </span>{{ t("yours") }}</span>
            <strong>{{ chosen === "" ? "" : label(chosen) }}</strong>
            <small v-if="level.showHalftones">{{ halfText(chosen) }}</small>
          </div>
          <div class="card right-card">
            <span class="card-label"><span aria-hidden="true">✓ </span>{{ t("correct") }}</span>
            <strong>{{ label(state.task.correct) }}</strong>
            <small v-if="level.showHalftones">{{ correctHalf }}</small>
          </div>
        </div>
        <p>{{ hint }}</p>
        <div class="compare" role="group" :aria-label="t('compare')">
          <button type="button" class="secondary" @click="playChosen">
            ▶ {{ t("compareChosen", { answer: chosenName }) }}
          </button>
          <button type="button" class="secondary" @click="play">▶ {{ t("compareTask") }}</button>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.garden {
  --leaf: #2f7a3e;
  --petal: #d6477b;
  --heart: #f4c430;
  padding: 1rem;
  border-radius: 0.75rem;
  background: var(--page-surface);
}

.beet {
  margin: 0 0 0.75rem;
  font-size: 1.1rem;
}

.count,
.note {
  margin: 0.25rem 0 0;
  font-size: 0.9rem;
}

.question {
  margin: 1rem 0 0.5rem;
}

button {
  min-height: 2.75rem;
  padding: 0.5rem 1.25rem;
  border-radius: 1.5rem;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

button:disabled {
  cursor: default;
}

.answer.waiting {
  cursor: not-allowed;
  opacity: 0.6;
}

.primary {
  border: 0;
  background: var(--leaf);
  color: #fff;
}

.secondary {
  border: 2px solid var(--leaf);
  background: transparent;
  color: inherit;
}

.sing,
.tune,
.separate {
  margin-top: 0.75rem;
}

.tune,
.separate {
  width: 100%;
}

.playrow {
  display: flex;
  gap: 0.5rem;
}

.playrow .play {
  flex: 1 1 auto;
}

.next {
  flex: 0 0 auto;
  width: auto;
}

.answers-wrap {
  position: relative;
}

.overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  width: max-content;
  max-width: 90%;
  margin: 0;
  padding: 0.5rem 1rem;
  transform: translate(-50%, -50%);
  border-radius: 0.625rem;
  background: var(--page-surface);
  border: 2px solid var(--leaf);
  font-weight: 700;
  text-align: center;
}

.half {
  display: block;
  font-weight: 400;
  font-size: 0.85rem;
}

.versus {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.card {
  display: grid;
  gap: 0.15rem;
  align-content: start;
  padding: 0.5rem 0.75rem;
  border: 3px solid;
  border-radius: 0.625rem;
}

.card-label {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.mine {
  border-color: #c62828;
  background: color-mix(in srgb, #c62828 14%, var(--page-surface));
}

.mine .card-label {
  color: #b71c1c;
}

.right-card {
  border-color: var(--leaf);
  background: color-mix(in srgb, var(--leaf) 22%, var(--page-surface));
}

.target {
  display: grid;
  gap: 0.15rem;
  margin: 0.5rem 0;
  padding: 0.75rem 1rem;
  border: 3px solid var(--petal);
  border-radius: 0.75rem;
  background: color-mix(in srgb, var(--heart) 25%, var(--page-surface));
  text-align: center;
}

.target-label {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.target-name {
  font-size: 1.6rem;
}

.target-half {
  font-weight: 600;
}

.play,
.sing {
  width: 100%;
  font-size: 1.1rem;
}

.answers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(8.5rem, 1fr));
  gap: 0.5rem;
  margin: 1rem 0;
}

.answer {
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--leaf);
  background: var(--page-surface);
  color: inherit;
  text-align: left;
  border-radius: 0.625rem;
}

.answer.right {
  background: color-mix(in srgb, var(--leaf) 25%, var(--page-surface));
}

.answer.chosen:not(.right) {
  border-style: dashed;
}

.feedback {
  display: grid;
  margin-top: 0.75rem;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 0.625rem;
}

.feedback p {
  margin: 0;
}

.bad {
  background: color-mix(in srgb, #d9a441 22%, var(--page-surface));
}

.verdict {
  font-weight: 700;
}

.compare {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.result {
  margin: 1rem 0;
  font-weight: 700;
}

.beete {
  margin: 1rem 0 0.25rem;
  font-size: 1rem;
}

.beete-list {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
}

.status {
  margin-left: 0.5rem;
  font-size: 0.9rem;
}

.save {
  width: 100%;
}

.hidden-link {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.meter {
  margin: 0.75rem 0;
}

.track {
  position: relative;
  height: 1.5rem;
  border-radius: 0.75rem;
  background: #e4e1d6;
}

.zone {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 41.6%;
  width: 16.8%;
  border-radius: 0.75rem;
  background: #9fd3a8;
}

.needle {
  position: absolute;
  top: -0.2rem;
  bottom: -0.2rem;
  width: 0.35rem;
  margin-left: -0.175rem;
  border-radius: 0.2rem;
  background: var(--petal);
  transition: left 0.08s linear;
}

.level {
  height: 0.6rem;
  margin-bottom: 0.25rem;
  overflow: hidden;
  border-radius: 0.3rem;
  background: #e4e1d6;
}

.level-bar {
  display: block;
  height: 100%;
  background: #b7b2a0;
  transition: width 0.08s linear;
}

.level.tone .level-bar {
  background: var(--leaf);
}

.meter-text {
  margin: 0.25rem 0 0;
  font-size: 0.9rem;
  text-align: center;
}
</style>
