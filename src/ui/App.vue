<script setup lang="ts">
// A round of the listening game: the Beet, the flowers (one for each Blüte needed), a button that plays the two tones,
// the answers, and after an answer the feedback with a hint and buttons to compare. It shows the core's state, emits
// the actions "heard", "answer", "next" and "again", and plays the tones itself (src/ui/audio.ts).
import { computed, nextTick, ref, watch } from "vue";
import { announce } from "@lernapps/tooling/a11y";
import { translator } from "@lernapps/tooling/i18n";
import type { Input } from "@lernapps/app-templates/interactive";
import { levelOf, type State } from "../core/index.ts";
import { playInterval } from "./audio.ts";
import de from "../messages/de.json";

const props = defineProps<{ state: State; lang: string }>();
const emit = defineEmits<{ input: [input: Input] }>();
const t = translator(de as Record<string, string>);

const level = computed(() => levelOf(props.state.route));
const playButton = ref<HTMLButtonElement | null>(null);
const flowers = computed(() =>
  Array.from({ length: props.state.bloomsNeeded }, (_, index) => index < props.state.blooms),
);
const correctName = computed(() => t(`answer.${props.state.task.correct}`));
const chosenName = computed(() => (props.state.chosen === null ? "" : t(`answer.${props.state.chosen}`)));
const hint = computed(() => t(`hint.${props.state.task.correct}.${props.state.chosen ?? ""}`));
const chosenExample = computed(
  () => level.value.answers.find((answer) => answer.id === props.state.chosen)?.example ?? 0,
);

function play(): void {
  const { task } = props.state;
  playInterval(task.root, task.halftones, task.direction);
  emit("input", { kind: "action", name: "heard" });
}

function playChosen(): void {
  playInterval(props.state.task.root, chosenExample.value, props.state.task.direction);
}

function answer(id: string): void {
  emit("input", { kind: "action", name: "answer", value: id });
}

watch(
  () => [props.state.result, props.state.blooms, props.state.done] as const,
  () => {
    const { state } = props;
    if (state.done) announce(t("done", { needed: state.bloomsNeeded }));
    else if (state.result === "right") announce(t("right"));
    else if (state.result === "wrong") announce(`${t("wrong", { answer: correctName.value })} ${hint.value}`);
  },
);

watch(
  () => props.state.task,
  async () => {
    await nextTick();
    playButton.value?.focus();
  },
);
</script>

<template>
  <section class="garden" :aria-label="t('app')">
    <h2 class="beet">{{ t(`level.${state.route}`) }}</h2>

    <div class="flowers" role="img" :aria-label="t('blooms', { blooms: state.blooms, needed: state.bloomsNeeded })">
      <svg
        v-for="(open, index) in flowers"
        :key="index"
        viewBox="-16 -22 32 52"
        class="flower"
        :class="{ open }"
        aria-hidden="true"
      >
        <line x1="0" y1="0" x2="0" y2="28" class="stem" />
        <g v-if="open" class="bloom">
          <circle cx="0" cy="-9" r="7" class="petal" />
          <circle cx="-9" cy="0" r="7" class="petal" />
          <circle cx="9" cy="0" r="7" class="petal" />
          <circle cx="0" cy="9" r="7" class="petal" />
          <circle cx="0" cy="0" r="5" class="heart" />
        </g>
        <g v-else>
          <ellipse cx="0" cy="-3" rx="5" ry="8" class="bud" />
          <ellipse cx="0" cy="-9" rx="2.5" ry="3.5" class="tip" />
          <ellipse cx="-6" cy="18" rx="6" ry="2.5" class="leaf" transform="rotate(-25 -6 18)" />
        </g>
      </svg>
    </div>
    <p class="count" aria-hidden="true">{{ t("blooms", { blooms: state.blooms, needed: state.bloomsNeeded }) }}</p>

    <template v-if="state.done">
      <p class="result">{{ t("done", { needed: state.bloomsNeeded }) }}</p>
      <button type="button" class="primary" @click="emit('input', { kind: 'action', name: 'again' })">
        {{ t("again") }}
      </button>
    </template>

    <template v-else>
      <p class="question">{{ t(`question.${state.route}`) }}</p>
      <button ref="playButton" type="button" class="primary play" @click="play">
        ▶ {{ state.heard ? t("playAgain") : t("play") }}
      </button>
      <p v-if="!state.heard" class="note">{{ t("hearFirst") }}</p>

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
          {{ t(`answer.${option.id}`) }}
        </button>
      </div>

      <div v-if="state.result === 'right'" class="feedback good">
        <p>{{ t("right") }}</p>
        <button type="button" class="primary" @click="emit('input', { kind: 'action', name: 'next' })">
          {{ t("next") }}
        </button>
      </div>

      <div v-else-if="state.result === 'wrong'" class="feedback bad">
        <p class="verdict">{{ t("wrong", { answer: correctName }) }}</p>
        <p>{{ hint }}</p>
        <div class="compare" role="group" :aria-label="t('compare')">
          <button type="button" class="secondary" @click="playChosen">
            ▶ {{ t("compareChosen", { answer: chosenName }) }}
          </button>
          <button type="button" class="secondary" @click="play">▶ {{ t("compareTask") }}</button>
        </div>
        <button type="button" class="primary" @click="emit('input', { kind: 'action', name: 'next' })">
          {{ t("next") }}
        </button>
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

.flowers {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background: color-mix(in srgb, var(--leaf) 12%, var(--page-surface));
}

.flower {
  width: 1.75rem;
  height: 2.9rem;
}

.stem {
  stroke: var(--leaf);
  stroke-width: 3;
}

.petal {
  fill: var(--petal);
}

.heart {
  fill: var(--heart);
}

.bud {
  fill: var(--leaf);
}

.tip {
  fill: var(--petal);
}

.leaf {
  fill: var(--leaf);
}

.bloom {
  transform-origin: 0 0;
  animation: bloom 0.5s ease-out;
}

@keyframes bloom {
  from {
    transform: scale(0.2);
  }

  to {
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bloom {
    animation: none;
  }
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

.play {
  width: 100%;
  font-size: 1.1rem;
}

.answers {
  display: grid;
  gap: 0.5rem;
  margin: 1rem 0;
}

.answer {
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
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 0.625rem;
}

.feedback p {
  margin: 0;
}

.good {
  background: color-mix(in srgb, var(--leaf) 18%, var(--page-surface));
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
</style>
