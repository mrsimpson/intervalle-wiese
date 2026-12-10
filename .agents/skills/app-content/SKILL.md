---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, levels (Beete), rounds, tasks, hints, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

A listening game about musical intervals for Klasse 7/8 (Musik). Learners hear two tones and choose the interval.
A right answer adds a blossom to the bouquet (a Blüte, the point). Enough Blüten fill a Beet (level) and open the next.
Theme: blooming flowers. Model for the game feel: Typonaut (https://lernapps.net/apps/typonaut/), without space.

## Curriculum

- Subject Musik, Klasse 7/8, Mittelstufe. Learners already know intervals by name.
- No Lehrplan: the content follows the learning map Musik (https://lernapps.net/apps/map/musik.json, a draft),
  strand `tonhoehe-harmonik`. Orientation band 7-8, base from band 5-6, one challenge from band 9-10.
- No material of the creator.

## Competencies

Wording as in the map; do not reword.

- Beet 1 `intervall-hoeren`: "Ich kann hören und beschreiben, ob eine Melodie einen Ton wiederholt, in Schritten
  geht oder springt." (route `beet-1`)
- Beet 2 (recap, also practised by the app `musik-tonhoehe-harmonik`) `intervall-benennen`: "Ich kann den Abstand
  zwischen zwei Tönen abzählen und mit dem Namen des Intervalls benennen." and `intervall-qualitaet`: "Ich kann
  Intervalle bis zur Oktave genau bestimmen: rein, groß oder klein." (route `beet-2`)
- Beet 3 `intervalle-erkennen-singen` (band 9-10, challenge): "Ich kann alle Intervalle bis zur Oktave hören,
  benennen und singen, auch übermäßige und verminderte." (route `beet-3`; the singing part is Beet Singen)
- The overview (route `wiese`, the first route) shows the meadow of all blossoms won (up to 90, oldest fall away; kept on
  the device under the key `garden` of `createStorage("intervall-garten")`) with the list of Beete and their status
  (offen, geschafft, noch zu), and a button that saves the meadow as a PNG (`src/ui/meadow-image.ts`). A Beet opens
  when the Beet before it (`opensAfter` in `src/data/levels.ts`) has been filled once.
- Beet Singen (after Beet 1-3, only if the microphone works in the browser): part of
  `intervalle-erkennen-singen`; prerequisite `zielton-singen` (strand `gesang-instrumentalspiel`). Route
  `beet-singen`.
- Later: `konsonanz-dissonanz`: "Ich kann konsonante und dissonante Zusammenklänge hören und unterscheiden."

## Content structure

- A Beet is an entry in `src/data/levels.ts`: route, competency ids, answers (each with the half steps it covers
  and one example distance for comparing), directions, root range, Blüten that fill the Beet. Beet 1 (`beet-1`) is
  built: answers gleich, schritt, sprung; 10 Blüten. Beet 2 (`beet-2`, opens after Beet 1) is built: 12 single
  intervals (prime to oktave, 13 with the tritonus), up and down, 12 Blüten, blossoms aster, kosmee, tagetes.
- A round is one task: the core draws a root tone and an interval from the Beet's allowed intervals (seed only), the
  UI plays the two tones after a click on "Anhören", the learner picks an answer.
- Right: a blossom opens in the bouquet (seen from above, like a firework: flash, ring, petals unfolding), no text,
  and 1.6 s later (80 ticks of the core, `AUTO_NEXT_MS`) the next task comes by itself. Wrong: a hint, then both
  sounds can be played to compare, and "Weiter" goes on; no deduction, no time limit.
- Tone range (guess): listening roots C4 to G4; singing roots A3 to D4, so the target stays singable for children.
- All learner texts in `src/messages/de.json`, never in code. German only, prepared for a second language.

## Terminology

- Beet = level; Blüte = point; Intervall; Anhören (play the two tones). Avoided: "Mission", "Level", "Punkte"
  (use Beet and Blüten; reason: the theme is flowers).
- Intervall names as in the table below; the Tritonus is named "Tritonus (übermäßige Quarte oder verminderte
  Quinte)".
- Learners are addressed with "du".
- Half steps: prime 0, kleine Sekunde 1, große Sekunde 2, kleine Terz 3, große Terz 4, Quarte 5, Tritonus 6, Quinte 7,
  kleine Sexte 8, große Sexte 9, kleine Septime 10, große Septime 11, Oktave 12.

## Exercise patterns

- "Hören und wählen" (competencies of Beet 1 to 3): hear two tones, choose one of the names of the Beet's
  intervals. Fixed: play button, answer buttons, flower. Varies: root tone, interval, direction.
  Built for Beet 1 with the answers gleich, schritt, sprung; example: heard sprung, chosen schritt: message key
  `hint.sprung.schritt`, "Das war mehr als ein Schritt: Ein Sprung hat mindestens drei Halbtöne." Data:
  `src/data/levels.ts`; the interval table `src/data/intervals.ts` comes with Beet 2.
- "Hören und singen" (Beet Singen): hear the target tone, sing it; the microphone estimates the pitch in the browser
  only; nothing is stored or sent. Feedback: zu hoch, zu tief, getroffen.
- A Beet with single intervals has the interval table `src/data/intervals.ts`; the hint of a pair that is often mixed
  up (große/kleine Terz, Quarte/Quinte, Sekunden, Sexten, Septimen, große Septime/Oktave, Quinte/kleine Sexte) is its
  own message; any other pair gets a hint made from the half steps (`src/ui/hint.ts`, `hint.more`, `hint.less`).
- Every wrong answer has a hint that names the confusion (Beet 1: gleich/schritt/sprung; later Quarte/Quinte,
  große/kleine Terz, Tritonus). The hint of a pair is the message `hint.<right answer>.<chosen answer>` in
  `src/messages/de.json`; every pair of answers of a Beet needs one.
- After a wrong answer the learner can play the chosen answer (its `example` distance) and the task again.

## Figures

- The bouquet is drawn from above in SVG (`src/ui/Bouquet.vue`) from the blossoms of `src/data/blossoms.ts`: rings of
  petals around a heart (count, length, width, colour). The blossoms of a Beet are listed in its `blossoms`; the
  harder the Beet, the more spectacular they are (more rings, more petals). Beet 1: gaensebluemchen, butterblume,
  kornblume, mohn. Blossoms are placed on a spiral out from the middle (golden angle), in the order of the answers.
- No photos; no figures from books, films, games or brands.
- Colours: clear, calm; flowers pink and yellow, soil and leaves green; no flashing; reduced motion is respected.
- Every drawing has a text alternative.
- Sketches of the screens: `.vibe/sketches/`.

## Sources

- Learning map Musik: https://lernapps.net/apps/map/musik.json (opened, verified).
- Wikipedia "Intervall (Musik)", https://de.wikipedia.org/wiki/Intervall_(Musik): facts only (half steps, rein, groß,
  klein, Tritonus, übermäßig, vermindert); the licence of the page was not read, no sentences copied.
