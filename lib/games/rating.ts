export const reviewLimit = 280;
export const ratings = Array.from({ length: 19 }, (_, i) => 1 + i / 2);

export function isRating(value: unknown): value is number {
  return typeof value === "number" && ratings.includes(value);
}

export function formatRating(value: number) {
  return value.toFixed(1);
}
