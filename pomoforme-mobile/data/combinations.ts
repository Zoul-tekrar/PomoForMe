// Boxing combination types and curated combinations will live here.
export type Punch =
  | "jab"
  | "cross"
  | "lead hook"
  | "rear hook"
  | "lead-uppercut"
  | "rear-uppercut";

export type Combination = {
  punches: Punch[];
};

export const combinations: Combination[] = [
  { punches: ["jab"] },
  { punches: ["jab", "jab"] },
  { punches: ["cross"] },
  { punches: ["lead hook"] },
  { punches: ["jab", "cross"] },
  { punches: ["jab", "jab", "cross"] },
  { punches: ["jab", "cross", "lead hook"] },
  { punches: ["cross", "lead hook"] },
  { punches: ["lead hook", "cross"] },
  { punches: ["cross", "lead hook", "cross"] },
  { punches: ["jab", "lead hook", "cross"] },
  { punches: ["jab", "cross", "lead hook", "cross"] },
];
