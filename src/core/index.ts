// The app's logic: a round of the listening game. The core draws a task (two tones as a root, a distance and a
// direction) from the seed, takes the learner's inputs, keeps the bouquet (one blossom for each right answer) and
// moves on by itself a moment after a right answer. It plays no sound: the user interface plays the tones of the
// task. Pure TypeScript without DOM; the runtime keeps the state and calls start, step and tick
// (@lernapps/app-templates/interactive).
import type { Input } from "@lernapps/app-templates/interactive";
import { LEVELS, type Direction, type Level, type Mode } from "../data/levels.ts";

/** The route of the overview: the meadow of all blossoms won so far, and the Beete. */
export const MEADOW_ROUTE = "wiese";

/** The most blossoms the meadow keeps; when more are won, the oldest fall away. */
export const MEADOW_MAX = 90;

/** How long a right answer stays on screen before the next task, in milliseconds: the time a blossom needs to open. */
/** How far a sung tone may be from the target and still count, in cents (100 cents = one half step). */
export const SING_TOLERANCE_CENTS = 50;

export const AUTO_NEXT_MS = 1600;

export interface Task {
  /** The first tone as a MIDI note number. */
  root: number;
  /** The distance to the second tone in half steps. */
  halftones: number;
  direction: Direction;
  /** Whether the tones sound one after the other or together. */
  mode: Mode;
  /** The id of the right answer. */
  correct: string;
}

/** A blossom of the bouquet: its kind (src/data/blossoms.ts), its place in the 100 × 100 meadow and its turn. */
export interface Bloom {
  kind: string;
  x: number;
  y: number;
  turn: number;
}

/** A blossom of the meadow: what the device keeps of a right answer (its place comes from its number). */
export interface MeadowBloom {
  kind: string;
  turn: number;
}

export interface State {
  seed: number;
  route: string;
  /** "wiese" for the overview, "round" for a Beet. */
  view: "wiese" | "round";
  /** The blossoms won so far, from earlier visits too, oldest first; the device keeps them (the UI restores them). */
  meadow: MeadowBloom[];
  /** The routes of the Beete that have been filled once. */
  completed: string[];
  /** The Beet is not open yet: the Beet before it has not been filled. */
  locked: boolean;
  /** The state of the random generator; every draw moves it on. */
  rng: number;
  task: Task;
  /** Whether the learner has heard the tones of this task. */
  heard: boolean;
  /** The answer the learner chose; null while the task is open. */
  chosen: string | null;
  /** In a singing Beet: how far the last sung tone was from the target, in cents (+ too high); null before a try. */
  sung: number | null;
  result: "open" | "right" | "wrong";
  /** The bouquet: one blossom for each right answer of this Beet. */
  bouquet: Bloom[];
  /** How many blossoms the bouquet has: the Blüten of this Beet so far. */
  blooms: number;
  /** The blossoms that fill the Beet. */
  bloomsNeeded: number;
  /** Milliseconds since the right answer, while the next task waits. */
  wait: number;
  /** The Beet is full. */
  done: boolean;
}

/** The Beet of a route; an unknown route gets the first Beet. */
export function levelOf(route: string): Level {
  return LEVELS.find((level) => level.route === route) ?? (LEVELS[0] as Level);
}

/** A seeded random generator (mulberry32): the next state and a number in [0, 1). */
function next(rng: number): { rng: number; value: number } {
  const moved = (rng + 0x6d2b79f5) | 0;
  let t = Math.imul(moved ^ (moved >>> 15), 1 | moved);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return { rng: moved, value: ((t ^ (t >>> 14)) >>> 0) / 4294967296 };
}

/** One item of `items` and the generator state after drawing it. */
function pick<T>(items: readonly T[], rng: number): { item: T; rng: number } {
  const drawn = next(rng);
  return { item: items[Math.floor(drawn.value * items.length)] as T, rng: drawn.rng };
}

/** A task of the Beet and the generator state after drawing it. */
function draw(level: Level, rng: number): { task: Task; rng: number } {
  const answer = pick(level.answers, rng);
  const halftones = pick(answer.item.halftones, answer.rng);
  const direction = pick(level.directions, halftones.rng);
  const [low, high] = level.roots;
  const root = pick(
    Array.from({ length: high - low + 1 }, (_, i) => low + i),
    direction.rng,
  );
  // A Beet with one mode draws nothing for it, so the tasks of the other Beete stay as they were.
  const mode =
    level.modes.length > 1 ? pick(level.modes, root.rng) : { item: level.modes[0] ?? "melodic", rng: root.rng };
  return {
    task: {
      root: root.item,
      halftones: halftones.item,
      direction: direction.item,
      mode: mode.item,
      correct: answer.item.id,
    },
    rng: mode.rng,
  };
}

/** The golden angle in degrees: successive blossoms fall around the centre like the seeds of a sunflower. */
const GOLDEN_ANGLE = 137.508;

/** The place of the blossom number `index` (from 0) in the meadow: a spiral out from the middle, rounded to 0.1. */
function place(index: number): { x: number; y: number } {
  const radius = 9 * Math.sqrt(index + 0.5);
  const angle = (index * GOLDEN_ANGLE * Math.PI) / 180;
  return {
    x: Math.round((50 + radius * Math.cos(angle)) * 10) / 10,
    y: Math.round((50 + radius * Math.sin(angle)) * 10) / 10,
  };
}

/** The blossom for the right answer number `index` and the generator state after drawing it. */
function bloom(level: Level, index: number, rng: number): { bloom: Bloom; rng: number } {
  const kind = pick(level.blossoms, rng);
  const turn = next(kind.rng);
  return { bloom: { kind: kind.item, ...place(index), turn: Math.round(turn.value * 360) }, rng: turn.rng };
}

