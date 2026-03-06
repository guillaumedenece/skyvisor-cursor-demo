export type FruitId =
  | "apple"
  | "pear"
  | "orange"
  | "grapefruit"
  | "kiwi"
  | "pomegranate"
  | "strawberry"
  | "cherry"
  | "apricot"
  | "peach"
  | "plum"
  | "watermelon"
  | "blueberry"
  | "blackberry"
  | "raspberry"
  | "grape"
  | "fig"
  | "cranberry";

export type Fruit = {
  id: FruitId;
  name: string;
};

export const FRUITS: Record<FruitId, Fruit> = {
  apple: { id: "apple", name: "Apple" },
  pear: { id: "pear", name: "Pear" },
  orange: { id: "orange", name: "Orange" },
  grapefruit: {
    id: "grapefruit",
    name: "Grapefruit"
  },
  kiwi: { id: "kiwi", name: "Kiwi" },
  pomegranate: {
    id: "pomegranate",
    name: "Pomegranate"
  },
  strawberry: {
    id: "strawberry",
    name: "Strawberry"
  },
  cherry: { id: "cherry", name: "Cherry" },
  apricot: {
    id: "apricot",
    name: "Apricot"
  },
  peach: { id: "peach", name: "Peach" },
  plum: { id: "plum", name: "Plum" },
  watermelon: {
    id: "watermelon",
    name: "Watermelon"
  },
  blueberry: {
    id: "blueberry",
    name: "Blueberry"
  },
  blackberry: {
    id: "blackberry",
    name: "Blackberry"
  },
  raspberry: {
    id: "raspberry",
    name: "Raspberry"
  },
  grape: { id: "grape", name: "Grape" },
  fig: { id: "fig", name: "Fig" },
  cranberry: {
    id: "cranberry",
    name: "Cranberry"
  }
};

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
] as const;

export type MonthName = (typeof MONTHS)[number];

export const FRUITS_BY_MONTH: Record<MonthName, FruitId[]> = {
  January: ["orange", "grapefruit", "kiwi", "apple", "pear"],
  February: ["orange", "grapefruit", "kiwi", "pomegranate", "apple"],
  March: ["strawberry", "orange", "kiwi", "grapefruit", "apple"],
  April: ["strawberry", "cherry", "apricot", "orange", "kiwi"],
  May: ["strawberry", "cherry", "apricot", "blueberry", "raspberry"],
  June: ["cherry", "apricot", "peach", "blueberry", "blackberry"],
  July: ["peach", "plum", "watermelon", "blueberry", "blackberry"],
  August: ["watermelon", "grape", "fig", "peach", "plum"],
  September: ["grape", "fig", "apple", "pear", "plum"],
  October: ["apple", "pear", "pomegranate", "fig", "grape"],
  November: ["apple", "pear", "pomegranate", "cranberry", "grapefruit"],
  December: ["orange", "grapefruit", "pomegranate", "cranberry", "kiwi"]
};

export function normalizeMonth(input: string): MonthName | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const maybeNumber = Number(trimmed);
  if (Number.isInteger(maybeNumber) && maybeNumber >= 1 && maybeNumber <= 12) {
    return MONTHS[maybeNumber - 1];
  }

  const lower = trimmed.toLowerCase();
  const match = MONTHS.find((m) => m.toLowerCase() === lower);
  if (match) return match;

  // Also accept short forms like "jan", "sept"
  const matchPrefix = MONTHS.find((m) => m.toLowerCase().startsWith(lower));
  return matchPrefix ?? null;
}

