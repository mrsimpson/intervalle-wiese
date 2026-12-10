// The Beete (levels) of the app. A Beet has answers; each answer covers some distances in half steps. The core draws
// the answer first, then a distance of it, so every answer comes up equally often. The Beet's route is `route`.
import { INTERVALS } from "./intervals.ts";

export type Direction = "up" | "down";

/** How the two tones sound: one after the other, or together. */
export type Mode = "melodic" | "harmonic";

export interface Answer {
  /** The id, also the key of the answer in the messages ("answer.<id>"). */
  readonly id: string;
  /** The distances in half steps that count as this answer. */
  readonly halftones: readonly number[];
  /** The distance the app plays to show what this answer sounds like (one of `halftones`). */
  readonly example: number;
}

export interface Level {
  readonly route: string;
  /** The route of the Beet that must be full before this one opens; null for the first Beet. */
  readonly opensAfter: string | null;
  /** The competency ids of the learning map that the Beet practises. */
  readonly competencies: readonly string[];
  readonly answers: readonly Answer[];
  readonly directions: readonly Direction[];
  /** How the tones of a task sound; with more than one, each task draws one. */
  readonly modes: readonly Mode[];
  /** The answers name an interval with its second name too ("Kleine Terz (auch: übermäßige Sekunde)"). */
  readonly enharmonic: boolean;
  /** The learner sings the second tone into the microphone instead of choosing an answer. */
  readonly sing: boolean;
  /** The answer buttons show the half steps of each answer. */
  readonly showHalftones: boolean;
  /** A button plays the two tones one after the other, though the task sounds together. */
  readonly separate: boolean;
  /** The ids of the blossoms (src/data/blossoms.ts) that a right answer of this Beet gives; harder Beete, grander ones. */
  readonly blossoms: readonly string[];
  /** The lowest and highest root tone (MIDI note numbers) for listening. */
  readonly roots: readonly [number, number];
  /** How many Blüten (right answers) fill the Beet. */
  readonly bloomsNeeded: number;
}

/** The answers that name single intervals: one answer for each interval of the list, by its id. */
function intervalAnswers(ids: readonly string[]): Answer[] {
  return INTERVALS.filter((interval) => ids.includes(interval.id)).map((interval) => ({
    id: interval.id,
    halftones: [interval.halftones],
    example: interval.halftones,
  }));
}

export const LEVELS: readonly Level[] = [
  {
    route: "beet-1",
    opensAfter: null,
    competencies: ["intervall-hoeren"],
    answers: [
      { id: "gleich", halftones: [0], example: 0 },
      { id: "schritt", halftones: [1, 2], example: 2 },
      { id: "sprung", halftones: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], example: 7 },
    ],
    directions: ["up", "down"],
    modes: ["melodic"],
    enharmonic: false,
    sing: false,
    showHalftones: false,
    separate: false,
    blossoms: ["gaensebluemchen", "butterblume", "kornblume", "mohn"],
    roots: [60, 67],
    bloomsNeeded: 10,
  },
  {
    route: "beet-2",
    opensAfter: "beet-1",
    competencies: ["intervall-benennen", "intervall-qualitaet"],
    answers: intervalAnswers([
      "prime",
      "kleine-sekunde",
      "grosse-sekunde",
      "kleine-terz",
      "grosse-terz",
      "quarte",
      "tritonus",
      "quinte",
      "kleine-sexte",
      "grosse-sexte",
      "kleine-septime",
      "grosse-septime",
      "oktave",
    ]),
    directions: ["up", "down"],
    modes: ["melodic"],
    enharmonic: false,
    sing: false,
    showHalftones: true,
    separate: false,
    blossoms: ["aster", "kosmee", "tagetes"],
    roots: [60, 67],
    bloomsNeeded: 12,
  },
  {
    route: "beet-3",
    opensAfter: "beet-2",
    competencies: ["intervalle-erkennen-singen"],
    answers: intervalAnswers(INTERVALS.map((interval) => interval.id)),
    directions: ["up", "down"],
    modes: ["harmonic"],
    enharmonic: true,
    sing: false,
    showHalftones: true,
    separate: true,
    blossoms: ["dahlie", "sonnenblume", "strahlenblume"],
    roots: [57, 69],
    bloomsNeeded: 15,
  },
  {
    route: "beet-singen",
    opensAfter: "beet-3",
    competencies: ["intervalle-erkennen-singen"],
    answers: intervalAnswers(["grosse-sekunde", "kleine-terz", "grosse-terz", "quarte", "quinte", "oktave"]),
    directions: ["up"],
    modes: ["melodic"],
    enharmonic: false,
    sing: true,
    showHalftones: true,
    separate: false,
    blossoms: ["dahlie", "sonnenblume", "strahlenblume"],
    roots: [57, 62],
    bloomsNeeded: 8,
  },
];