export function start(seed: number, route: string = MEADOW_ROUTE): State {
  const level = levelOf(route === MEADOW_ROUTE ? (LEVELS[0]?.route ?? "") : route);
  const first = draw(level, seed | 0);
  return {
    seed,
    route: route === MEADOW_ROUTE ? MEADOW_ROUTE : level.route,
    view: route === MEADOW_ROUTE ? "wiese" : "round",
    meadow: [],
    completed: [],
    locked: route !== MEADOW_ROUTE && level.opensAfter !== null,
    rng: first.rng,
    task: first.task,
    heard: false,
    chosen: null,
    sung: null,
    result: "open",
    bouquet: [],
    blooms: 0,
    bloomsNeeded: level.bloomsNeeded,
    wait: 0,
    done: false,
  };
}

/** The next task after an answer: the state with a new task, nothing heard, nothing chosen. */
function advance(state: State): State {
  const drawn = draw(levelOf(state.route), state.rng);
  return {
    ...state,
    rng: drawn.rng,
    task: drawn.task,
    heard: false,
    chosen: null,
    sung: null,
    result: "open",
    wait: 0,
  };
}

/** Whether `value` is a list of blossoms as the device keeps them. */
function isMeadow(value: unknown): value is MeadowBloom[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as MeadowBloom).kind === "string" &&
        typeof (item as MeadowBloom).turn === "number",
    )
  );
}

/** The state after the UI restored what the device kept: the meadow and the Beete filled earlier. */
function restore(state: State, value: unknown): State {
  if (typeof value !== "object" || value === null) return state;
  const { meadow, completed } = value as { meadow?: unknown; completed?: unknown };
  if (!isMeadow(meadow) || !Array.isArray(completed) || !completed.every((route) => typeof route === "string")) {
    return state;
  }
  const level = levelOf(state.route);
  return {
    ...state,
    meadow: meadow.slice(-MEADOW_MAX),
    completed: completed as string[],
    locked: state.view === "round" && level.opensAfter !== null && !completed.includes(level.opensAfter),
  };
}

/** The state after a right answer: a blossom for the bouquet and the meadow, and the Beet filled when it is full. */
function award(state: State, level: Level, chosen: string): State {
  const grown = bloom(level, state.bouquet.length, state.rng);
  const bouquet = [...state.bouquet, grown.bloom];
  const done = bouquet.length >= state.bloomsNeeded;
  return {
    ...state,
    chosen,
    result: "right",
    bouquet,
    blooms: bouquet.length,
    meadow: [...state.meadow, { kind: grown.bloom.kind, turn: grown.bloom.turn }].slice(-MEADOW_MAX),
    completed: done && !state.completed.includes(state.route) ? [...state.completed, state.route] : state.completed,
    rng: grown.rng,
    wait: 0,
    done,
  };
}

export function step(state: State, input: Input): State {
  if (input.kind !== "action") return state;
  if (input.name === "restore") return restore(state, input.value);
  if (state.view !== "round" || state.locked) return state;
  const level = levelOf(state.route);
  if (input.name === "heard") return state.heard ? state : { ...state, heard: true };
  if (input.name === "answer") {
    const chosen = input.value;
    if (level.sing || state.result !== "open" || !state.heard || typeof chosen !== "string") return state;
    if (!level.answers.some((answer) => answer.id === chosen)) return state;
    if (chosen !== state.task.correct) return { ...state, chosen, result: "wrong" };
    return award(state, level, chosen);
  }
  if (input.name === "sung") {
    const cents = input.value;
    if (!level.sing || state.result !== "open" || !state.heard) return state;
    if (typeof cents !== "number" || !Number.isFinite(cents) || Math.abs(cents) > 600) return state;
    const rounded = Math.round(cents);
    if (Math.abs(rounded) <= SING_TOLERANCE_CENTS) return award({ ...state, sung: rounded }, level, state.task.correct);
    return { ...state, sung: rounded, chosen: rounded > 0 ? "hoch" : "tief", result: "wrong" };
  }
  if (input.name === "retry") {
    // After a miss in a singing Beet the learner tries the same task again; the tone has been heard already.
    if (!level.sing || state.result !== "wrong") return state;
    return { ...state, chosen: null, sung: null, result: "open" };
  }
  if (input.name === "next") return state.result === "open" || state.done ? state : advance(state);
  if (input.name === "again") {
    return state.done ? { ...start(state.rng, state.route), meadow: state.meadow, completed: state.completed } : state;
  }
  return state;
}

/** Time passes: a moment after a right answer the next task comes by itself; after a wrong one it waits for "next". */
export function tick(state: State, dt: number): State {
  if (state.result !== "right" || state.done) return state;
  const wait = state.wait + dt;
  return wait >= AUTO_NEXT_MS ? advance(state) : { ...state, wait };
}

/** The blossoms of the meadow with their places, and the side of the square meadow that holds them all. */
export function layoutMeadow(meadow: readonly MeadowBloom[]): { size: number; blooms: Bloom[] } {
  const reach = 9 * Math.sqrt(meadow.length + 0.5) + 14;
  const size = Math.max(100, Math.ceil(2 * reach));
  const shift = size / 2 - 50;
  return {
    size,
    blooms: meadow.map((item, index) => {
      const spot = place(index);
      return {
        kind: item.kind,
        turn: item.turn,
        x: Math.round((spot.x + shift) * 10) / 10,
        y: Math.round((spot.y + shift) * 10) / 10,
      };
    }),
  };
}
