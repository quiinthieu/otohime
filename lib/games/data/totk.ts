import { type Entry, type Game } from "../model.ts";

function chapter(group: string, filter: string, rows: string[][]): Entry[] {
  return rows.map(([id, name, detail = ""]) => ({
    id,
    name,
    detail,
    group,
    filter,
  }));
}

export const story = chapter("Main Journey", "Story", [
  [
    "great-sky-island",
    "Great Sky Island",
    "Return to the Temple of Time and reach the surface.",
  ],
  ["paraglider", "Paraglider", "Meet Purah at Lookout Landing."],
  ["rito", "Rito Regional Phenomenon", "Tulin of Rito Village"],
  ["goron", "Goron Regional Phenomenon", "Yunobo of Goron City"],
  ["zora", "Zora Regional Phenomenon", "Sidon of the Zora"],
  ["gerudo", "Gerudo Regional Phenomenon", "Riju of Gerudo Town"],
  [
    "castle",
    "Crisis at Hyrule Castle",
    "Finish the investigation after the four regions.",
  ],
  [
    "fifth-sage",
    "Find the Fifth Sage",
    "Follow the trail through the Ring Ruins.",
  ],
  [
    "spirit",
    "Guidance from Ages Past",
    "Complete the fifth companion’s journey.",
  ],
  ["master-sword", "Master Sword", "Recover the blade."],
  ["finale", "The final journey", "See the story through to the credits."],
]);

export const towers = chapter(
  "Skyview Towers",
  "Towers",
  [
    ["landing", "Lookout Landing"],
    ["field", "Hyrule Field"],
    ["lindor", "Lindor’s Brow"],
    ["rospro", "Rospro Pass"],
    ["pikida", "Pikida Stonegrove"],
    ["thyphlo", "Thyphlo Ruins"],
    ["eldin", "Eldin Canyon"],
    ["ulri", "Ulri Mountain"],
    ["zorana", "Upland Zorana"],
    ["lanayru", "Mount Lanayru"],
    ["sahasra", "Sahasra Slope"],
    ["rabella", "Rabella Wetlands"],
    ["popla", "Popla Foothills"],
    ["canyon", "Gerudo Canyon"],
    ["highlands", "Gerudo Highlands"],
  ].map(([id, name]) => ["tower:" + id, name + " Skyview Tower"]),
);

// The Forgotten Temple order avoids revealing the memories out of sequence.
export const tears = chapter(
  "Dragon’s Tears & Geoglyphs",
  "Tears",
  [
    "North Hyrule Plain",
    "Tabantha Hills",
    "Trilby Valley",
    "Batrea Lake",
    "Gerudo Highlands",
    "Illumeni Plateau",
    "Cape Cresia",
    "North Tabantha Snowfield",
    "Talus Plateau",
    "Lake Hylia",
    "Eldin Mountains",
    "Rist Peninsula",
  ].map((location, i) => [
    "tear:" + (i + 1),
    i === 11 ? "Final Tear" : "Geoglyph " + (i + 1),
    location + (i === 11 ? " · After all 11 geoglyphs" : ""),
  ]),
);

export const medals = chapter("Monster Medals", "Medals", [
  ["medal:talus", "Stone Talus", "87 Taluses"],
  ["medal:hinox", "Hinox", "69 Hinoxes"],
  ["medal:molduga", "Molduga", "4 Moldugas"],
  ["medal:flux", "Flux Construct", "35 Flux Constructs"],
  ["medal:frox", "Frox", "40 Frox"],
  ["medal:gleeok", "Gleeok", "14 Gleeoks"],
]);

export const depths = chapter("Into the Depths", "Depths", [
  ["camera", "Camera Work in the Depths", "Join Robbie’s expedition."],
  ["autobuild", "Autobuild", "Visit the Great Abandoned Central Mine."],
  ["kohga:central", "Master Kohga · Central", "Great Abandoned Central Mine"],
  ["kohga:gerudo", "Master Kohga · Gerudo", "Abandoned Gerudo Mine"],
  ["kohga:lanayru", "Master Kohga · Lanayru", "Abandoned Lanayru Mine"],
  ["kohga:hebra", "Master Kohga · Hebra", "Abandoned Hebra Mine"],
]);

