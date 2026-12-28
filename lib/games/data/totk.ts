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
    "Sky & Surface",
    "maps",
    "Old Maps",
    31,
    "Found on sky islands · each one marks a Depths treasure.",
  ),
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
    "1 starting battery + 45 wells = 8 batteries upgraded from green to blue (3 wells each)",
  ),
  counter("Depths & Devices", "stones", "Schema Stones", 12),
  counter("Depths & Devices", "schematics", "Yiga Schematics", 34),
  counter("Across Hyrule", "compendium", "Hyrule Compendium", 509),
];

// PR #50 IDs: lowercase name, apostrophes dropped, spaces to hyphens.
const slug = (name: string) =>
  name.toLowerCase().replaceAll("’", "").replaceAll(" ", "-");
const slots = { H: "Head", B: "Body", L: "Legs", F: "Full Set" } as const;

// All 135 pieces in the in-game inventory order: [group, slots, ...pieces].
const sets: [string, string, ...string[]][] = [
  [
    "Archaic",
    "BLL",
    "Archaic Tunic",
    "Archaic Legwear",
    "Archaic Warm Greaves",
  ],
  ["Hylian", "HBL", "Hylian Hood", "Hylian Tunic", "Hylian Trousers"],
  [
    "Soldier’s",
    "HBL",
    "Soldier’s Helm",
    "Soldier’s Armor",
    "Soldier’s Greaves",
  ],
  [
    "Snowquill",
    "HBL",
    "Snowquill Headdress",
    "Snowquill Tunic",
    "Snowquill Trousers",
  ],
  [
    "Flamebreaker",
    "HBL",
    "Flamebreaker Helm",
    "Flamebreaker Armor",
    "Flamebreaker Boots",
  ],
  ["Zora", "HBL", "Zora Helm", "Zora Armor", "Zora Greaves"],
  [
    "Desert Voe",
    "HBL",
    "Desert Voe Headband",
    "Desert Voe Spaulder",
    "Desert Voe Trousers",
  ],
  ["Rubber", "HBL", "Rubber Helm", "Rubber Armor", "Rubber Tights"],
  ["Stealth", "HBL", "Stealth Mask", "Stealth Chest Guard", "Stealth Tights"],
  ["Climbing", "HBL", "Climber’s Bandanna", "Climbing Gear", "Climbing Boots"],
  [
    "Barbarian",
    "HBL",
    "Barbarian Helm",
    "Barbarian Armor",
    "Barbarian Leg Wraps",
  ],
  ["Radiant", "HBL", "Radiant Mask", "Radiant Shirt", "Radiant Tights"],
  [
    "Royal Guard",
    "HBL",
    "Royal Guard Cap",
    "Royal Guard Uniform",
    "Royal Guard Boots",
  ],
  ["Froggy", "HBL", "Froggy Hood", "Froggy Sleeve", "Froggy Leggings"],
  ["Glide", "HBL", "Glide Mask", "Glide Shirt", "Glide Tights"],
  [
    "Depths",
    "HBL",
    "Hood of the Depths",
    "Tunic of the Depths",
    "Gaiters of the Depths",
  ],
  ["Miner’s", "HBL", "Miner’s Mask", "Miner’s Top", "Miner’s Trousers"],
  ["Mystic", "HBL", "Mystic Headpiece", "Mystic Robe", "Mystic Trousers"],
  ["Ember", "HBL", "Ember Headdress", "Ember Shirt", "Ember Trousers"],
  ["Charged", "HBL", "Charged Headdress", "Charged Shirt", "Charged Trousers"],
  [
    "Frostbite",
    "HBL",
    "Frostbite Headdress",
    "Frostbite Shirt",
    "Frostbite Trousers",
  ],
  ["Yiga", "HBL", "Yiga Mask", "Yiga Armor", "Yiga Tights"],
  [
    "Divine Helms",
    "HHHH",
    "Vah Medoh Divine Helm",
    "Vah Rudania Divine Helm",
    "Vah Ruta Divine Helm",
    "Vah Naboris Divine Helm",
  ],
  [
    "Zonaite",
    "HBL",
    "Zonaite Helm",
    "Zonaite Waistguard",
    "Zonaite Shin Guards",
  ],
  [
    "Circlets & Earrings",
    "HHHHHH",
    "Diamond Circlet",
    "Ruby Circlet",
    "Sapphire Circlet",
    "Topaz Earrings",
    "Opal Earrings",
    "Amber Earrings",
  ],
  [
    "Unique Finds",
    "HHHB",
    "Well-Worn Hair Band",
    "Cece Hat",
    "Lightning Helm",
    "Island Lobster Shirt",
  ],
  ["Sand & Snow Boots", "LL", "Sand Boots", "Snow Boots"],
  [
    "Monster Masks",
    "HHHHH",
    "Bokoblin Mask",
    "Horriblin Mask",
    "Moblin Mask",
    "Lizalfos Mask",
    "Lynel Mask",
  ],
  ["Champion", "BB", "Tunic of Memories", "Champion’s Leathers"],
  [
    "Legendary Masks",
    "HHHHH",
    "Ravio’s Hood",
    "Zant’s Helmet",
    "Midna’s Helmet",
    "Majora’s Mask",
    "Korok Mask",
  ],
  ["Tingle’s", "HBL", "Tingle’s Hood", "Tingle’s Shirt", "Tingle’s Tights"],
  ["Phantom", "HBL", "Phantom Helmet", "Phantom Armor", "Phantom Greaves"],
  [
    "Evil Spirit",
    "HBL",
    "Evil Spirit Mask",
    "Evil Spirit Armor",
    "Evil Spirit Greaves",
  ],
  ["Sheik’s Mask", "H", "Sheik’s Mask"],
  ["Dark", "HBL", "Dark Hood", "Dark Tunic", "Dark Trousers"],
  [
    "Fierce Deity",
    "HBL",
    "Fierce Deity Mask",
    "Fierce Deity Armor",
    "Fierce Deity Boots",
  ],
  [
    "Awakening",
    "HBL",
    "Mask of Awakening",
    "Tunic of Awakening",
    "Trousers of Awakening",
  ],
  [
    "Hero of the Wild",
    "HBL",
    "Cap of the Wild",
    "Tunic of the Wild",
    "Trousers of the Wild",
  ],
  [
    "Hero (NES)",
    "HBL",
    "Cap of the Hero",
    "Tunic of the Hero",
    "Trousers of the Hero",
  ],
  ["Hero of Time", "HBL", "Cap of Time", "Tunic of Time", "Trousers of Time"],
  [
    "Hero of the Wind",
    "HBL",
    "Cap of the Wind",
    "Tunic of the Wind",
    "Trousers of the Wind",
  ],
  [
    "Hero of Twilight",
    "HBL",
    "Cap of Twilight",
    "Tunic of Twilight",
    "Trousers of Twilight",
  ],
  [
    "Hero of the Sky",
    "HBL",
    "Cap of the Sky",
    "Tunic of the Sky",
    "Trousers of the Sky",
  ],
  ["Ancient Hero’s Aspect", "F", "Ancient Hero’s Aspect"],
];

