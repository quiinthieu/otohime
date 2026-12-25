import {
  armor,
  counters,
  fabrics,
  keyItems,
  medals as monsters,
  tears,
  towers,
  story,
  depths,
} from "./data/totk.ts";
import { isRating } from "./rating.ts";
import { games, milestones } from "./registry.ts";
import {
  distinct,
  stats,
  type Archive,
  type Progress,
  type Entry,
} from "./model.ts";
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
  "Echo Gem",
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

// Gallery categories: TotK armor groups share one source, so a group
// filter of "Amiibo" or "In-Game Only" matches each of its pieces.
const categories: Record<string, string> = {
  "In-Game": "in-game only",
  "In-Game + Amiibo": "amiibo",
  "Amiibo-Exclusive": "amiibo-exclusive",
};
export function showcase(items: Entry[], p: Progress) {
  return distinct(items.map((i) => i.group)).map((name) => {
    const pieces = items.filter((i) => i.group === name);
    return {
      name,
      category: categories[pieces[0].source!],
      pieces: pieces.map(({ id, name, upgrade, slot }) => ({
        id,
        name,
        acquired: !!p[id],
        maxed: !!upgrade && p[upgrade] === 4,
        rank: upgrade ? Number(p[upgrade] || 0) : null,
        fixed: !!slot && !upgrade,
      })),
    };
  });
}
export const skyArmory = (p: Progress) =>
  showcase(
    armor.flatMap((g) => g.pieces),
    p,
  );
// Story and fabric entries repeated on the gear tab already have exhibits.
const shown = new Set([...story, ...depths, ...fabrics].map((i) => i.id));
export const keyGear = (p: Progress) =>
  showcase(
    keyItems.filter((i) => !shown.has(i.id)),
    p,
  );

export function summarize(archive: Archive) {
  const { botw: b, oot: o, "witcher-3": w, totk: t } = archive;
  const totals = games.map((g) => stats(milestones(g), archive[g.slug]));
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
  const sky = skyArmory(t);
  const gear = sky.flatMap((g) => g.pieces);
  const owned = gear.filter((i) => i.acquired).length;
  const skyPieces = gear.filter((i) => i.rank !== null);
  const skyStars = skyPieces.reduce((n, piece) => n + (piece.rank ?? 0), 0);
  const earned: Record<string, string[]> = {
    botw: [...medals, ...arms.filter(([id]) => b[id])]
      .map(([, name]) => name)
      .concat(maxed.map((g) => g.name + " ★★★★")),
    oot: rewards
      .filter((r) => skulls >= r.threshold)
      .map((r) => r.name)
      .concat(
        songs === 5 ? ["All five songs"] : [],
        beans === 8 ? ["Eight beans planted"] : [],
      ),
    "witcher-3": [
      ...decks(w)
        .filter((d) => d.copies === d.total)
        .map((d) => d.name),
      ...OILS.filter((o) => w[o.id + ":superior"]).map(
        (o) => "Superior " + o.name,
      ),
    ],
    totk: [
      ...(towers.every((i) => t[i.id])
        ? [`Skyview Towers · ${towers.length}/${towers.length}`]
        : []),
      ...counters
        .filter((i) => t[i.id] === i.limit)
        .map((i) => "All " + i.limit.toLocaleString("en") + " " + i.name),
      ...(tears.every((i) => t[i.id]) ? ["Dragon’s Tears"] : []),
      ...monsters.filter((i) => t[i.id]).map((i) => i.name + " Medal"),
      ...sky
        .filter((g) => g.pieces.every((i) => i.maxed))
        .map((g) => g.name + " ★★★★"),
      ...(fabrics.every((i) => t[i.id])
        ? [`Paraglider Fabrics · ${fabrics.length}/${fabrics.length}`]
        : []),
    ],
  };
  const count = (items: Entry[], p: Progress) => stats(items, p).completed;
  const disciplines: Record<string, Record<string, string>> = {
    botw: {
      Gear: count(botw.tabs[0].items, b) + "/135",
      "★ Upgrades": stars + "/280 ★",
      Cookbook: count(recipes, b) + "/53",
      Medals: medals.length + "/5",
    },
    oot: {
      Checklist: count(children, o) + "/" + children.length,
      Skulltulas: skulls + "/100",
      Songs: songs + "/5",
      "Beans planted": beans + "/8",
    },
    "witcher-3": {
      Quests: count(quests, w) + "/101",
      Gwent: copies + "/255",
      "Blade Oils": count(witcher.tabs[2].items, w) + "/36",
      "Missables Cleared":
        count(
          quests.filter((i) => i.risk),
          w,
        ) + "/51",
    },
    totk: {
      Journey:
        count([...story, ...depths], t) + "/" + (story.length + depths.length),
      Armory: owned + "/" + gear.length,
      Fabrics: count(fabrics, t) + "/" + fabrics.length,
      Towers: count(towers, t) + "/" + towers.length,
      Tears: count(tears, t) + "/" + tears.length,
      Medals: count(monsters, t) + "/" + monsters.length,
    },
  };
  const amount = (n: number, label: string) =>
    n + " " + label + (n === 1 ? "" : "s");
  const descriptions: Record<string, string> = {
    botw: maxed.length
      ? amount(maxed.length, "armor group") + " at four stars."
      : stars
        ? amount(stars, "star") + " from the Great Fairies."
        : "An armory, a cookbook and the relics of Hyrule.",
    oot:
      songs || beans
        ? amount(songs, "song") +
          " learned and " +
          amount(beans, "bean") +
          " planted."
        : "Childhood journeys before the Temple of Time.",
    "witcher-3": w.Region
      ? "Geralt’s trail leads to " + w.Region + "."
      : superior
        ? amount(superior, "superior oil") + " crafted."
        : "From White Orchard to Toussaint, one contract at a time.",
    totk: "From the sky islands to the roots beneath Hyrule.",
  };
  const worlds = games.map((game, i) => ({
    game,
    ...totals[i],
    rating: isRating(archive[game.slug].rating)
      ? Number(archive[game.slug].rating)
      : undefined,
    review: String(archive[game.slug].review || ""),
    earned: earned[game.slug],
    disciplines: disciplines[game.slug],
    description: descriptions[game.slug],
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
    stars: stars + skyStars,
    starLimit: (upgrades.size + skyPieces.length) * 4,
    skulls,
    copies,
    maxed: maxed.length,
    superior,
    worlds,
  };
}
