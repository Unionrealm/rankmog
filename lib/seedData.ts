/** Hardcoded global statistics (mean and standard deviation) for each metric */
export const SEED_DATA = {
  // Height
  height: { mean: 175, sd: 7 }, // cm, global male average

  // Physique
  weight: { mean: 80, sd: 15 }, // kg
  bodyFat: { mean: 22, sd: 6 }, // %, lower is better

  // Money
  salary: { mean: 55000, sd: 30000 }, // USD annual
  netWorth: { mean: 35000, sd: 80000 }, // USD

  // Strength
  bench: { mean: 70, sd: 25 }, // kg
  squat: { mean: 90, sd: 30 }, // kg
  deadlift: { mean: 110, sd: 35 }, // kg
  pullups: { mean: 8, sd: 5 }, // reps

  // Social status
  igFollowers: { mean: 500, sd: 2000 },
  tiktokFollowers: { mean: 300, sd: 1500 },
  xFollowers: { mean: 400, sd: 1800 },

  // Extra
  penileLength: { mean: 13.5, sd: 2 }, // cm
} as const;

export type SeedKey = keyof typeof SEED_DATA;
