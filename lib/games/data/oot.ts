import { SECTIONS, ALL_FAIRY_FEES } from "./temple.ts";
import { lines, type Game } from "../model.ts";

export const oot: Game = {
  slug: "oot",
  short: "OOT",
  name: "Ocarina of Time Remake",
  meta: "The Legend of Zelda · Switch 2",
  fields: { skulltulas: 100, thoughts: 999, song: "text", order: "text" },
  tabs: [
    {
      key: "child",
      chip: "Checklist",
      name: "Pre-Temple Checklist",
      items: SECTIONS.flatMap((s) =>
        s.items.map(
          (i: {
            id: string;
            title: string;
            desc: string;
            tags: string[];
            dualBean?: boolean;
            isFairy?: boolean;
            groupCallout?: string;
            keys?: string;
            rupee?: string;
          }) => ({
            id: i.id,
            name: i.title,
            group: s.title,
            filter: s.short,
            bean: i.dualBean,
            fairy: i.isFairy,
            tags: i.tags,
            risk: i.tags.includes("CHILD ONLY"),
            detail: lines(i.groupCallout, i.keys, i.rupee, i.desc),
          }),
        ),
      ),
    },
    {
      key: "fees",
      name: "Rupee & Fairy Guide",
      items: [],
      guide: ALL_FAIRY_FEES.map(
        (f) => f.visit + " · " + f.fee + " Rupees — " + f.typical,
      ),
    },
    { key: "song", name: "Scarecrow’s Song", items: [] },
  ],
};
