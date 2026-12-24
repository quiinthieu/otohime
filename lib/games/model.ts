export type Progress = Record<string, number | string>;
export type Archive = Record<string, Progress>;
export interface Entry {
  id: string;
  name: string;
  group: string;
  filter: string;
  detail: string;
  tags?: string[];
  risk?: boolean;
  tiers?: string[];
  copies?: { id: string; location: string }[];
  bean?: boolean;
  fairy?: boolean;
}
export interface Tracker {
  key: string;
  name: string;
  chip?: string;
  items: Entry[];
  guide?: string[];
}
export interface Game {
  slug: string;
  name: string;
  short: string;
  meta: string;
  tabs: Tracker[];
  fields?: Record<
    string,
    number | string[] | "text" | "notes" | "rating" | "review"
  >;
}
export const distinct = (items: string[]) => Array.from(new Set(items));
export const lines = (...parts: unknown[]) =>
  parts
    .filter(Boolean)
    .join("\n")
    .replace(/<[^>]+>/g, "")
    .replaceAll("&amp;", "&");
export function keys(item: Entry) {
  return (
    item.copies?.map((c) => c.id) ??
    (item.bean ? [item.id, item.id + ":bugs"] : [item.id])
  );
}
export function score(item: Entry, p: Progress) {
  const value = keys(item).reduce((sum, k) => sum + Number(p[k] || 0), 0);
  const max = item.tiers ? 4 : keys(item).length;
  return { value, max, done: value === max };
}
export function stats(items: Entry[], p: Progress) {
  const completed = items.filter((i) => score(i, p).done).length;
  return {
    completed,
    total: items.length,
    percent: items.length ? Math.round((100 * completed) / items.length) : 0,
  };
}
