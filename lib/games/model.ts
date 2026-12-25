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
  limit?: number;
  upgrade?: string;
  tiers?: string[];
  copies?: { id: string; location: string }[];
  bean?: boolean;
  fairy?: boolean;
  slot?: string;
  source?: string;
}
export interface Tracker {
  key: string;
  name: string;
  chip?: string;
  items: Entry[];
  guide?: string[];
  pills?: string[];
}
export interface Game {
  slug: string;
  name: string;
  short: string;
  meta: string;
  playing?: boolean;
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
  if (item.upgrade) return [item.id, item.upgrade];
  return (
    item.copies?.map((c) => c.id) ??
    (item.bean ? [item.id, item.id + ":bugs"] : [item.id])
  );
}
export function bound(item: Entry, key: string) {
  return item.limit ?? (item.tiers || key === item.upgrade ? 4 : 1);
}
export function score(item: Entry, p: Progress) {
  const ids = keys(item);
  const value = ids.reduce((sum, k) => sum + Number(p[k] || 0), 0);
  const max = ids.reduce((sum, k) => sum + bound(item, k), 0);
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
