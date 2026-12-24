import { totk } from "./data/totk.ts";
import { botw } from "./data/botw.ts";
import { oot } from "./data/oot.ts";
import { witcher } from "./data/witcher.ts";
import { bound, keys, type Game, type Archive, type Entry } from "./model.ts";

export const games: Game[] = [botw, oot, witcher, totk].map((game) => ({
  ...game,
  fields: { ...game.fields, rating: "rating", review: "review" },
}));
export function gameFor(slug: string) {
  return games.find((g) => g.slug === slug);
}
export function tracked(tab: { items: Entry[] }) {
  return tab.items.filter((i) => !i.id.startsWith("loot"));
}
export function empty(): Archive {
  return Object.fromEntries(games.map((g) => [g.slug, {}]));
}
export const rules = new Map(
  games.map((g) => [
    g.slug,
    new Map([
      ...Object.entries(g.fields ?? {}),
      ...g.tabs.flatMap((t) =>
        tracked(t).flatMap((i) =>
          keys(i).map((k) => [k, bound(i, k)] as const),
        ),
      ),
    ]),
  ]),
);