- Left out: mnemonic songs (melodies are protected); second sources per competency (little theory in the app).
- No material of the creator.

## Adding a chapter or round

1. Add the competency id and its wording from the map to this file.
2. Add the Beet to `src/data/levels.ts` (answers, directions, roots, `blossoms`, Blüten needed) and, for a harder
   Beet, grander blossoms to `src/data/blossoms.ts`.
3. Add the answer names (`answer.<id>`), the level name (`level.<route>`), the question (`question.<route>`) and a
   hint for every pair of answers (`hint.<right>.<chosen>`) to `src/messages/de.json`. A Beet with single intervals
   also needs the interval table `src/data/intervals.ts` (13 intervals, half steps).
4. Add the route to `src/app.yaml` and a playthrough per behaviour to `src/playthroughs/`.
5. Run `npx --no -- lernapps check`, update this file, commit.

## Rules learned from mistakes

- A `watch` whose getter returns an array (`() => [a, b]`) fires on every new state object, so every tick: it announced
  again and again, and with `restore` it looped. Watch several values as `watch([() => a, () => b], …)`.
- The UI restores what the device kept with the action `restore`; the core never touches storage. Only a non-empty
  meadow is saved, so that the empty state of a new route never overwrites the kept one.

## Beet 3

- `beet-3` opens after Beet 2: all 13 intervals including the tritonus, 15 Blüten, roots A3 to A4.
- Each task sounds harmonic (together, chords only: `modes: ["harmonic"]`); a button "Töne einzeln hören" (`separate`
  in `src/data/levels.ts`) plays the same two tones one after the other.