// Great Fairies cannot upgrade these 32 pieces, so they have no star key.
const fixed = new Set([
  "Archaic",
  "Mystic",
  "Unique Finds",
  "Monster Masks",
  "Legendary Masks",
  "Tingle’s",
  "Phantom",
  "Evil Spirit",
  "Dark",
]);

// Every piece is also found in game. These amiibo can drop it as well.
const drops: Record<string, string> = {
  "Vah Medoh Divine Helm": "Revali",
  "Vah Rudania Divine Helm": "Daruk",
  "Vah Ruta Divine Helm": "Mipha",
  "Vah Naboris Divine Helm": "Urbosa",
  "Sheik’s Mask": "Sheik (Super Smash Bros.)",
  "Fierce Deity": "Link (Majora’s Mask)",
  Awakening: "Link (Link’s Awakening)",
  "Hero (NES)": "Link (The Legend of Zelda)",
  "Hero of Time": "Link (Ocarina of Time) or Young Link (Super Smash Bros.)",
  "Hero of the Wind":
    "Toon Link (The Wind Waker) or Toon Link (Super Smash Bros.)",
  "Hero of Twilight": "Link (Twilight Princess) or Link (Super Smash Bros.)",
  "Hero of the Sky": "Link (Skyward Sword)",
};

export const armor = sets.map(([group, kinds, ...names]) => ({
  group,
  pieces: names.map((name, n): Entry => {
    const id = slug(name);
    const amiibo = drops[name] ?? drops[group];
    const slot = slots[kinds[n] as keyof typeof slots];
    return {
      id,
      name,
      group,
      filter: slot,
      slot,
      source: amiibo ? "In-Game + Amiibo" : "In-Game",
      detail: amiibo ? "Also drops from the " + amiibo + " amiibo." : "",
      upgrade: fixed.has(group) ? undefined : "star:" + id,
    };
  }),
}));

