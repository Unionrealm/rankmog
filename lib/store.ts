const STORAGE_KEY = "rankmog_inputs";

export type UserInputs = {
  height?: number;
  weight?: number;
  bodyFat?: number;
  salary?: number;
  netWorth?: number;
  bench?: number;
  squat?: number;
  deadlift?: number;
  pullups?: number;
  igFollowers?: number;
  tiktokFollowers?: number;
  xFollowers?: number;
};

export type CategoryInputs = Record<string, Record<string, number>>;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function saveCategory(category: string, data: Record<string, number>): void {
  if (!isBrowser()) return;
  const all = getAllRaw();
  all[category] = data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function loadCategory(category: string): Record<string, number> | null {
  if (!isBrowser()) return null;
  const all = getAllRaw();
  return all[category] ?? null;
}

export function getAllRaw(): CategoryInputs {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getAllInputs(): UserInputs {
  const all = getAllRaw();
  const flat: UserInputs = {};
  for (const categoryData of Object.values(all)) {
    Object.assign(flat, categoryData);
  }
  return flat;
}

export function clearAll(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getCompletedCategories(): string[] {
  const all = getAllRaw();
  return Object.keys(all).filter((k) => Object.keys(all[k]).length > 0);
}