- Equal temperament makes übermäßig/vermindert sound like another interval, so the answers carry both names
  (`answer.also.*`); the half steps decide what is right. Do not add a Beet 3 answer for each spelling.
- Blossoms dahlie, sonnenblume, strahlenblume have a glow and sparks (`glow`, `sparks` in `src/data/blossoms.ts`).

## Beet Singen

- `beet-singen` opens after Beet 3: the app plays the root tone, the learner sings the named interval above it
  (grosse Sekunde, kleine/grosse Terz, Quarte, Quinte, Oktave; 8 Blüten).
- Singing is measured in the browser (`src/ui/pitch.ts`, autocorrelation, any octave counts). Nothing is recorded,
  stored or sent; the microphone is asked for only when the learner presses the sing button. Mic blocked or missing:
  the other Beete work as before and a message says so.
- The core knows only the action `sung` (value: cents from the target, -600 to 600); within 50 cents is a hit
  (`SING_TOLERANCE_CENTS`), else `chosen` is "hoch" or "tief". The `answer` action does nothing in a singing Beet.
- Tested with a fake microphone (Chromium `--use-file-for-fake-audio-capture`); the artifact preview blocks the mic.
- After a miss the learner can hear their own tone (kept in memory only) and the target tone (not the interval), and
  retry the same task (`retry` action) with a live tone display: a needle for the sung tone, a green zone for the hit.
  Listening goes on up to 8 s until the tone sits in the zone.
- iOS Safari: tones and microphone share one audio context (`audioContext()` in `src/ui/audio.ts`), taken and resumed
  in the press that starts listening (a second context is silent, a suspended one delivers only silence); the
  microphone source is kept in a variable and leads through a gain of 0 to the output (Safari drops it otherwise); the device's automatic gain stays on and
  the quiet threshold is low. When no signal arrives at all, `mic.nosignal` says so.
- While listening, a level bar shows the loudness and whether a clear tone is heard (also in the first try, without the
  target needle). A button that cannot be pressed yet says why in its text ("Jetzt singen (erst den Ton anhören)").

## Bedienung (all Beete)

- After a wrong answer "Weiter" stands in one row with the play button ("Nochmal anhören"), at the top, so nobody
  scrolls; the feedback box has no "Weiter" any more.
- Beet 2, 3 and Singen show the half steps (`showHalftones`, "N Halbtöne") on the answer buttons or in the card of the
  interval. "Hör dir zuerst die Töne an" lies as an overlay over the answer buttons (no jumping layout).
- Beet Singen: the wanted interval stands large in a highlighted card (name and "N Halbtöne höher als der gehörte
  Ton"). "Auf den Grundton einsingen" plays the root, the microphone listens (the first second is ignored while the
  speaker sounds) and the tone display shows the distance to the root; no result, no Blüte. A sung tone 300 cents or
  more off gets the hint `sing.far` without a direction, because any octave counts and the direction is then not clear.
- After a wrong answer (Beete 1 to 3) the answer list gives way to two cards side by side, "Deine Antwort" in red (✗)
  and "Richtig war" in green (✓), with the half steps, then the hint and the compare buttons: all on one screen.