function catalog(group: string, source: string, rows: string[][]): Entry[] {
  return rows.map(([name, detail, id = slug(name)]) => ({
    id,
    name,
    group,
    filter: group,
    source,
    detail,
  }));
}
const fabric = (group: string, source: string, rows: string[][]) =>
  catalog(
    group,
    source,
    rows.map(([name, detail]) => [
      name + " Fabric",
      detail,
      "fabric:" + slug(name),
    ]),
  );
const photo = (subject: string) => "Sayge · show him a picture of " + subject;
const scan = (...figures: string[]) => figures.join(" or ") + " amiibo";

export const fabrics = [
  ...fabric("Journey & Landmarks", "In-Game", [
    ["Ordinary", "Default design · the paraglider from Lookout Landing"],
    ["Nostalgic", "Treasure chest in the Temple of Time Ruins"],
    ["Royal Hyrulean", "Treasure chest in Hyrule Castle’s Lockup Back Room"],
    ["Zonai", "Steward Construct · “Legend of the Great Sky Island”"],
  ]),
  ...fabric("Quests & Mini-Games", "In-Game", [
    ["Goron", "Kabetta · “Mine-Cart Land: Death Mountain”"],
    ["Zora", "Ledo · “The Blue Stone”"],
    ["Gerudo", "Finish the Desert Race at the Southern Oasis"],
    ["Sheikah", "Claree · buy any armor at Enchanted in Kakariko Village"],
    ["Korok", "Oaki · “The Secret Room”"],
    ["Hudson Construction", "Rhondson · “Home on Arrange”"],
    [
      "Lucky Clover Gazette",
      "Penn · two “Potential Princess Sightings!” adventures",
    ],
    ["Lurelin Village", "Ralera · “Rattled Ralera”"],
    ["Horse-God", "Pony Points Ledger · 5 Pony Points"],
    [
      "Monster-Control-Crew",
      "Finish all six “Bring Peace” adventures for the Monster Control Crew",
    ],
    ["Zonai Survey Team", "Wortsworth · “Messages from an Ancient Era”"],
    ["Cece", "Sayge · first visit to the Kochi Dye Shop"],
    ["Yiga", "Clear the first stage of “Yiga Clan Training”"],
  ]),
  ...fabric("Sayge’s Photo Requests", "In-Game", [
    ["Chuchu", "Sayge · “Photographing a Chuchu”"],
    ["Horse", photo("a horse")],
    ["Cucco", photo("a Cucco")],
    ["Eldin-Ostrich", photo("an Eldin ostrich")],
    ["Grizzlemaw-Bear", photo("a grizzlemaw bear")],
    ["Aerocuda", photo("an Aerocuda")],
    ["Stalnox", photo("a Stalnox")],
    ["Lynel", photo("any Lynel")],
    ["Gleeok", photo("any Gleeok")],
  ]),
  ...fabric("Completion Rewards", "In-Game", [
    ["Addison’s", "Addison · help with all 81 signboards"],
    ["Robbie’s", "Robbie · show him a completed Hyrule Compendium"],
    ["Koltin’s", "Koltin · trade all 147 Bubbul Gems"],
  ]),
  ...fabric("Breath of the Wild amiibo", "Amiibo-Exclusive", [
    ["Tunic of Memories", scan("Link (Archer)")],
    ["Hylian-Hood", scan("Link (Rider)")],
    ["Ancient-Sheikah", scan("Guardian")],
    ["Hyrule-Princess", scan("Zelda (Breath of the Wild)")],
    ["Bokoblin", scan("Bokoblin")],
    ["Zora-Champion", scan("Mipha")],
    ["Goron-Champion", scan("Daruk")],
    ["Rito-Champion", scan("Revali")],
    ["Gerudo-Champion", scan("Urbosa")],
  ]),
  ...fabric("Tears of the Kingdom amiibo", "Amiibo-Exclusive", [
    ["Champion’s Leathers", scan("Link (Tears of the Kingdom)")],
    ["Princess Zelda", scan("Zelda (Tears of the Kingdom)")],
    ["Gerudo-King", scan("Ganondorf (Tears of the Kingdom)")],
    ["Sage of Wind", scan("Tulin")],
    ["Sage of Fire", scan("Yunobo")],
    ["Sage of Water", scan("Sidon")],
    ["Sage of Lightning", scan("Riju")],
    [
      "Sage of Spirit",
      "Scan the Tears of the Kingdom series amiibo for the fifth Sage",
    ],
  ]),
  ...fabric("The Legend of Zelda amiibo", "Amiibo-Exclusive", [
    ["Pixel", scan("Link (The Legend of Zelda)")],
    [
      "Lon Lon Ranch",
      scan("Link (Ocarina of Time)", "Young Link (Super Smash Bros.)"),
    ],
    ["Majora’s Mask", scan("Link (Majora’s Mask)")],
    ["Sword-Spirit", scan("Link (Skyward Sword)")],
    ["Egg", scan("Link (Link’s Awakening)")],
    ["Bygone-Royal", scan("Zelda (The Wind Waker)")],
    ["Goddess", scan("Zelda & Loftwing")],
    [
      "Mirror of Twilight",
      scan("Link (Twilight Princess)", "Wolf Link", "Link (Super Smash Bros.)"),
    ],
    [
      "King of Red Lions",
      scan("Toon Link (The Wind Waker)", "Toon Link (Super Smash Bros.)"),
    ],
  ]),
  ...fabric("Super Smash Bros. amiibo", "Amiibo-Exclusive", [
    ["Sheik", scan("Sheik (Super Smash Bros.)")],
    ["Princess of Twilight", scan("Zelda (Super Smash Bros.)")],
    ["Demon King", scan("Ganondorf (Super Smash Bros.)")],
  ]),
];