function counter(
  group: string,
  id: string,
  name: string,
  limit: number,
  detail = "",
) {
  return { group, filter: group, id, name, limit, detail };
}

export const counters = [
  counter(
    "Sky & Surface",
    "shrines",
    "Shrines of Light",
    152,
    "120 on the surface · 32 in the sky",
  ),
  counter("Sky & Surface", "wills", "Sage’s Wills", 20),
  counter("Sky & Surface", "koroks", "Korok Seeds", 1000),
  counter(
    "Surface",
    "caves",
    "Caves / Bubbul Gems",
    147,
    "Count one Bubbul Gem per cave.",
  ),
  counter("Surface", "wells", "Wells", 58),
  counter("Surface", "signs", "Addison’s Hudson Signs", 81),
  counter("Depths & Devices", "lightroots", "Lightroots", 120),
  counter(
    "Depths & Devices",
    "energy",
    "Energy Wells Upgraded",
    45,
    "1 starting battery + 45 wells = 16 full batteries (3 wells each).",
  ),
  counter("Depths & Devices", "stones", "Schema Stones", 12),
  counter("Depths & Devices", "schematics", "Yiga Schematics", 34),
  counter("Across Hyrule", "compendium", "Hyrule Compendium", 509),
];

export const armor = [
  ["Glide", "Sky", "Glide Mask", "Glide Shirt", "Glide Tights"],
  [
    "Zonaite",
    "Sky",
    "Zonaite Helm",
    "Zonaite Waistguard",
    "Zonaite Shin Guards",
  ],
  ["Hylian", "Surface", "Hylian Hood", "Hylian Tunic", "Hylian Trousers"],
  [
    "Snowquill",
    "Surface",
    "Snowquill Headdress",
    "Snowquill Tunic",
    "Snowquill Trousers",
  ],
  ["Froggy", "Surface", "Froggy Hood", "Froggy Sleeve", "Froggy Leggings"],
  ["Zora", "Surface", "Zora Helm", "Zora Armor", "Zora Greaves"],
  ["Miner’s", "Depths", "Miner’s Mask", "Miner’s Top", "Miner’s Trousers"],
  [
    "Of the Depths",
    "Depths",
    "Hood of the Depths",
    "Tunic of the Depths",
    "Gaiters of the Depths",
  ],
  ["Champion", "Surface", "Champion’s Leathers"],
  [
    "Archaic",
    "Sky",
    "Archaic Tunic",
    "Archaic Legwear",
    "Archaic Warm Greaves",
  ],
].map(([group, filter, ...names]) => ({
  group,
  filter,
  pieces: names.map((name): Entry => {
    const id = name.toLowerCase().replaceAll("’", "").replaceAll(" ", "-");
    return {
      id,
      name,
      group,
      filter,
      detail: "",
      upgrade: group === "Archaic" ? undefined : "star:" + id,
    };
  }),
}));

export const journal = { Notes: "notes", "Next steps": "notes" } as const;

export const totk: Game = {
  slug: "totk",
  name: "Tears of the Kingdom",
  short: "TOTK",
  meta: "The Legend of Zelda · Switch 2",
  playing: true,
  fields: journal,
  tabs: [
    {
      key: "journey",
      name: "Main Journey & Relics",
      chip: "Journey",
      items: [...story, ...towers, ...tears, ...medals, ...depths],
    },
    {
      key: "exploration",
      name: "Exploration Counters",
      chip: "Exploration",
      items: counters,
    },
    {
      key: "armory",
      name: "Armory & Great Fairy Upgrades",
      chip: "Armory",
      items: armor.flatMap((g) => g.pieces),
    },
    { key: "journal", name: "Private Notes & Next Steps", items: [] },
  ],
};
