// The blossoms of the bouquet, seen from above. A blossom is rings of petals (layers) around a heart. The Beete
// name the blossoms they give; the harder the Beet, the more spectacular the blossoms (more layers, more petals).
export interface Layer {
  /** How many petals the ring has. */
  readonly count: number;
  /** The length of a petal from the heart, in units of the 100 × 100 meadow. */
  readonly length: number;
  readonly width: number;
  readonly color: string;
  /** The turn of the ring against the first ring, in degrees. */
  readonly offset?: number;
}

export interface Blossom {
  readonly id: string;
  readonly layers: readonly Layer[];
  readonly heart: { readonly radius: number; readonly color: string };
}

export const BLOSSOMS: readonly Blossom[] = [
  {
    id: "gaensebluemchen",
    layers: [{ count: 14, length: 11, width: 3.2, color: "#fbfbf6" }],
    heart: { radius: 3.4, color: "#f4c430" },
  },
  {
    id: "butterblume",
    layers: [{ count: 5, length: 9, width: 9, color: "#f7cb15" }],
    heart: { radius: 2.6, color: "#d99a00" },
  },
  {
    id: "kornblume",
    layers: [
      { count: 8, length: 12, width: 4.6, color: "#3b6fd8" },
      { count: 8, length: 8, width: 3.6, color: "#7aa2f0", offset: 22.5 },
    ],
    heart: { radius: 2.6, color: "#2a2a7a" },
  },
  {
    id: "mohn",
    layers: [{ count: 4, length: 11, width: 11, color: "#e0302a" }],
    heart: { radius: 3.2, color: "#1e1e1e" },
  },
  {
    id: "aster",
    layers: [
      { count: 18, length: 13, width: 3.4, color: "#8e5bd6" },
      { count: 14, length: 9, width: 3.2, color: "#b894ee", offset: 10 },
    ],
    heart: { radius: 3, color: "#f4c430" },
  },
  {
    id: "kosmee",
    layers: [
      { count: 8, length: 13, width: 8, color: "#e8579a" },
      { count: 8, length: 8, width: 5.4, color: "#f7a8cd", offset: 22.5 },
    ],
    heart: { radius: 3.2, color: "#f4c430" },
  },
  {
    id: "tagetes",
    layers: [
      { count: 12, length: 13, width: 6.2, color: "#e8730c" },
      { count: 12, length: 10, width: 5.4, color: "#f59a23", offset: 15 },
      { count: 10, length: 6.5, width: 4.2, color: "#f9c74f", offset: 5 },
    ],
    heart: { radius: 2.4, color: "#8a3b00" },
  },
];

/** The blossom with this id; an unknown id gets the first blossom. */
export function blossomOf(id: string): Blossom {
  return BLOSSOMS.find((blossom) => blossom.id === id) ?? (BLOSSOMS[0] as Blossom);
}
