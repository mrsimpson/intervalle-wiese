// The intervals of the app by half steps, from the prime to the octave (source: learning map Musik, Wikipedia
// "Intervall (Musik)"). The names are the keys "interval.<id>" in src/messages/de.json.
export interface Interval {
  /** The id, also the key of its name in the messages. */
  readonly id: string;
  /** The distance in half steps. */
  readonly halftones: number;
}

export const INTERVALS: readonly Interval[] = [
  { id: "prime", halftones: 0 },
  { id: "kleine-sekunde", halftones: 1 },
  { id: "grosse-sekunde", halftones: 2 },
  { id: "kleine-terz", halftones: 3 },
  { id: "grosse-terz", halftones: 4 },
  { id: "quarte", halftones: 5 },
  { id: "tritonus", halftones: 6 },
  { id: "quinte", halftones: 7 },
  { id: "kleine-sexte", halftones: 8 },
  { id: "grosse-sexte", halftones: 9 },
  { id: "kleine-septime", halftones: 10 },
  { id: "grosse-septime", halftones: 11 },
  { id: "oktave", halftones: 12 },
];
