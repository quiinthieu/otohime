import { isRating } from "./rating.ts";
import { games, tracked } from "./registry.ts";
import { stats, type Archive, type Progress, type Entry } from "./model.ts";
import { BOTW_DATA, BOTW_UPGRADES } from "./data/hyrule.ts";
import { oot } from "./data/oot.ts";
import { botw } from "./data/botw.ts";
import { witcher, cards } from "./data/witcher.ts";
import { CARDS, FACTIONS, OILS } from "./data/continent.ts";

export const relics = [
  ["classified-envelope", "Classified Envelope", "385 entries"],
  ["medal-talus", "Medal · Stone Talus", "40 Taluses"],
  ["medal-molduga", "Medal · Molduga", "4 Moldugas"],
  ["medal-hinox", "Medal · Hinox", "40 Hinoxes"],
  ["hestus-gift", "Hestu's Gift", "900 Koroks"],
];

export const arms = BOTW_DATA.find(
  (g) => g.id === "special-weapons-shields",
)!.items.map((i) => [i.id, i.name.split(" (")[0]]);
export const rewards = [
  "Adult's Wallet",
  "Stone of Agony",
  "Giant's Wallet",
  "Bombchus",
  "Heart Piece",
  "Huge Rupee",
].map((name, i) => ({ name, threshold: i === 5 ? 100 : (i + 1) * 10 }));
export const children = oot.tabs[0].items;
export const plots = children.filter((i) => i.bean);
export const quests = witcher.tabs.find((t) => t.key === "quests")!.items;
export const recipes = botw.tabs.find((t) => t.key === "recipes")!.items;

const upgrades = new Map(
  BOTW_UPGRADES.flatMap((g) => g.items.map((i) => [i.id, g] as const)),
);
function mastered(p: Progress) {
  return BOTW_UPGRADES.filter((g) =>
    g.items.every((i) => p["star:" + i.id] === 4),
  );
}
export function armory(p: Progress) {
  const maxed = new Set(mastered(p));
  return BOTW_DATA.filter(
    (g) => !["special-trophies", "special-weapons-shields"].includes(g.id),
  ).map((g) => {
    const pieces = g.items.map((i) => ({
      ...i,
      acquired: !!p[i.id],
      maxed: maxed.has(upgrades.get(i.id)!),
      rank: upgrades.has(i.id) ? Number(p["star:" + i.id] || 0) : null,
    }));
    return {
      name: g.name,
      category: g.category,
      bonus: g.bonus.split("★★ Bonus: ")[1],
      pieces,
    };
  });
}

export function decks(p: Progress) {
  return FACTIONS.map((deck) => {
    const copies = CARDS.filter((c) => c.faction === deck.id);
    const names = cards.filter((c) => c.filter === deck.name);
    return {
      name: deck.name,
      copies: copies.filter((c) => p[c.id]).length,
      total: copies.length,
      unique: names.filter((c) => c.copies!.some((copy) => p[copy.id])).length,
      names: names.length,
    };
  });
}

export function oilTier(p: Progress, id: string) {
  if (p[id + ":superior"]) return "Superior +50%";
  if (p[id + ":enhanced"]) return "Enhanced +25%";
  if (p[id + ":basic"]) return "Basic +10%";
  return "Uncrafted";
}

export function summarize(archive: Archive) {
  const { botw: b, oot: o, "witcher-3": w } = archive;
  const totals = games.map((g) =>
    stats(g.tabs.flatMap(tracked), archive[g.slug]),
  );
  const total = totals.reduce((sum, t) => sum + t.total, 0);
  const completed = totals.reduce((sum, t) => sum + t.completed, 0);
  const stars = [...upgrades.keys()].reduce(
    (sum, id) => sum + Number(b["star:" + id] || 0),
    0,
  );
  const maxed = mastered(b);
  const medals = relics.filter(([id]) => b[id]);
  const songs = children.filter(
    (i) => i.filter === "2. Songs" && o[i.id],
  ).length;
  const beans = plots.filter((i) => o[i.id]).length;
  const skulls = Number(o.skulltulas || 0);
  const copies = CARDS.filter((c) => w[c.id]).length;
  const superior = OILS.filter((o) => w[o.id + ":superior"]).length;
  const earned = [
    [...medals, ...arms.filter(([id]) => b[id])]
      .map(([, name]) => name)
      .concat(maxed.map((g) => g.name + " ★★★★")),
    rewards
      .filter((r) => skulls >= r.threshold)
      .map((r) => r.name)
      .concat(
        songs === 5 ? ["All five songs"] : [],
        beans === 8 ? ["Eight beans planted"] : [],
      ),
    [
      ...decks(w)
        .filter((d) => d.copies === d.total)
        .map((d) => d.name),
      ...OILS.filter((o) => w[o.id + ":superior"]).map(
        (o) => "Superior " + o.name,
      ),
    ],
  ];
  const count = (items: Entry[], p: Progress) => stats(items, p).completed;
  const disciplines = [
    {
      Gear: count(botw.tabs[0].items, b) + "/135",
      "★ Upgrades": stars + "/280 ★",
      Cookbook: count(recipes, b) + "/53",
      Medals: medals.length + "/5",
    },
    {
      Checklist: totals[1].completed + "/65",
      Skulltulas: skulls + "/100",
      Songs: songs + "/5",
      "Beans planted": beans + "/8",
    },
    {
      Quests: count(quests, w) + "/101",
      Gwent: copies + "/255",
      "Blade Oils": count(witcher.tabs[2].items, w) + "/36",
      "Missables Cleared":
        count(
          quests.filter((i) => i.risk),
          w,
        ) + "/51",
    },
  ];
  const amount = (n: number, label: string) =>
    n + " " + label + (n === 1 ? "" : "s");
  const descriptions = [
    maxed.length
      ? amount(maxed.length, "armor group") + " at four stars."
      : stars
        ? amount(stars, "star") + " from the Great Fairies."
        : "An armory, a cookbook and the relics of Hyrule.",
    songs || beans
      ? amount(songs, "song") +
        " learned and " +
        amount(beans, "bean") +
        " planted."
      : "Childhood journeys before the Temple of Time.",
    w.Region
      ? "Geralt’s trail leads to " + w.Region + "."
      : superior
        ? amount(superior, "superior oil") + " crafted."
        : "From White Orchard to Toussaint, one contract at a time.",
  ];
  const worlds = games.map((game, i) => ({
    game,
    ...totals[i],
    rating: isRating(archive[game.slug].rating)
      ? Number(archive[game.slug].rating)
      : undefined,
    review: String(archive[game.slug].review || ""),
    earned: earned[i],
    disciplines: disciplines[i],
    description: descriptions[i],
  }));
  // Give each world a place on the shelf before showing its next trophy.
  const highlights = worlds
    .flatMap(({ game, earned }) =>
      earned.map((name, rank) => ({ game, name, rank })),
    )
    .sort((a, b) => a.rank - b.rank);
  return {
    featured: highlights.slice(0, 6),
    earnedCount: highlights.length,
    total,
    completed,
    percent: Math.round((completed * 100) / total),
    stars,
    skulls,
    copies,
    maxed: maxed.length,
    superior,
    worlds,
  };
}
