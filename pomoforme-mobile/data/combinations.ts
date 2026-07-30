// Boxing combination types and curated combinations will live here.
export type Punch =
  | "jab"
  | "cross"
  | "lead hook"
  | "rear hook"
  | "lead-uppercut"
  | "rear-uppercut";

export type Combination = {
  weight: number;
  punches: Punch[];
};

export const combinations: Combination[] = [
  // Single punches: 25%
  { weight: 15, punches: ["jab"] },
  { weight: 6, punches: ["cross"] },
  { weight: 4, punches: ["lead hook"] },

  // Two-punch combinations: 45%
  { weight: 12, punches: ["jab", "jab"] },
  { weight: 18, punches: ["jab", "cross"] },
  { weight: 6, punches: ["lead hook", "cross"] },
  { weight: 9, punches: ["cross", "lead hook"] },

  // Three-punch combinations: 25%
  { weight: 8, punches: ["jab", "jab", "cross"] },
  { weight: 8, punches: ["jab", "cross", "lead hook"] },
  { weight: 5, punches: ["cross", "lead hook", "cross"] },
  { weight: 4, punches: ["jab", "lead hook", "cross"] },

  // Four-punch combinations: 5%
  { weight: 5, punches: ["jab", "cross", "lead hook", "cross"] },
];