// Story, Depths and Fabric entries shown here again keep their original keys.
const also = (group: string, items: Entry[], ids: string[]) =>
  ids.map((id) => ({
    source: "In-Game",
    ...items.find((i) => i.id === id)!,
    group,
    filter: group,
  }));
const both = "In-Game + Amiibo";
const solemn = "Offer four Sage’s Wills at a Goddess Statue";

export const keyItems = [
  ...also("Purah Pad & Abilities", story, ["paraglider"]),
  { ...also("Purah Pad & Abilities", depths, ["camera"])[0], name: "Camera" },
  ...catalog("Purah Pad & Abilities", "In-Game", [
    [
      "Hyrule Compendium",
      "Unlocked with the Camera in “Camera Work in the Depths”",
      "key:compendium",
    ],
  ]),
  ...also("Purah Pad & Abilities", depths, ["autobuild"]),
  ...catalog("Purah Pad & Abilities", "In-Game", [
    [
      "Sensor +",
      "Robbie · “Presenting: Sensor +!” after five monster entries",
      "key:sensor",
    ],
    [
      "Hero’s Path Mode",
      "Robbie · “Presenting: Hero’s Path Mode!” with data from 15 shrines",
      "key:heros-path",
    ],
    [
      "Travel Medallion I",
      "Robbie · “Presenting: The Travel Medallion!”",
      "key:medallion-1",
    ],
    [
      "Travel Medallion II",
      "Robbie · after you map 10 surface regions",
      "key:medallion-2",
    ],
    [
      "Travel Medallion III",
      "Robbie · after you map all 15 surface regions",
      "key:medallion-3",
    ],
    [
      "Earthwake Manual",
      "“Yiga Clan Training” at the Yiga Clan Hideout",
      "key:earthwake",
    ],
  ]),
  // The fifth sage stays unnamed, like the story chapters above.
  ...catalog("Sages’ Vows", "In-Game", [
    ["Vow of Tulin, Sage of Wind", "Wind Temple", "vow:tulin"],
    ["Vow of Yunobo, Sage of Fire", "Fire Temple", "vow:yunobo"],
    ["Vow of Sidon, Sage of Water", "Water Temple", "vow:sidon"],
    ["Vow of Riju, Sage of Lightning", "Lightning Temple", "vow:riju"],
    ["Vow of the Fifth Sage", "Later in the journey", "vow:fifth"],
    ["Solemn Vow of Tulin", solemn, "solemn:tulin"],
    ["Solemn Vow of Yunobo", solemn, "solemn:yunobo"],
    ["Solemn Vow of Sidon", solemn, "solemn:sidon"],
    ["Solemn Vow of Riju", solemn, "solemn:riju"],
    ["Solemn Vow of the Fifth Sage", solemn, "solemn:fifth"],
  ]),
  ...also("Legendary & Champion Arms", story, ["master-sword"]),
  ...catalog("Legendary & Champion Arms", "In-Game", [
    [
      "Hylian Shield",
      "Treasure chest at the Hyrule Castle docks",
      "arm:hylian-shield",
    ],
    ["Lightscale Trident", "Dento · “Glory of the Zora”", "arm:trident"],
    ["Boulder Breaker", "Goron City · “Soul of the Gorons”", "arm:breaker"],
    ["Scimitar of the Seven", "Isha · “Pride of the Gerudo”", "arm:scimitar"],
    ["Daybreaker", "Isha · “Pride of the Gerudo”", "arm:daybreaker"],
    ["Great Eagle Bow", "Teba · “Legacy of the Rito”", "arm:eagle-bow"],
  ]),
  ...catalog("Legacy & Amiibo Arms", both, [
    [
      "Biggoron’s Sword",
      "Akkala House of Bones · Bargainer Statues · " +
        scan("Link (Ocarina of Time)", "Young Link (Super Smash Bros.)"),
      "arm:biggoron",
    ],
    [
      "Sword of the Hero",
      "Dalite Grove in the Depths · Bargainer Statues · " +
        scan("Link (The Legend of Zelda)"),
      "arm:hero-sword",
    ],
    [
      "White Sword of the Sky",
      "“The Mother Goddess Statue” · " + scan("Link (Skyward Sword)"),
      "arm:white-sword",
    ],
    [
      "Fierce Deity Sword",
      "“Misko’s Treasure: The Fierce Deity” · Bargainer Statues · " +
        scan("Link (Majora’s Mask)"),
      "arm:fierce-deity-sword",
    ],
    [
      "Dusk Claymore",
      "“Investigate the Thyphlo Ruins” · Bargainer Statues · " +
        scan("Ganondorf (Super Smash Bros.)"),
      "arm:dusk-claymore",
    ],
    [
      "Dusk Bow",
      "Hyrule Castle’s tallest spire (respawns each Blood Moon) · " +
        scan("Zelda (Super Smash Bros.)"),
      "arm:dusk-bow",
    ],
    [
      "Sea-Breeze Boomerang",
      "Hebra Canyon Mine · Bargainer Statues · " +
        scan("Toon Link (The Wind Waker)", "Toon Link (Super Smash Bros.)"),
      "arm:boomerang",
    ],
    [
      "Sea-Breeze Shield",
      "Tabahl Grove · Bargainer Statues · " + scan("Zelda (The Wind Waker)"),
      "arm:sea-breeze-shield",
    ],
  ]),
  ...catalog(
    "Horse Gear",
    "In-Game",
    [
      ["Towing Harness", "Pony Points · 3"],
      ["Stable Bridle", "Stable gear for a newly registered horse"],
      ["Stable Saddle", "Stable gear for a newly registered horse"],
      ["Traveler’s Bridle", "Pony Points · 13"],
      ["Traveler’s Saddle", "Pony Points · 13"],
      ["Knight’s Bridle", "Pony Points · 23"],
      ["Knight’s Saddle", "Pony Points · 23"],
      ["Extravagant Bridle", "Pony Points · 26"],
      ["Extravagant Saddle", "Pony Points · 26"],
      ["Royal Bridle", "Penn · “Zelda’s Golden Horse”"],
      ["Royal Saddle", "Penn · “Zelda’s Golden Horse”"],
      ["Monster Bridle", "Kilton · “A Monstrous Collection III”"],
      ["Monster Saddle", "Kilton · “A Monstrous Collection IV”"],
    ].map(([name, detail]) => [name, detail, "horse:" + slug(name)]),
  ),
  ...catalog("Special Horses", "In-Game", [
    ["Spot", "Lester · “Spotting Spot” near Lookout Landing", "horse:spot"],
    ["Golden Horse", "Penn · “Zelda’s Golden Horse”", "horse:golden"],
    ["Giant White Stallion", "Ibara Butte, Faron Grasslands", "horse:stallion"],
    ["Giant Horse", "Hateno Beach", "horse:giant"],
  ]),
  ...catalog("Special Horses", "Amiibo-Exclusive", [
    [
      "Epona",
      "First scan of the " +
        scan("Link (Super Smash Bros.)", "Link (Twilight Princess)"),
      "horse:epona",
    ],
  ]),
  ...catalog("Completion Keepsakes", "In-Game", [
    ["Hestu’s Gift", "Hestu · all 1,000 Korok Seeds", "keep:hestu"],
    [
      "All’s Well",
      "Fera · all 58 wells in “Where Are the Wells?”",
      "keep:wells",
    ],
  ]),
  ...also("Completion Keepsakes", fabrics, [
    "fabric:koltins",
    "fabric:robbies",
    "fabric:addisons",
  ]),
];

