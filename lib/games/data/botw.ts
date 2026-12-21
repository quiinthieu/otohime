import { BOTW_DATA, BOTW_RECIPES, BOTW_UPGRADES, guide } from "./hyrule.ts";
import { lines, type Game } from "../model.ts";

export const botw: Game = {
  slug: "botw",
  short: "BOTW",
  name: "Breath of the Wild",
  meta: "The Legend of Zelda · Switch",
  tabs: [
    {
      key: "gear",
      chip: "Gear",
      name: "Gear & Items",
      items: BOTW_DATA.flatMap((g) =>
        g.items.map((i) => ({
          ...i,
          group: g.name,
          filter: g.tag,
          detail: lines(g.bonus, g.howToGet),
        })),
      ),
    },
    {
      key: "stars",
      chip: "★ Upgrades",
      name: "★ Upgrades",
      items: BOTW_UPGRADES.flatMap((g) =>
        g.items.map((i) => ({
          id: "star:" + i.id,
          name: i.name,
          group: g.name,
          filter: g.tag,
          detail: g.setBonus,
          tiers: g.tiers,
        })),
      ),
    },
    {
      key: "recipes",
      chip: "Cookbook",
      name: "Cookbook",
      items: BOTW_RECIPES.map((i) => ({
        ...i,
        group: i.tag,
        filter: i.tag,
        detail: lines(
          i.formula,
          i.variations,
          i.benefits,
          "Sell · " + i.sellPrice,
        ),
      })),
    },
    { key: "dlc", name: "DLC Pack 2 Guide", items: [], guide },
  ],
};
