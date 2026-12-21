export const SECTIONS = [
  {
    "id": "s1",
    "short": "1. Story & Gear",
    "title": "1. Required Story Items & Core Gear",
    "note": "",
    "items": [
      {
        "id": "s1_kokiri_sword",
        "title": "Kokiri Sword",
        "desc": "Hidden crawlspace area in Kokiri Forest.",
        "tags": []
      },
      {
        "id": "s1_deku_shield",
        "title": "Deku Shield",
        "rupee": "40 Rupees",
        "desc": "Buy at Kokiri Shop.",
        "tags": []
      },
      {
        "id": "s1_hylian_shield",
        "title": "Hylian Shield",
        "desc": "Buy or acquire before climbing Death Mountain so fiery rocks don't burn away your wooden Deku Shield.",
        "tags": [
          "PRIORITY"
        ]
      },
      {
        "id": "s1_fairy_ocarina",
        "title": "Fairy Ocarina",
        "desc": "From Saria when exiting Kokiri Forest to Hyrule Field. Upgraded to the Ocarina of Time at the Castle Town gate cutscene once you have all 3 Spiritual Stones.",
        "tags": []
      },
      {
        "id": "s1_weird_egg",
        "title": "Weird Egg → Zelda's Letter",
        "desc": "Get egg from Malon outside Hyrule Castle, hatch it to wake Talon, sneak into courtyard to meet Zelda, then show Zelda's Letter to the Kakariko gate guard (unlocks Happy Mask Shop).",
        "tags": []
      },
      {
        "id": "s1_goron_bracelet",
        "title": "Goron's Bracelet",
        "desc": "Goron City: play Zelda's Lullaby at Darunia's door, then Saria's Song.",
        "tags": []
      },
      {
        "id": "s1_silver_scale",
        "title": "Silver Scale",
        "desc": "Zora's Domain diving minigame: collect 5 pearls/silver gems before time runs out.",
        "tags": []
      },
      {
        "id": "s1_emerald",
        "title": "Kokiri's Emerald",
        "desc": "Clear the Great Deku Tree (unlocks Fairy Slingshot).",
        "tags": [
          "STONE",
          "PRIORITY"
        ],
        "stone": "emerald"
      },
      {
        "id": "s1_ruby",
        "title": "Goron's Ruby",
        "desc": "Clear Dodongo's Cavern (unlocks Bomb Bag).",
        "tags": [
          "STONE",
          "PRIORITY"
        ],
        "stone": "ruby"
      },
      {
        "id": "s1_sapphire",
        "title": "Zora's Sapphire",
        "desc": "Clear Lord Jabu-Jabu's Belly (unlocks Boomerang).",
        "tags": [
          "STONE",
          "PRIORITY"
        ],
        "stone": "sapphire"
      }
    ]
  },
  {
    "id": "s2",
    "short": "2. Songs",
    "title": "2. Child Link Songs",
    "note": "Check inputs anytime in your songbook with ZL on Switch 2. Standard layout uses L, R, Y, X, A.",
    "widget": "scarecrow",
    "items": [
      {
        "id": "s2_zelda_lullaby",
        "title": "Zelda's Lullaby",
        "keys": "Y → X → A → Y → X → A",
        "desc": "From Impa after meeting Princess Zelda.",
        "tags": []
      },
      {
        "id": "s2_epona_song",
        "title": "Epona's Song",
        "desc": "From Malon at Lon Lon Ranch (needed right after pulling the Master Sword to win Epona).",
        "tags": [
          "PRIORITY"
        ]
      },
      {
        "id": "s2_saria_song",
        "title": "Saria's Song",
        "desc": "From Saria in the Lost Woods (required for Goron's Bracelet).",
        "tags": []
      },
      {
        "id": "s2_sun_song",
        "title": "Sun's Song",
        "keys": "A → R → X → A → R → X",
        "desc": "Play Zelda's Lullaby at the Triforce emblem in Kakariko Graveyard's Royal Family's Tomb. Crucial for freezing ReDeads outside the Temple of Time; the remake gives a longer stun that doesn't break on the first hit, with a local AoE radius.",
        "tags": [
          "PRIORITY",
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s2_scarecrow_song",
        "title": "Scarecrow's Song",
        "desc": "Talk to Bonooru (lower scarecrow near Lakeside Laboratory in Lake Hylia) and play a custom 8-note melody using at least two different buttons (avoid repeating Y → X → A). Record it in the interactive widget right below!",
        "tags": []
      }
    ]
  },
  {
    "id": "s3",
    "short": "3. Bottles",
    "title": "3. All 4 Child Link Empty Bottles",
    "badge": "5 Empty Bottles Total in Remake (4 Child + 1 Adult)",
    "footerCallout": {
      "title": "Saved for Adult Link — Bottle #5 (Big Poe Collector)",
      "body": "Turn in 5 Big Poes (500 pts) at the former Castle Town Guardhouse (requires Epona + Fairy Bow). All 10 (1,000 pts) awards a 200-Rupee Gold Rupee.",
      "tag": "REMAKE CHANGED"
    },
    "items": [
      {
        "id": "s3_bottle_1",
        "title": "Bottle #1 — Potion Shop Bug",
        "desc": "Hyrule Castle Town Market, eastern row of shops (old man outside, bottle/potion sign above). Borrow the shopkeeper's Empty Bottle, catch the escaped bug among the pots (R to select, ZR to scoop), and talk again to keep the Bottle + free Red Potion.",
        "tags": [
          "REMAKE NEW",
          "PRIORITY"
        ]
      },
      {
        "id": "s3_bottle_2",
        "title": "Bottle #2 — Talon's Super Cuccos",
        "rupee": "10 Rupees",
        "desc": "After waking Talon outside Hyrule Castle, find him inside his house at Lon Lon Ranch. Pay 10 Rupees and pick out the 3 Super Cuccos within 30 seconds for Lon Lon Milk + Bottle.",
        "tags": []
      },
      {
        "id": "s3_bottle_3",
        "title": "Bottle #3 — Seven Missing Cuccos",
        "desc": "Talk to the Cucco Lady (Anju) near the fenced pen in the southwest corner of Kakariko Village and toss all 7 escaped Cuccos back inside.",
        "tags": []
      },
      {
        "id": "s3_bottle_4",
        "title": "Bottle #4 — Ruto's Letter",
        "desc": "With Silver Scale, swim through the underwater tunnel in Zora's Domain to Lake Hylia, dive between ruined stone pillars for the glowing bottle, read it (ZR), and show King Zora (ZR) to open Zora's Fountain—you keep the Empty Bottle.",
        "tags": []
      }
    ]
  },
  {
    "id": "s4",
    "short": "4. Great Fairies",
    "title": "4. All 3 Child Great Fairy Fountains",
    "note": "Step directly onto the Triforce emblem and play Y → X → A → Y → X → A (Zelda's Lullaby). Scaling fees by visit order: 25 → 50 → 100 (175R total for Child's 3 fountains). First visit must be Death Mountain Trail or Hyrule Castle.",
    "widget": "fairyScale",
    "items": [
      {
        "id": "s4_fairy_dmt",
        "title": "Death Mountain Trail Summit — Magic Meter + Din's Fire",
        "isFairy": true,
        "desc": "Equip Hylian Shield, climb past Goron City, and bomb the large cracked rock wall left of Kaepora Gaebora (stop before the Death Mountain Crater tunnel!).",
        "tags": [
          "PRIORITY",
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s4_fairy_hc",
        "title": "Hyrule Castle — Gift of Improved Spin",
        "isFairy": true,
        "desc": "Climb vines past the gate, hug the right wall, and bomb the cracked wall/boulder. Permanently buffs charged Spin Attacks with a wider magic wave and no magic cost.",
        "tags": [
          "PRIORITY",
          "CHILD ONLY",
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s4_fairy_zf",
        "title": "Zora's Fountain — Farore's Wind",
        "isFairy": true,
        "desc": "Bomb the cracked gray boulder on the east side of Zora's Fountain.",
        "tags": []
      }
    ]
  },
  {
    "id": "s5",
    "short": "5. Wallets & Bags",
    "title": "5. Wallets, Ammo Bags & Upgrades",
    "items": [
      {
        "id": "s5_wallet_adult",
        "title": "Adult's Wallet (500 Rupees)",
        "desc": "Cash in 10 Gold Skulltulas at Kakariko's House of Skulltula. Grab before selling the Bunny Hood (200R) so you don't hit the 200-Rupee cap.",
        "tags": [
          "PRIORITY"
        ]
      },
      {
        "id": "s5_echo_gem",
        "title": "Echo Gem",
        "desc": "20 Gold Skulltulas (replaces Stone of Agony). Optional now.",
        "tags": [
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s5_wallet_giant",
        "title": "Giant's Wallet (1,000 Rupees)",
        "desc": "30 Gold Skulltulas. Optional now.",
        "tags": []
      },
      {
        "id": "s5_bomb_bigger",
        "title": "Bigger Bomb Bag",
        "desc": "Stop the rolling Goron in Goron City with a Bomb.",
        "tags": []
      },
      {
        "id": "s5_bomb_biggest",
        "title": "Biggest Bomb Bag (40 max total)",
        "desc": "Win at Castle Town Bombchu Bowling (also awards Bombchus and a Piece of Heart).",
        "tags": []
      },
      {
        "id": "s5_seed_1",
        "title": "Deku Seed Bag Upgrade #1",
        "desc": "Castle Town Shooting Gallery (10R entry; pays 20–30R per win).",
        "tags": []
      },
      {
        "id": "s5_seed_2",
        "title": "Deku Seed Bag Upgrade #2 (50 max total)",
        "desc": "Lost Woods target-branch minigame with the Fairy Slingshot.",
        "tags": []
      },
      {
        "id": "s5_stick_up",
        "title": "Deku Stick Upgrade (~30 max)",
        "desc": "Visit hidden Forest Stage grotto in Lost Woods wearing the Skull Mask.",
        "tags": []
      },
      {
        "id": "s5_nut_up",
        "title": "Deku Nut Upgrade (~40 max)",
        "desc": "Revisit hidden Forest Stage grotto wearing the Mask of Truth.",
        "tags": []
      }
    ]
  },
  {
    "id": "s6",
    "short": "6. Mask Shop",
    "title": "6. Happy Mask Shop Chain",
    "warning": "Eastern side of Castle Town Market (unlocked after showing Zelda's Letter to the Kakariko gate guard). The Happy Mask Shopkeeper kicks you out if you return short on Rupees owed—carry extra cash! Classic repayment amounts are approximate (~).",
    "items": [
      {
        "id": "s6_keaton",
        "title": "Keaton Mask",
        "desc": "Sell to Kakariko Village gate guard (foot of Death Mountain Trail; classically ~15R received / ~10R owed).",
        "tags": []
      },
      {
        "id": "s6_skull",
        "title": "Skull Mask",
        "desc": "Sell to Skull Kid in Lost Woods (turn left at entrance; classically ~10R received vs ~20R owed—bring spare cash). Wear at Forest Stage for Deku Stick upgrade first (or re-borrow later).",
        "tags": []
      },
      {
        "id": "s6_spooky",
        "title": "Spooky Mask",
        "desc": "Sell to the boy wandering Kakariko Graveyard during the day (classically ~30R received / ~30R owed).",
        "tags": []
      },
      {
        "id": "s6_bunny",
        "title": "Bunny Hood",
        "rupee": "200R Payout",
        "desc": "Sell to the Running Man in Hyrule Field (rests near Lon Lon Ranch around dusk/night). Pays 200 Rupees—have the Adult's Wallet first!",
        "tags": [
          "PRIORITY"
        ]
      },
      {
        "id": "s6_truth",
        "title": "Mask of Truth (+ optional Goron, Zora & Gerudo Masks)",
        "desc": "Unlocked free to borrow after paying off the Bunny Hood. Read Gossip Stones and revisit Forest Stage for the Deku Nut upgrade.",
        "tags": []
      }
    ]
  },
  {
    "id": "s7",
    "short": "7. Magic Beans",
    "title": "7. Magic Beans & Soft Soil Spots",
    "note": "Buy from the Bean Seller near Zora's River entrance (classically scaling prices, ~550R total for all 10). Toggle Bean (planted) and Bugs (bottled bugs dropped for Skulltula) individually.",
    "footerCallout": {
      "title": "Save 2 spots for later warp-pad trips",
      "body": "Death Mountain Crater (Bolero of Fire) & Desert Colossus (Requiem of Spirit)."
    },
    "items": [
      {
        "id": "s7_bean_zr",
        "title": "Zora's River",
        "dualBean": true,
        "desc": "Directly beside the Bean Seller.",
        "tags": []
      },
      {
        "id": "s7_bean_kf",
        "title": "Kokiri Forest",
        "dualBean": true,
        "desc": "Next to the Kokiri Shop.",
        "tags": []
      },
      {
        "id": "s7_bean_lw1",
        "title": "Lost Woods #1",
        "dualBean": true,
        "desc": "Near the Kokiri shortcut bridge area.",
        "tags": []
      },
      {
        "id": "s7_bean_lw2",
        "title": "Lost Woods #2",
        "dualBean": true,
        "desc": "Near the Forest Stage side.",
        "tags": []
      },
      {
        "id": "s7_bean_gy",
        "title": "Kakariko Graveyard",
        "dualBean": true,
        "desc": "Back-left wall (platform leads to Adult Heart Piece ledge).",
        "tags": []
      },
      {
        "id": "s7_bean_dmt",
        "title": "Death Mountain Trail",
        "dualBean": true,
        "desc": "Directly outside Dodongo's Cavern entrance.",
        "tags": []
      },
      {
        "id": "s7_bean_lh",
        "title": "Lake Hylia",
        "dualBean": true,
        "desc": "Beside the Lakeside Laboratory.",
        "tags": []
      },
      {
        "id": "s7_bean_gv",
        "title": "Gerudo Valley",
        "dualBean": true,
        "desc": "Lower ledge by the river (glide down with a Cucco or drop carefully).",
        "tags": []
      }
    ]
  },
  {
    "id": "s8",
    "short": "8. Skulltulas",
    "title": "8. Early Gold Skulltula Sweep",
    "note": "Use Sun's Song to flip to night for outdoor Skulltulas. Counts below are approximate guidelines (~). Goal: 10+ minimum, 20–30 ideal.",
    "items": [
      {
        "id": "s8_soil",
        "title": "Soft Soil Spots (~8)",
        "desc": "Use Bottled Bugs at the Magic Bean spots in Section 7.",
        "tags": []
      },
      {
        "id": "s8_kakariko",
        "title": "Kakariko Village — Night (~5+)",
        "desc": "Central tree (roll into it), house under construction, walls near Skulltula House / Impa's & guardhouse, lookout tower ladder.",
        "tags": []
      },
      {
        "id": "s8_graveyard",
        "title": "Kakariko Graveyard — Night",
        "desc": "Along the back-right wall.",
        "tags": []
      },
      {
        "id": "s8_castle",
        "title": "Castle Town & Hyrule Castle",
        "desc": "Smash crates inside the Guardhouse near entrance; roll into tree near Hyrule Castle gate (plus check Lon Lon Ranch at night).",
        "tags": []
      },
      {
        "id": "s8_kokiri",
        "title": "Kokiri Forest — Night",
        "desc": "Behind Know-It-All Brothers' House and beside House of Twins.",
        "tags": []
      },
      {
        "id": "s8_zora",
        "title": "Zora's River & Zora's Fountain",
        "desc": "Tree near Zora's River entrance, upper ladder/wall, logs/trees around Zora's Fountain.",
        "tags": []
      },
      {
        "id": "s8_deku",
        "title": "Great Deku Tree Sweep (~4)",
        "desc": "Revisit if any missed.",
        "tags": []
      },
      {
        "id": "s8_dodongo",
        "title": "Dodongo's Cavern Sweep (~2–3 Child)",
        "desc": "Grab Child-reachable tokens.",
        "tags": []
      },
      {
        "id": "s8_jabu",
        "title": "Lord Jabu-Jabu's Belly Sweep (~4)",
        "desc": "Much easier once you have the Boomerang.",
        "tags": []
      }
    ]
  },
  {
    "id": "s9",
    "short": "9. Hearts & Extras",
    "title": "9. Heart Pieces, Detours & Remake Collectibles",
    "items": [
      {
        "id": "s9_richards_dog",
        "title": "Castle Town — Richard's Dog",
        "desc": "Return missing dog to the woman in the Back Alley at night (drawbridge stays open permanently at night in the remake).",
        "tags": [
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s9_bombchu_hp",
        "title": "Castle Town — Bombchu Bowling Heart Piece",
        "desc": "Win the Piece of Heart prize (alongside Biggest Bomb Bag).",
        "tags": []
      },
      {
        "id": "s9_dmc_skull",
        "title": "DMC Detour — Gold Skulltula (Crates)",
        "groupCallout": "Death Mountain Crater Detour (Optional early run — Child-only Scrub!): Equip Hylian Shield (never Deku Shield), enter past Kaepora Gaebora, bring 100+ Rupees + bottled fairy. Heat drains ~¼ heart/sec after ~4 sec.",
        "desc": "Dash straight ahead to two wooden crates beside a pot on the left (farther inside than N64); roll into the shaking/farther crate.",
        "tags": [
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s9_dmc_hp_wall",
        "title": "DMC Detour — Heart Piece (Wall Alcove)",
        "desc": "Drop down climbable wall below entrance (also refills health; optional to leave for Adult Link with Goron Tunic).",
        "tags": []
      },
      {
        "id": "s9_dmc_hp_scrub",
        "title": "DMC Detour — Business Scrub Heart Piece",
        "rupee": "100 Rupees",
        "desc": "Drop to wooden ledges on left past crates, stun Business Scrub with Slingshot/Deku Nut, buy for 100R (relocated from Ice Cavern red ice!).",
        "tags": [
          "CHILD ONLY",
          "REMAKE CHANGED"
        ]
      },
      {
        "id": "s9_fairy_thoughts",
        "title": "Fairy Thoughts Sweep (Ongoing Child Areas)",
        "fairyThoughtsCounter": true,
        "desc": "Check glowing Fairy Thoughts tucked into alcoves across Kokiri Forest, Hyrule Field, Kakariko, Castle Town, Lake Hylia, Death Mountain Trail, Zora areas, and the 3 Child dungeons (~23+ total across Hyrule & 6 dungeons; trigger Ocarina full heals and tie into relocated Heart Pieces).",
        "tags": [
          "REMAKE NEW"
        ]
      }
    ]
  },
  {
    "id": "s10",
    "short": "10. Final Prep",
    "title": "10. Final Checks Before Pulling the Master Sword",
    "items": [
      {
        "id": "s10_rupee_check",
        "title": "Rupee Top-Up Check",
        "desc": "If short on Fairy/Bean/Scrub cash, check the Quick Rupee Guide modal (bugs 20R, fish 30R, Shooting Gallery, Hyrule Castle Expert 30R, Stalchildren, optional amiibo).",
        "tags": []
      },
      {
        "id": "s10_fill_bottles",
        "title": "Fill All 4 Empty Bottles",
        "desc": "Pack at least 2–3 Fairies (free at small healing pools) plus Red Potion or Lon Lon Milk for the Forest Temple.",
        "tags": [
          "PRIORITY"
        ]
      },
      {
        "id": "s10_consumables",
        "title": "Top Off Consumables",
        "desc": "Deku Sticks, Deku Nuts, Bombs, and Deku Seeds.",
        "tags": []
      },
      {
        "id": "s10_scarecrow_check",
        "title": "Confirm Scarecrow's Song Is Saved",
        "desc": "Double-check your 8-note sequence in Section 2 (and in the Backup Save Code) so you can repeat it to Bonooru as Adult Link.",
        "jumpScarecrow": true,
        "tags": []
      },
      {
        "id": "s10_tot_song",
        "title": "Enter Temple of Time & Play Song of Time",
        "desc": "Seamless zone off Castle Town. Check ZL songbook for exact Switch 2 inputs.",
        "tags": [
          "PRIORITY"
        ]
      },
      {
        "id": "s10_pull_sword",
        "title": "Pull the Master Sword",
        "desc": "Jumps forward 7 years into Adult Link (free time travel unlocks after beating the Forest Temple).",
        "tags": [
          "PRIORITY"
        ]
      }
    ]
  }
];

export const ALL_FAIRY_FEES = [
  {
    "visit": "1st",
    "fee": 25,
    "typical": "Death Mountain Trail Summit (Magic Meter + Din's Fire)"
  },
  {
    "visit": "2nd",
    "fee": 50,
    "typical": "Hyrule Castle (Gift of Improved Spin — Child Only)"
  },
  {
    "visit": "3rd",
    "fee": 100,
    "typical": "Zora's Fountain (Farore's Wind)"
  },
  {
    "visit": "4th",
    "fee": 200,
    "typical": "Death Mountain Crater (Doubled Magic — Adult)"
  },
  {
    "visit": "5th",
    "fee": 300,
    "typical": "Desert Colossus (Nayru's Love)"
  },
  {
    "visit": "6th",
    "fee": 500,
    "typical": "Outside Ganondorf's Castle (Double Defense — Adult)"
  }
];

export const rupees = [
  "Quick Child Link Rupee Guide",
  "Bottled Bugs · 20R each · Cut grass or lift rocks in Kakariko/Hyrule Field; sell to the buyer beside Castle Town's Bombchu Bowling Alley.",
  "Bottled Fish · 30R each · Scoop in Zora's Domain shallow pool; sell to the same Castle Town buyer.",
  "Shooting Gallery · 20–30R win · Castle Town (10R entry). Repeatable; also awards a Deku Seed Bag upgrade.",
  "Hyrule Castle Expert Target Game · 30R / win · Repeatable early-game Rupee source for Child Link.",
  "Bunny Hood Sale · 200R (once) · Sell to the Running Man in Hyrule Field. Get the Adult's Wallet (500R) at 10 Skulltulas first!",
  "Stalchildren (Night) · 20R clusters · Hyrule Field at night; larger Stalchildren drop Red Rupee (20R) clusters.",
  "Optional amiibo Note: After reaching Hyrule Field, enable amiibo via + → System → Options → amiibo. Any Zelda-series figure grants a random daily supply drop—Rupees are not guaranteed, so treat it as a bonus top-up rather than a farm."
];