// The road is an ordered view of the catalog. Only the seven road:* stops
// add progress keys. A readout has no ID and can never be a save target.
const stops = new Map(
  [...keyItems, ...story, ...towers, ...depths, ...tears].map((item) => [
    item.id,
    item,
  ]),
);
function step(id: string, hint?: string, title?: string): Entry {
  const item = stops.get(id);
  if (!item) throw new Error("Missing journey step " + id);
  return { ...item, name: title ?? item.name, detail: hint ?? item.detail };
}
function road(id: string, name: string, detail: string): Entry {
  return {
    id: "road:" + id,
    name,
    detail,
    group: "Progression Journey",
    filter: "Essentials",
  };
}
type Readout =
  | "towers"
  | "prep"
  | "shrines"
  | "lightroots"
  | "wills"
  | "medals"
  | "armor"
  | "fabrics";
function phase(title: string, subtitle: string, rows: (Entry | Readout)[]) {
  return {
    title,
    subtitle,
    rows,
    steps: rows.filter((row) => typeof row !== "string"),
  };
}

export const phases = [
  phase(
    "Awakening & Lookout Landing",
    "Leave the sky island and open Hyrule.",
    [
      step(
        "great-sky-island",
        "Finish the four shrines and return to the Temple of Time to reach the surface.",
      ),
      step("tower:landing", "Reveal your first surface and sky maps."),
      step(
        "paraglider",
        "Meet Purah at Lookout Landing to glide safely from towers.",
      ),
      road(
        "hestu",
        "First Hestu Bag Upgrade",
        "Meet Hestu near Lindor’s Brow or Lookout Landing for early weapon, bow, and shield slots.",
      ),
    ],
  ),
  phase(
    "Early Essentials",
    "Pick up time-saving tools and open the way to stronger armor.",
    [
      step(
        "camera",
        "Join Robbie and Josha’s first Depths expedition to unlock the Camera and Hyrule Compendium.",
      ),
      step(
        "key:compendium",
        "Unlocks alongside the Camera in “Camera Work in the Depths”.",
      ),
      step(
        "autobuild",
        "Visit the Great Abandoned Central Mine to rebuild favorite designs in seconds.",
      ),
      step(
        "kohga:central",
        "Finish the encounter at the Great Abandoned Central Mine to start the Depths trail.",
      ),
      road(
        "gazette",
        "Lucky Clover Gazette",
        "Start “Potential Princess Sightings!” near Rito Village to unlock stable quests and Great Fairies.",
      ),
      road(
        "fairy-tera",
        "Great Fairy Tera",
        "Woodland Stable · complete “Serenade to a Great Fairy” first to unlock 1★ upgrades and the other three fairy quests.",
      ),
      road(
        "fairy-mija",
        "Great Fairy Mija",
        "Snowfield Stable · visit Mija, Cotera and Kaysa in any order to unlock 2★, 3★ and 4★ upgrades.",
      ),
      road(
        "fairy-cotera",
        "Great Fairy Cotera",
        "Dueling Peaks Stable · after Tera, each fairy you help adds one armor tier.",
      ),
      road(
        "fairy-kaysa",
        "Great Fairy Kaysa",
        "Outskirt Stable · visit any time after Tera. Helping all four fairies unlocks 4★ upgrades.",
      ),
      step(
        "key:sensor",
        "Show Robbie five monster entries at Hateno Tech Lab to track photographed targets.",
      ),
      step(
        "key:heros-path",
        "Bring Robbie data from 15 shrines to retrace your route.",
      ),
      step(
        "key:medallion-1",
        "Retrieve the prototype from Akkala Ancient Tech Lab for Robbie to set a travel point.",
      ),
      step(
        "key:medallion-2",
        "Map 10 Skyview Towers for a second travel point.",
      ),
      step(
        "key:medallion-3",
        "Map all 15 Skyview Towers for a third travel point.",
      ),
      "towers",
    ],
  ),
  phase(
    "Regional Phenomena (Recommended Order)",
    "Start with mobility and work up to the hardest temple.",
    [
      step(
        "rito",
        "Wind Temple · Tulin’s horizontal gust extends every glide.",
      ),
      step(
        "goron",
        "Fire Temple · Yunobo’s charge breaks rock walls and ore in the Depths.",
      ),
      step(
        "zora",
        "Water Temple · Sidon’s water shield protects against hits and heat.",
      ),
      step(
        "gerudo",
        "Lightning Temple · save the toughest temple and boss for last.",
      ),
    ],
  ),
  phase(
    "Dragon’s Tears in Order",
    "Follow the Forgotten Temple wall to see the memories in sequence.",
    [
      step(
        "tear:1",
        "Meet Impa near New Serenne Stable and inspect the first geoglyph on North Hyrule Plain.",
      ),
      road(
        "impa-temple",
        "Forgotten Temple Map Room",
        "Visit with Impa after Geoglyph 1 to see the wall order for Geoglyphs 2–11.",
      ),
      ...tears.slice(1),
    ],
  ),
  phase(
    "Mid-Game Turning Point",
    "Return to the main trail after all four Regional Phenomena.",
    [
      step("castle"),
      step("fifth-sage"),
      step(
        "spirit",
        "Follow the clues from the Ring Ruins to complete this chapter.",
      ),
      step("master-sword", "Recover the blade before the final stretch."),
      step(
        "kohga:gerudo",
        "Resume the Depths trail at the Abandoned Gerudo Mine.",
      ),
      step(
        "kohga:lanayru",
        "Follow the next lead to the Abandoned Lanayru Mine.",
      ),
      step("kohga:hebra", "Finish the trail at the Abandoned Hebra Mine."),
    ],
  ),
  phase(
    "Endgame Prep & Final Journey",
    "Gather the Champion Arms and check your gear before the finale.",
    [
      step(
        "arm:hylian-shield",
        "Search the Hyrule Castle docks for a durable shield.",
      ),
      step("arm:eagle-bow"),
      step("arm:breaker"),
      step("arm:trident"),
      step("arm:scimitar"),
      step("arm:daybreaker"),
      "prep",
      step("finale", undefined, "The Final Journey"),
    ],
  ),
  phase(
    "Post-Game Completion",
    "Optional collections and keepsakes for a 100% playthrough.",
    [
      "shrines",
      "lightroots",
      "wills",
      "medals",
      "armor",
      "fabrics",
      step("keep:hestu"),
      step("keep:wells"),
      step("fabric:koltins"),
      step("fabric:robbies"),
      step("fabric:addisons"),
    ],
  ),
].map((phase, index) => ({
  ...phase,
  number: String(index + 1).padStart(2, "0"),
}));

export const journeySteps = phases.flatMap((phase) => phase.steps);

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
      key: "progression",
      name: "Progression Journey",
      chip: "Progression",
      items: journeySteps,
    },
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
      name: "Armory",
      chip: "Armory",
      items: armor.flatMap((g) => g.pieces),
      pills: [
        "All",
        "In-Game",
        "Amiibo",
        "Upgradeable",
        "Non-upgradeable",
        "Maxed ★★★★",
        "Owned",
        "Missing",
      ],
    },
    {
      key: "fabrics",
      name: "Paraglider Fabrics",
      chip: "Fabrics",
      items: fabrics,
      pills: ["All", "In-Game", "Amiibo-Exclusive", "Owned", "Missing"],
    },
    {
      key: "items",
      name: "Key Items & Special Gear",
      chip: "Gear",
      items: keyItems,
      pills: ["All", "In-Game", "Amiibo", "Amiibo-Exclusive"],
    },
    { key: "journal", name: "Private Notes & Next Steps", items: [] },
  ],
};
