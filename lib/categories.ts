export type FieldDef = {
  key: string;
  label: string;
  unit: string;
  placeholder: string;
  min?: number;
  max?: number;
  step?: number;
};

export type CategoryDef = {
  slug: string;
  label: string;
  icon: string;
  description: string;
  fields: FieldDef[];
  color: string;
};

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "height",
    label: "Height",
    icon: "📏",
    description: "How tall are you? Height is one of the most heritable traits.",
    color: "#00d4ff",
    fields: [
      {
        key: "height",
        label: "Height",
        unit: "cm",
        placeholder: "e.g. 180",
        min: 100,
        max: 250,
      },
    ],
  },
  {
    slug: "physique",
    label: "Physique",
    icon: "💪",
    description: "Your body composition. Lower body fat = higher rank.",
    color: "#00ff88",
    fields: [
      {
        key: "weight",
        label: "Weight",
        unit: "kg",
        placeholder: "e.g. 80",
        min: 30,
        max: 300,
      },
      {
        key: "bodyFat",
        label: "Body Fat",
        unit: "%",
        placeholder: "e.g. 15",
        min: 3,
        max: 60,
        step: 0.5,
      },
    ],
  },
  {
    slug: "money",
    label: "Money",
    icon: "💰",
    description: "Your financial power. Salary and net worth combined.",
    color: "#ffd700",
    fields: [
      {
        key: "salary",
        label: "Annual Salary",
        unit: "USD",
        placeholder: "e.g. 75000",
        min: 0,
      },
      {
        key: "netWorth",
        label: "Net Worth",
        unit: "USD",
        placeholder: "e.g. 50000",
        min: -10000000,
      },
    ],
  },
  {
    slug: "strength",
    label: "Strength",
    icon: "🏋️",
    description: "Raw power. Bench, squat, deadlift, and pull-ups.",
    color: "#ff8c00",
    fields: [
      {
        key: "bench",
        label: "Bench Press",
        unit: "kg",
        placeholder: "e.g. 100",
        min: 0,
        max: 500,
      },
      {
        key: "squat",
        label: "Squat",
        unit: "kg",
        placeholder: "e.g. 120",
        min: 0,
        max: 600,
      },
      {
        key: "deadlift",
        label: "Deadlift",
        unit: "kg",
        placeholder: "e.g. 150",
        min: 0,
        max: 700,
      },
      {
        key: "pullups",
        label: "Pull-ups",
        unit: "reps",
        placeholder: "e.g. 10",
        min: 0,
        max: 100,
      },
    ],
  },
  {
    slug: "status",
    label: "Status",
    icon: "👑",
    description: "Your social media reach and influence.",
    color: "#b44fff",
    fields: [
      {
        key: "igFollowers",
        label: "Instagram Followers",
        unit: "followers",
        placeholder: "e.g. 1000",
        min: 0,
      },
      {
        key: "tiktokFollowers",
        label: "TikTok Followers",
        unit: "followers",
        placeholder: "e.g. 500",
        min: 0,
      },
      {
        key: "xFollowers",
        label: "X (Twitter) Followers",
        unit: "followers",
        placeholder: "e.g. 200",
        min: 0,
      },
    ],
  },
];

export const CATEGORY_ORDER = CATEGORIES.map((c) => c.slug);

export function getCategoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getNextCategory(currentSlug: string): string | null {
  const idx = CATEGORY_ORDER.indexOf(currentSlug);
  if (idx === -1 || idx >= CATEGORY_ORDER.length - 1) return null;
  return CATEGORY_ORDER[idx + 1];
}
