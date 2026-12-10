// The app's logic: a round of the listening game. The core draws a task (two tones as a root, a distance and a
// direction) from the seed, takes the learner's inputs and keeps the Blüten of the Beet. It plays no sound: the
// user interface plays the tones of the task. Pure TypeScript without DOM; the runtime keeps the state and calls
// start and step (@lernapps/app-templates/interactive).
import type { Input } from "@lernapps/app-templates/interactive";
import { LEVELS, type Direction, type Level } from "../data/levels.ts";

export interface Task {
  /** The first tone as a MIDI note number. */
  root: number;
  /** The distance to the second tone in half steps. */
  halftones: number;
  direction: Direction;
  /** The id of the right answer. */
  correct: string;
}

export interface State {
  seed: number;
  route: string;
  /** The state of the random generator; every draw moves it on. */
  rng: number;
  task: Task;
  /** Whether the learner has heard the tones of this task. */
  heard: boolean;
  /** The answer the learner chose; null while the task is open. */
  chosen: string | null;
  result: "open" | "right" | "wrong";
  /** The Blüten of this Beet so far. */
  blooms: number;
  bloomsNeeded: number;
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

/** A task of the Beet and the generator state after drawing it. */
function draw(level: Level, rng: number): { task: Task; rng: number } {
  const pick = <T>(items: readonly T[]): T => {
    const drawn = next(rng);
    rng = drawn.rng;
    return items[Math.floor(drawn.value * items.length)] as T;
  };
  const answer = pick(level.answers);
  const halftones = pick(answer.halftones);
  const direction = pick(level.directions);
  const [low, high] = level.roots;
  const root = low + Math.floor(pick(Array.from({ length: high - low + 1 }, (_, i) => i)));
  return { task: { root, halftones, direction, correct: answer.id }, rng };
}

export function start(seed: number, route: string = LEVELS[0]?.route ?? ""): State {
  const level = levelOf(route);
  const first = draw(level, seed | 0);
  return {
    seed,
    route: level.route,
    rng: first.rng,
    task: first.task,
    heard: false,
    chosen: null,
    result: "open",
    blooms: 0,
    bloomsNeeded: level.bloomsNeeded,
    done: false,
  };
}

export function step(state: State, input: Input): State {
  if (input.kind !== "action") return state;
  const level = levelOf(state.route);
  if (input.name === "heard") return state.heard ? state : { ...state, heard: true };
  if (input.name === "answer") {
    const chosen = input.value;
    if (state.result !== "open" || !state.heard || typeof chosen !== "string") return state;
    if (!level.answers.some((answer) => answer.id === chosen)) return state;
    if (chosen !== state.task.correct) return { ...state, chosen, result: "wrong" };
    const blooms = state.blooms + 1;
    return { ...state, chosen, result: "right", blooms, done: blooms >= state.bloomsNeeded };
  }
  if (input.name === "next") {
    if (state.result === "open" || state.done) return state;
    const drawn = draw(level, state.rng);
    return { ...state, rng: drawn.rng, task: drawn.task, heard: false, chosen: null, result: "open" };
  }
  if (input.name === "again") {
    return state.done ? start(state.rng, state.route) : state;
  }
  return state;
}
