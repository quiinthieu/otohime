export const PHASES = [
  {
    "id": "p0",
    "short": "Phase 0",
    "label": "White Orchard",
    "icon": "🌿",
    "level": "Lvl 7+",
    "title": "Phase 0: White Orchard Return Cleanup",
    "banner": "To return anytime: walk to any green signpost in Velen → open your map → zoom out to the World Map → select White Orchard. Everything in this phase is easy at Level 7!",
    "groups": [
      {
        "id": "p0a",
        "title": "0A. Check What Permanently Closed After Imperial Audience",
        "callout": {
          "tone": "rose",
          "html": "<strong>❌ Closed permanently if never started before Vizima:</strong> <em>On Death’s Bed</em>, <em>Twisted Firestarter</em>, <em>Missing in Action</em>, <em>Precious Cargo</em>, and <em>A Frying Pan, Spick and Span</em> (plus <strong>Yennefer’s Crystal Bird Skull</strong> near the opening campfire disappears after <em>The Beast of White Orchard</em>). Check your <strong>Secondary Quests</strong> log—if any of those 5 are still active, finish them right now! Also test the riverside hut door with <strong>Aard</strong> just in case."
        },
        "items": [
          {
            "id": "q-p0-01",
            "title": "Lilac and Gooseberries → The Beast of White Orchard → The Incident at White Orchard → Imperial Audience",
            "type": "main",
            "level": "Prologue",
            "defaultDone": true,
            "note": "Main prologue chain already completed before arriving in Velen."
          }
        ]
      },
      {
        "id": "p0b",
        "title": "0B. All 6 Places of Power (+6 Free Ability Points!)",
        "callout": {
          "tone": "sky",
          "html": "<strong>🔮 Achievement Tip:</strong> Draw from all 5 different Sign stones within 30 minutes to unlock <em>Power Overwhelming</em>!"
        },
        "items": [
          {
            "id": "q-p0-pop1",
            "title": "Quen #1 — South of Broken Bridge signpost",
            "type": "pop",
            "location": "White Orchard (SE)",
            "note": "On top of the hill overlooking the battlefield/ravine."
          },
          {
            "id": "q-p0-pop2",
            "title": "Yrden — East of Abandoned Village signpost",
            "type": "pop",
            "level": "Lvl 6 Bear",
            "location": "White Orchard (South)",
            "note": "In the woods just off the road, guarded by a Level 6 Bear (coat <strong>Beast Oil</strong>)."
          },
          {
            "id": "q-p0-pop3",
            "title": "Quen #2 — Near Cackler Bridge signpost (NE)",
            "type": "pop",
            "location": "White Orchard (NE)",
            "note": "On a hilltop just east/northeast of the bridge next to a Ghoul nest (coat <strong>Necrophage Oil</strong>)."
          },
          {
            "id": "q-p0-pop4",
            "title": "Igni — White Orchard Cemetery (north of Mill signpost)",
            "type": "pop",
            "level": "Lvl 7 Wraith",
            "location": "White Orchard Cemetery",
            "note": "Guarded by a Level 7 Wraith (<strong>Specter Oil + Yrden</strong>). Check the crypt below for the Viper Silver Sword diagram if not yet looted."
          },
          {
            "id": "q-p0-pop5",
            "title": "Aard — Far North (north of Sawmill / east of Nilfgaardian Garrison)",
            "type": "pop",
            "location": "White Orchard (North)",
            "note": "Inside a stone ritual circle (ghouls nearby)."
          },
          {
            "id": "q-p0-pop6",
            "title": "Axii — West of Mill / near Nilfgaardian Garrison",
            "type": "pop",
            "location": "White Orchard (West)",
            "note": "In a forest clearing between the two western roads (Wolves / Wraith possible)."
          }
        ]
      },
      {
        "id": "p0c",
        "title": "0C. Remaining Quests & Treasure Hunts (Still Completable Now!)",
        "items": [
          {
            "id": "q-p0-02",
            "title": "Contract: Devil by the Well",
            "type": "contract",
            "level": "Lvl 2",
            "location": "White Orchard Notice Board → Odolan",
            "cutoff": "Before On Thin Ice (Act III)",
            "note": "Use <strong>Specter Oil + Yrden</strong> against the Noonwraith. <strong>Important:</strong> After collecting from Odolan, <strong>go talk to Tomira the Herbalist about Claer</strong> for bonus ingredients/lore and to prevent a rare postgame fail bug."
          },
          {
            "id": "q-p0-03",
            "title": "Scavenger Hunt: Viper School Gear",
            "type": "gear",
            "location": "Southern Bandit Ruins (above Mill / Woesong)",
            "note": "If you only grabbed the Viper Silver Sword, loot the <strong>Viper Steel Sword</strong> diagram to clear the quest cleanly for XP."
          },
          {
            "id": "q-p0-04",
            "title": "Treasure Hunt: Dirty Funds",
            "type": "gear",
            "location": "NW Bandit Camp",
            "note": "Read the note at the NW bandit camp → loot the northern camp chest."
          },
          {
            "id": "q-p0-05",
            "title": "Treasure Hunt: Deserter Gold",
            "type": "gear",
            "location": "Shack NE of Mill",
            "note": "Drop through loose floorboards → break cellar door with <strong>Aard</strong> → loot chest."
          },
          {
            "id": "q-p0-06",
            "title": "Treasure Hunt: Temerian Valuables",
            "type": "gear",
            "location": "Bridge SW of White Orchard Cemetery",
            "note": "Loot body for key → open submerged chest in river (do this before or alongside <em>Deserter Gold</em> so the Mill cellar doesn’t bug!)."
          }
        ]
      },
      {
        "id": "p0d",
        "title": "0D. Merchants, Gwent & ? Map Sweep",
        "items": [
          {
            "id": "q-p0-07",
            "title": "Bram — Buy Remaining Northern Realms Gwent Cards",
            "type": "gwent",
            "location": "Woesong Bridge, White Orchard",
            "note": "Remastered note: Bram carries Elsa’s card stock; if 1 <em>Decoy</em> isn’t listed here, buy it from the <strong>Crow’s Perch Quartermaster</strong> in Velen."
          },
          {
            "id": "q-p0-08",
            "title": "Tomira (Herbalist) — Alchemy Formulas & Cheap Herbs",
            "type": "shop",
            "location": "West of White Orchard Village",
            "note": "Check her shop for unlearned Basic alchemy formulas (including <strong>Ogroid Oil</strong> / <strong>Relict Oil</strong>) and stock up on cheap <em>Arenaria</em>, <em>Celandine</em>, and <em>Dog Tallow</em>."
          },
          {
            "id": "q-p0-09",
            "title": "Clear All Remaining \"?\" Map Markers",
            "type": "gear",
            "location": "All of White Orchard",
            "note": "6 Bandit Camps, 5 Guarded Treasures, 3 Hidden Treasures, 3 Monster Nests (blow up with Samum/Grapeshot, then loot rubble!), 2 Abandoned Sites, 1 Smuggler’s Cache, and 1 Spoils of War. Great odds of rolling <strong>Ogroid / Relict Oil</strong>!"
          },
          {
            "id": "q-p0-10",
            "title": "Leave the Cows Alone in White Orchard Village",
            "type": "tip",
            "location": "White Orchard Village",
            "note": "Repeatedly killing cows and meditating to respawn them triggers a <strong>Level 27 Chort</strong> (<em>Bovine Defense Force</em>)!"
          },
          {
            "id": "q-p0-11",
            "title": "Gwent Check: Confirm You Own \"Zoltan Chivay\"",
            "type": "gwent",
            "location": "White Orchard Inn / Hanged Man’s Tree",
            "note": "Won from Aldert Geert at the inn; if missed, it is lootable beneath <strong>Hanged Man’s Tree</strong> in Velen."
          }
        ]
      }
    ]
  },
  {
    "id": "p1",
    "short": "Phase 1",
    "label": "Velen",
    "icon": "🌾",
    "level": "Lvl 5–11",
    "title": "Phase 1: Right Now in Velen",
    "banner": "Already finished: Hunting a Witch, Wandering in the Dark, Magic Lamp, and A Princess in Distress. Work through 1A → 1B → 1C in order.",
    "groups": [
      {
        "id": "p1a",
        "title": "1A. Do Immediately (Before Finishing Keira’s Questline)",
        "items": [
          {
            "id": "q-p1-01",
            "title": "Lynch Mob",
            "type": "side",
            "level": "Lvl 7",
            "location": "Hangman’s Alley",
            "cutoff": "Before A Favor for a Friend",
            "note": "Fast-travel to Hangman’s Alley and handle the confrontation with the Nilfgaardian deserter <strong>BEFORE</strong> completing <em>A Favor for a Friend</em> (advancing Keira’s quests auto-completes this scene off-screen)."
          },
          {
            "id": "q-p1-02",
            "title": "An Invitation from Keira Metz",
            "type": "side",
            "level": "Lvl 6",
            "location": "Keira’s Hut (NE of Midcopse)",
            "note": "Talk to Keira after finishing <em>Magic Lamp</em>."
          },
          {
            "id": "q-p1-03",
            "title": "A Towerful of Mice",
            "type": "side",
            "level": "Lvl 6",
            "location": "Fyke Isle",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Complete the cursed tower quest. Loot all chests inside the palisade & tower for missing Basic oils (<strong>Ogroid / Relict</strong>)."
          },
          {
            "id": "q-p1-04",
            "title": "Forefathers' Eve",
            "type": "side",
            "level": "Lvl 7",
            "location": "The Pellar — Fyke Isle",
            "cutoff": "Side w/ Pellar!",
            "note": "When Witch Hunters interrupt the ritual at midnight, <strong>always side with The Pellar</strong>. Walking away permanently locks his alchemy shop!"
          },
          {
            "id": "q-p1-05",
            "title": "A Favor for a Friend",
            "type": "side",
            "level": "Lvl 6",
            "location": "Keira Metz",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Only finish this <strong>after</strong> completing <em>Lynch Mob</em> above."
          },
          {
            "id": "q-p1-06",
            "title": "For the Advancement of Learning",
            "type": "side",
            "level": "Lvl 8",
            "location": "Fyke Isle",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Starts right after <em>A Favor for a Friend</em>. Choose dialogue options to <strong>send Keira Metz to Kaer Morhen</strong> (keeps her alive, unlocks an ally trophy/quest later, and avoids <em>A Final Kindness</em>)."
          }
        ]
      },
      {
        "id": "p1b",
        "title": "1B. Baron, Crones & Early Velen Main Story",
        "items": [
          {
            "id": "q-p1-07",
            "title": "Gwent: Velen Players",
            "type": "gwent",
            "location": "Crow’s Perch, Oreton, Midcopse & Benek",
            "cutoff": "Before ending Family Matters",
            "note": "Beat the <strong>Bloody Baron</strong> (for <em>Sigismund Dijkstra</em>), Boatbuilder (Oreton), Haddy (Midcopse), and Old Sage (Benek). Backup: if missed, loot Dijkstra from the Baron’s study desk."
          },
          {
            "id": "q-p1-08",
            "title": "Ladies of the Wood",
            "type": "main",
            "level": "Lvl 6",
            "location": "Crookback Bog",
            "note": "Pick up the <strong>Contract: Swamp Thing</strong> notice from Downwarren’s notice board <strong>before</strong> finishing <em>The Whispering Hillock</em> (in case you free the spirit)."
          },
          {
            "id": "q-p1-09",
            "title": "The Whispering Hillock",
            "type": "main",
            "level": "Lvl 5",
            "location": "Crookback Bog",
            "note": "Drop a <strong>manual save</strong> before your final decision (Free vs. Kill/Trick). Prep <strong>Cursed Oil + Igni</strong> for the Werewolf outside."
          },
          {
            "id": "q-p1-10",
            "title": "Family Matters (Wrap-Up)",
            "type": "main",
            "level": "Lvl 6",
            "location": "Crow’s Perch",
            "note": "Return to Crow’s Perch and tell the Baron what you learned about Anna."
          },
          {
            "id": "q-p1-11",
            "title": "Ciri's Room",
            "type": "side",
            "level": "Lvl 5",
            "location": "Crow’s Perch",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Talk to Gretka / finish this short follow-up before leaving the Baron’s storyline."
          },
          {
            "id": "q-p1-12",
            "title": "Return to Crookback Bog",
            "type": "side",
            "level": "Lvl 9",
            "location": "Downwarren",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Resolves the Baron / Anna / Crones storyline."
          }
        ]
      },
      {
        "id": "p1c",
        "title": "1C. Easily Missed Velen Side Quests & Gear/Build Stops",
        "items": [
          {
            "id": "q-p1-13",
            "title": "Ghosts of the Past",
            "type": "side",
            "level": "Lvl 6",
            "location": "Reardon Manor",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Only spawns if you told Voorhis you spared Letho in Vizima. <strong>If you trigger <em>Hazardous Goods</em> on the road, finish it before advancing <em>Ghosts of the Past</em>.</strong>"
          },
          {
            "id": "q-p1-14",
            "title": "Thou Shalt Not Pass",
            "type": "side",
            "location": "Pontar Border Post",
            "cutoff": "START before Fake Papers!",
            "note": "Walk up to the Border Post guard and <strong>start</strong> this quest <strong>BEFORE</strong> turning in <em>Fake Papers</em>—finishing <em>Fake Papers</em> first permanently erases <em>Thou Shalt Not Pass</em>!"
          },
          {
            "id": "q-p1-15",
            "title": "Fake Papers",
            "type": "side",
            "level": "Lvl 9",
            "location": "South of Border Post",
            "note": "Finish only <strong>after</strong> starting <em>Thou Shalt Not Pass</em> above."
          },
          {
            "id": "q-p1-16",
            "title": "Bitter Harvest",
            "type": "side",
            "level": "Lvl 9",
            "location": "SE of Border Post",
            "note": "Keep Albin’s brother alive from Ghouls for a steep pass discount."
          },
          {
            "id": "q-p1-17",
            "title": "Contract: The Shrieker (Top Build Priority!)",
            "type": "contract",
            "level": "Lvl 8",
            "location": "Crow’s Perch Board",
            "note": "Coat <strong>Draconid Oil</strong>—guarantees a <strong>Blue Cockatrice Mutagen</strong> (+20% Sign Intensity!) + <strong>Cockatrice Stomach</strong>."
          },
          {
            "id": "q-p1-18",
            "title": "Wild at Heart",
            "type": "side",
            "level": "Lvl 7",
            "location": "Blackbough",
            "note": "Werewolf fight — use <strong>Cursed Oil + Igni / Firestream</strong>."
          },
          {
            "id": "q-p1-19",
            "title": "Fools' Gold, A Dog's Life & A Greedy God",
            "type": "side",
            "level": "Lvl 5–7",
            "location": "Lurtch, Drudge & Wastrel Manor",
            "note": "Loot the Wastrel Manor cellar chest during <em>A Greedy God</em> for <strong>Superior Hybrid Oil</strong> later!"
          },
          {
            "id": "q-p1-20",
            "title": "Last Rites, Funeral Pyres, Death By Fire & Defender of the Faith",
            "type": "side",
            "level": "Lvl 3–10",
            "location": "Blackbough, Mulbrydale & Codgers’ Quarry",
            "note": "<em>Death By Fire</em> is an unmarked roadside rescue west of Codgers’ Quarry; <em>Defender of the Faith</em> spans three shrines across Velen."
          },
          {
            "id": "q-p1-21",
            "title": "Contract: The Merry Widow → Witcher Wannabe",
            "type": "contract",
            "level": "Lvl 10",
            "location": "Lindenvale",
            "note": "Clear the cemetery contract first to trigger the follow-up quest in Lindenvale."
          },
          {
            "id": "q-p1-22",
            "title": "Love's Cruel Snares",
            "type": "side",
            "level": "Lvl 10",
            "location": "North of Condyle",
            "note": "Unlocks after clearing the abandoned site north of Condyle."
          },
          {
            "id": "q-p1-23",
            "title": "Races: Crow's Perch & Fists of Fury: Velen",
            "type": "side",
            "level": "Lvl 11",
            "location": "Crow’s Perch & Velen",
            "note": "Earn better horse gear and progress toward the regional fistfight/racing chains."
          },
          {
            "id": "q-p1-24",
            "title": "Level 11 Gear Stop — Scavenger Hunt: Griffin School Gear",
            "type": "gear",
            "level": "Lvl 11",
            "location": "Hindhold, Dragonslayer’s Grotto & Lornruk",
            "note": "Grab all 6 diagrams (and <strong>Ekimmara Hide</strong> in Dragonslayer’s Grotto!). Craft at <strong>Fergus Graem</strong> (Crow’s Perch) & <strong>Oxenfurt Blacksmith</strong>."
          },
          {
            "id": "q-p1-25",
            "title": "Level 15 Bonus Stop — In the Eternal Fire's Shadow",
            "type": "gear",
            "level": "Lvl 15",
            "location": "Devil’s Pit",
            "note": "Unlocks <strong>Forgotten Wolven Gear</strong> diagrams (optional Medium set with late-game Aard + Yrden synergy!)."
          }
        ]
      }
    ]
  },
  {
    "id": "p2",
    "short": "Phase 2",
    "label": "Novigrad",
    "icon": "🏰",
    "level": "Lvl 10–16",
    "title": "Phase 2: Novigrad & Oxenfurt",
    "banner": "Focus on Novigrad’s urban mysteries, Gwent tournaments, and keeping all missable Triss, Dijkstra, and Zoltan quests intact.",
    "groups": [
      {
        "id": "p2a",
        "title": "2A. Opening Novigrad Main Story & Strict Side Quests",
        "items": [
          {
            "id": "q-p2-01",
            "title": "A Walk on the Waterfront (Unmarked)",
            "type": "side",
            "location": "Novigrad Docks",
            "cutoff": "Stop immediately!",
            "note": "If you hear an altercation near the docks, stop and react right away—walking past loses it permanently."
          },
          {
            "id": "q-p2-02",
            "title": "Pyres of Novigrad → Novigrad Dreaming",
            "type": "main",
            "level": "Lvl 10 → 7",
            "location": "Novigrad",
            "note": "Letting Sarah stay unlocks the follow-up quest <strong>Haunted House</strong> right afterward."
          },
          {
            "id": "q-p2-03",
            "title": "Broken Flowers",
            "type": "main",
            "level": "Lvl 11",
            "location": "Novigrad",
            "note": "<strong>Accept Rosa var Attre’s offer</strong> for sword lessons to unlock <em>Fencing Lessons</em> (Lvl 12)."
          },
          {
            "id": "q-p2-04",
            "title": "Get Junior — STRICT TRAP: Gangs of Novigrad (Lvl 9)",
            "type": "main",
            "level": "Lvl 12",
            "location": "Bathhouse → Casino & Arena",
            "cutoff": "Before Roche’s contact!",
            "note": "Right after the bathhouse meeting, <strong>go talk to Cleaver</strong> to start <em>Gangs of Novigrad</em>. Complete BOTH raid locations (<strong>Casino</strong> & <strong>Arena</strong>) with Cleaver’s dwarves <em>before</em> meeting Roche’s contact—otherwise it auto-fails! (Look for <em>Honor Among Thieves</em> inside the casino.)"
          },
          {
            "id": "q-p2-05",
            "title": "Count Reuven's Treasure → A Favor for Radovid → Redania's Most Wanted",
            "type": "main",
            "level": "Lvl 9–12",
            "location": "Novigrad / Oxenfurt",
            "cutoff": "Redania’s fails @ Isle of Mists",
            "isleOfMists": true,
            "note": "Ensure <em>Redania’s Most Wanted</em> is completed before sailing into <em>The Isle of Mists</em>."
          },
          {
            "id": "q-p2-06",
            "title": "The Play's the Thing → A Poet Under Pressure",
            "type": "main",
            "level": "Lvl 11–13",
            "location": "Novigrad",
            "note": "Standard Novigrad main story progression to rescue Dandelion."
          }
        ]
      },
      {
        "id": "p2b",
        "title": "2B. Novigrad Missable Side Quests & Gwent Cutoffs",
        "callout": {
          "tone": "amber",
          "html": "<strong>🛑 DO NOT START <em>Following the Thread</em> (Lambert) YET!</strong> Starting it in Novigrad <strong>auto-fails <em>Flesh for Sale</em></strong> in Skellige! Wait until Phase 3 after completing <em>Flesh for Sale</em>, then return to finish Lambert’s quest before <em>Ugly Baby</em>."
        },
        "items": [
          {
            "id": "q-p2-07",
            "title": "Gwent: Playing Innkeeps (Stjepan & Olivier)",
            "type": "gwent",
            "location": "Alchemy Inn (Oxenfurt) & Kingfisher Inn",
            "cutoff": "Olivier BEFORE Now or Never!",
            "note": "Beat <strong>Olivier at the Kingfisher Inn</strong> before starting Triss’s quest <em>Now or Never</em>."
          },
          {
            "id": "q-p2-08",
            "title": "A Dangerous Game (Zoltan)",
            "type": "gwent",
            "location": "Novigrad",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "<strong>1) Loot the Green Statuette</strong> inside the shop during this quest (needed for <em>The Soldier Statuette</em>!). <strong>2) Choose \"Keep the cards\"</strong> at the end (3 unique cards: John Natalis, Fringilla Vigo, Isengrim)."
          },
          {
            "id": "q-p2-09",
            "title": "The Nobleman Statuette & The Soldier Statuette",
            "type": "side",
            "location": "Gildorf Merchant / Triss",
            "cutoff": "Best BEFORE Now or Never",
            "note": "Buy the Jade Statuette from the merchant in Gildorf; Green Statuette comes from <em>A Dangerous Game</em>. Bring both to Triss early for 100% safety."
          },
          {
            "id": "q-p2-10",
            "title": "A Matter of Life and Death (Triss)",
            "type": "gwent",
            "location": "Vegelbud Estate (Garden)",
            "cutoff": "1 Shot Gwent + Isle of Mists",
            "isleOfMists": true,
            "note": "Drop a <strong>manual save</strong> before entering the masquerade <strong>Gwent tournament</strong>—you have ONE shot to win all 3 matches (<em>Dandelion</em>, <em>Milva</em>, <em>Vampire: Bruxa</em>)."
          },
          {
            "id": "q-p2-11",
            "title": "Now or Never (Triss)",
            "type": "side",
            "location": "Novigrad",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Verify you beat <strong>Olivier</strong> and finished <em>Witch Hunter Raids</em> (if active) beforehand. At the end, <strong>accept Dijkstra’s offer</strong> to unlock <em>A Deadly Plot</em>!"
          },
          {
            "id": "q-p2-12",
            "title": "A Deadly Plot (Dijkstra / Roche)",
            "type": "side",
            "level": "Lvl 14",
            "location": "Passiflora / Velen Border",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Required to unlock <strong>Thaler</strong> (<em>Geralt</em> Gwent Hero card!) and <em>Reason of State</em> in Act III."
          },
          {
            "id": "q-p2-13",
            "title": "An Eye for an Eye (Roche)",
            "type": "side",
            "level": "Lvl 12",
            "location": "Temerian Camp / Mulbrydale",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Keep Ves alive during the fight against the Nilfgaardian soldiers."
          },
          {
            "id": "q-p2-14",
            "title": "Cabaret → Carnal Sins (Dandelion)",
            "type": "side",
            "level": "Lvl 14–16",
            "location": "Rosemary & Thyme / Novigrad",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Question Nathaniel carefully instead of attacking immediately so you track down the real killer."
          },
          {
            "id": "q-p2-15",
            "title": "Fencing Lessons (Rosa var Attre)",
            "type": "side",
            "level": "Lvl 12",
            "location": "Var Attre Villa, Novigrad",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Unlocked by accepting Rosa’s offer during <em>Broken Flowers</em>."
          },
          {
            "id": "q-p2-16",
            "title": "Gwent: Big City Players",
            "type": "gwent",
            "location": "Novigrad",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Beat Vimme Vivaldi → Marquise Serenity → <strong>Dijkstra</strong> (before <em>Battle of Kaer Morhen</em>) → Scoia’tael Merchant."
          },
          {
            "id": "q-p2-17",
            "title": "Gwent: High Stakes (Passiflora Tournament)",
            "type": "gwent",
            "level": "Lvl 26",
            "location": "Passiflora, Novigrad",
            "cutoff": "Manual save before entering!",
            "note": "Return later with a stacked Northern Realms deck (1,000 Crown fee). Losing forfeits 4 Leader cards permanently!"
          },
          {
            "id": "q-p2-18",
            "title": "Extra Novigrad Side Quests & Herbalist Oil Sweep",
            "type": "shop",
            "location": "Novigrad & NE of Oxenfurt",
            "note": "<em>Warehouse of Woe</em>, <em>The Dwarven Document Dilemma</em>, <em>Empty Coop</em>, <em>A Feast for Crows</em>, <em>Novigrad, Closed City</em> (I & II), <em>Out on Your Arse!</em>, <em>Fists of Fury: Novigrad</em>, <em>Races: Memorial Derby</em>. <strong>Also visit Herbalist’s Hut NE of Oxenfurt & Hierarch Square Herbalist</strong> for <strong>Ogroid / Relict / Enhanced oils</strong>!"
          }
        ]
      }
    ]
  },
  {
    "id": "p3",
    "short": "Phase 3",
    "label": "Skellige",
    "icon": "⛵",
    "level": "Lvl 14–19",
    "title": "Phase 3: Skellige Isles",
    "banner": "Skellige has two major cutoff walls: King’s Gambit and Ugly Baby. Clear 3A completely before starting King’s Gambit!",
    "groups": [
      {
        "id": "p3a",
        "title": "3A. Arrival & Lugos Chain (Do BEFORE King's Gambit!)",
        "items": [
          {
            "id": "q-p3-01",
            "title": "Destination: Skellige → The King is Dead – Long Live the King",
            "type": "main",
            "level": "Lvl 16",
            "location": "Kaer Trolde, Ard Skellig",
            "note": "Main story arrival in Skellige (keep Crowns handy for the boat fare, then loot back the captain’s fee if you check the wreck)."
          },
          {
            "id": "q-p3-02",
            "title": "Shop Stop First — Jonna (Rannvaig) & Arinbjorn Innkeep",
            "type": "shop",
            "location": "Rannvaig & Arinbjorn",
            "cutoff": "Before finishing The Nithing!",
            "note": "Buy <strong>Ogroid Oil</strong> & <strong>Relict Oil</strong> (if still missing) from Jonna <strong>BEFORE</strong> finishing her side quest <em>The Nithing</em>! Also buy the <strong>Thaler</strong> Gwent card from the Arinbjorn Innkeep."
          },
          {
            "id": "q-p3-03",
            "title": "Flesh for Sale",
            "type": "side",
            "level": "Lvl 12",
            "location": "SW Coast of Faroe",
            "cutoff": "BEFORE Following the Thread!",
            "note": "Complete this slave-trade side quest <strong>BEFORE</strong> starting Lambert’s quest <em>Following the Thread</em>."
          },
          {
            "id": "q-p3-04",
            "title": "Contract: The Phantom of Eldberg",
            "type": "contract",
            "level": "Lvl 17",
            "location": "Arinbjorn",
            "cutoff": "Before King's Gambit",
            "note": "Triggers <em>Stranger in a Strange Land</em> right after. Bonus: drops <strong>Ekimmara Hide</strong>!"
          },
          {
            "id": "q-p3-05",
            "title": "Stranger in a Strange Land → The Cave of Dreams (Blueboy Lugos)",
            "type": "side",
            "level": "Lvl 14",
            "location": "Kaer Muire / Ard Skellig",
            "cutoff": "Before King's Gambit",
            "note": "Must finish <strong>BEFORE completing <em>King’s Gambit</em></strong>! (<em>An Unpaid Debt</em> triggers later if you escape via Madman Lugos’s deal.)"
          },
          {
            "id": "q-p3-06",
            "title": "Gwent: Skellige Style & Practicum in Advanced Alchemy (Gremist)",
            "type": "gwent",
            "location": "Kaer Muire, Kaer Trolde & Gedyneith",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Beat <strong>Madman Lugos</strong> early, plus Crach, Sjusta, Ermion & <strong>Gremist</strong> (finish <em>Practicum in Advanced Alchemy</em> first—he’s the best mid-game oil vendor in the game!)."
          },
          {
            "id": "q-p3-07",
            "title": "Shock Therapy",
            "type": "gwent",
            "location": "Gedyneith, Ard Skellig",
            "note": "Unlocks the <strong>Iorveth</strong> Gwent Hero card."
          }
        ]
      },
      {
        "id": "p3b",
        "title": "3B. Skellige Main Story & Ugly Baby Cutoff",
        "items": [
          {
            "id": "q-p3-08",
            "title": "Echoes of the Past → Missing Persons → Nameless → The Calm Before the Storm",
            "type": "main",
            "level": "Lvl 14–17",
            "location": "Ard Skellig & Hindarsfjall",
            "note": "Complete Yennefer’s main quest chain across the islands."
          },
          {
            "id": "q-p3-09",
            "title": "The Last Wish (Yennefer)",
            "type": "side",
            "level": "Lvl 15",
            "location": "Larvik Dock, Hindarsfjall",
            "cutoff": "BEFORE Ugly Baby!",
            "note": "<strong>MUST complete BEFORE starting <em>Ugly Baby</em>!</strong>"
          },
          {
            "id": "q-p3-10",
            "title": "Following the Thread (Lambert — Novigrad → Skellige)",
            "type": "side",
            "level": "Lvl 11",
            "location": "Novigrad → Faroe (Skellige)",
            "cutoff": "BEFORE Ugly Baby!",
            "note": "<em>Now</em> that <em>Flesh for Sale</em> is finished, return and finish Lambert’s quest! Beat Lambert for <strong>Gwent: Old Pals</strong> here or at Kaer Morhen."
          },
          {
            "id": "q-p3-11",
            "title": "Possession (Cerys)",
            "type": "side",
            "level": "Lvl 17",
            "location": "Spikeroog",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Helps resolve the Skellige succession arc."
          },
          {
            "id": "q-p3-12",
            "title": "The Lord of Undvik (Hjalmar)",
            "type": "side",
            "level": "Lvl 17",
            "location": "Undvik",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Bring <strong>Ogroid Oil</strong> for the Ice Giant and check the Forge for gear ingredients."
          },
          {
            "id": "q-p3-13",
            "title": "King's Gambit",
            "type": "side",
            "level": "Lvl 18",
            "location": "Kaer Trolde",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Only start <strong>after</strong> <em>Stranger in a Strange Land</em> and <em>The Cave of Dreams</em> are finished!"
          },
          {
            "id": "q-p3-14",
            "title": "Coronation",
            "type": "side",
            "level": "Lvl 18",
            "location": "Kaer Trolde",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Crowns the new Skellige ruler."
          },
          {
            "id": "q-p3-15",
            "title": "Optional Skellige Quests & Master Crafters",
            "type": "gear",
            "location": "Skellige, Crow’s Perch & Novigrad",
            "note": "<em>In the Heart of the Woods</em> (Leshen!), <em>The Tower Outta Nowhere</em>, <em>Free Spirit</em>, <em>The Path of Warriors</em>, <em>The Prize of Honor</em>, <em>The Nithing</em>, <em>For Fame and Glory</em>, <strong>Master Armorers</strong> (Yoana + <strong>Reforge/Transmog</strong>!), and <strong>Of Swords and Dumplings</strong> (Hattori)."
          }
        ]
      }
    ]
  },
  {
    "id": "p4",
    "short": "Phase 4",
    "label": "Act II",
    "icon": "🐺",
    "level": "Lvl 19–25",
    "title": "Phase 4: Act II — Kaer Morhen & The Big Cutoff",
    "banner": "Prepare every ally and create a dedicated manual save before sailing into The Isle of Mists!",
    "groups": [
      {
        "id": "p4a",
        "title": "4A. Kaer Morhen Preparation & Hard Point of No Return",
        "callout": {
          "tone": "rose",
          "html": "<strong>🛑 HARD POINT OF NO RETURN: <em>The Isle of Mists</em> (Lvl 22).</strong> Create a dedicated manual save before sailing in! Use the <strong>\"Fails @ Isle of Mists\"</strong> filter pill above to confirm zero cutoff quests remain open."
        },
        "items": [
          {
            "id": "q-p4-01",
            "title": "Ugly Baby → Disturbance → To Bait a Forktail... → The Final Trial → No Place Like Home → Va Fail, Elaine",
            "type": "main",
            "level": "Lvl 19",
            "location": "Kaer Morhen",
            "note": "Core Act II Kaer Morhen main story chain."
          },
          {
            "id": "q-p4-02",
            "title": "Berengar's Blade & Kaer Morhen Extras",
            "type": "side",
            "level": "Lvl 27",
            "location": "Kaer Morhen",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Pick up the note in the courtyard/tower and finish before <em>The Isle of Mists</em> / <em>Battle of Kaer Morhen</em>. Also do: <em>The Bastion</em> (Keira’s Magic Lamp), <em>Greenhouse Effect</em>, <em>Monster Slayer</em>, <em>The Witchers’ Forge</em> & <em>Trail of Echoes</em>."
          },
          {
            "id": "q-p4-03",
            "title": "Brothers in Arms: Velen / Novigrad / Skellige / Nilfgaard",
            "type": "main",
            "level": "Lvl 22",
            "location": "All Regions",
            "cutoff": "Fails @ The Isle of Mists",
            "isleOfMists": true,
            "note": "Recruit all allies (finish <strong>Gwent: Old Pals</strong> with Thaler/Roche/Zoltan/Lambert now too!)."
          },
          {
            "id": "q-p4-04",
            "title": "The Isle of Mists → The Battle of Kaer Morhen → Blood on the Battlefield",
            "type": "main",
            "level": "Lvl 20–24",
            "location": "Isle of Mists / Kaer Morhen",
            "note": "Only sail into <em>The Isle of Mists</em> after your dedicated manual save and cutoff sweep are complete!"
          }
        ]
      }
    ]
  },
  {
    "id": "p5",
    "short": "Phase 5",
    "label": "Act III",
    "icon": "⚔️",
    "level": "Lvl 26–32",
    "title": "Phase 5: Act III — Finale",
    "banner": "Protect the Reason of State dialogue choice with Dijkstra and wrap up remaining items before On Thin Ice.",
    "groups": [
      {
        "id": "p5a",
        "title": "5A. Bald Mountain, Final Preparations & Endgame",
        "items": [
          {
            "id": "q-p5-01",
            "title": "Bald Mountain",
            "type": "main",
            "level": "Lvl 26",
            "location": "Velen (Bald Mountain)",
            "note": "Main story return to Velen."
          },
          {
            "id": "q-p5-02",
            "title": "Final Preparations — Blindingly Obvious (Triss)",
            "type": "main",
            "level": "Lvl 28",
            "location": "Novigrad Bathhouse",
            "cutoff": "DO NOT shove Dijkstra!",
            "note": "<strong>⚠️ DO NOT shove Dijkstra aside!</strong> Bribe him with info about Emhyr to unlock <em>Reason of State</em>. Wrap up any leftover <em>Nobleman / Soldier Statuette</em> quests before ending <em>Final Preparations</em>."
          },
          {
            "id": "q-p5-03",
            "title": "Final Preparations — The Great Escape (Yennefer)",
            "type": "main",
            "level": "Lvl 28",
            "location": "Oxenfurt",
            "note": "Rescue Margarita from Deireadh Prison."
          },
          {
            "id": "q-p5-04",
            "title": "Final Preparations — Payback (Ciri)",
            "type": "main",
            "level": "Lvl 28",
            "location": "Novigrad",
            "note": "Help Ciri settle loose ends around Novigrad."
          },
          {
            "id": "q-p5-05",
            "title": "Final Preparations — Through Time and Space (Avallac'h)",
            "type": "pop",
            "level": "Lvl 28",
            "location": "Other Worlds (Desert World)",
            "note": "Grab the missable <strong>Place of Power</strong> tucked in the desert world while traveling through portals!"
          },
          {
            "id": "q-p5-06",
            "title": "A Final Kindness (Conditional)",
            "type": "side",
            "location": "Novigrad",
            "note": "Only appears if Keira Metz was <em>not</em> sent to Kaer Morhen in Phase 1A."
          },
          {
            "id": "q-p5-07",
            "title": "Reason of State",
            "type": "side",
            "level": "Lvl 30",
            "location": "Novigrad Docks",
            "cutoff": "BEFORE On Thin Ice!",
            "note": "Complete <strong>BEFORE starting <em>On Thin Ice</em></strong>! Also verify <em>Playing Thaler</em> and Tomira’s follow-up for <em>Contract: Devil by the Well</em> are finished."
          },
          {
            "id": "q-p5-08",
            "title": "Battle Preparations → The Sunstone → Veni Vidi Vigo → Child of the Elder Blood → Skjall's Grave",
            "type": "main",
            "level": "Lvl 28–30",
            "location": "Skellige",
            "note": "Final Act III Skellige setup."
          },
          {
            "id": "q-p5-09",
            "title": "On Thin Ice → Tedd Deireadh, The Final Age → Something Ends, Something Begins",
            "type": "main",
            "level": "Lvl 30",
            "location": "Undvik / Finale",
            "note": "Base-game finale and epilogue!"
          }
        ]
      }
    ]
  },
  {
    "id": "p6",
    "short": "Phase 6",
    "label": "DLCs",
    "icon": "🍷",
    "level": "Lvl 32–50",
    "title": "Phase 6: Expansions (Hearts of Stone & Blood and Wine)",
    "banner": "Recommended after finishing the main story. Rush \"Turn and Face the Strange\" in Blood & Wine for your instant-kill Aard Piercing Cold spike!",
    "groups": [
      {
        "id": "p6a",
        "title": "6A. Hearts of Stone (NE Velen / Oxenfurt — Level 32+)",
        "items": [
          {
            "id": "q-p6-01",
            "title": "Evil's Soft First Touches → Dead Man's Party",
            "type": "main",
            "level": "Lvl 32",
            "location": "Oxenfurt / Brunwich",
            "note": "Opening expansion arc."
          },
          {
            "id": "q-p6-02",
            "title": "Loot the \"Cow\" Gwent Card (Brunwich)",
            "type": "gwent",
            "location": "Brunwich Barn Loft",
            "cutoff": "During / after wedding",
            "note": "Climb to the upper barn loft in Brunwich during or after <em>Dead Man’s Party</em>."
          },
          {
            "id": "q-p6-03",
            "title": "A Midnight Clear",
            "type": "side",
            "location": "Brunwich Wedding Area",
            "cutoff": "Before leaving wedding!",
            "note": "Complete before leaving the wedding party area."
          },
          {
            "id": "q-p6-04",
            "title": "Open Sesame! — Auction Missables, Viper Armor & Gwent",
            "type": "gwent",
            "location": "Borsodi’s Auction House (Oxenfurt)",
            "cutoff": "Before finishing HoS!",
            "note": "Talk to everyone: guess the <strong>Van Rogh</strong> painting (<em>Portrait of a Merchant</em>) for <em>Avid Collector</em>; buy <strong>Viper School armor diagrams</strong> from Countess Mignole; buy all 3 auction items & <strong>dismantle Count Romilly’s Figurine</strong> for <em>A Dark Legacy</em>; play <strong>Shani</strong> (<em>Toad Prince</em>) & <strong>Olgierd</strong> for their Gwent cards before finishing HoS!"
          },
          {
            "id": "q-p6-05",
            "title": "Scenes From a Marriage → Whatsoever a Man Soweth...",
            "type": "main",
            "level": "Lvl 34",
            "location": "Von Everec Estate / Finale",
            "note": "Tip: loot the <strong>Venomous Viper Silver Sword</strong> in the final dream realm!"
          }
        ]
      },
      {
        "id": "p6b",
        "title": "6B. Blood & Wine (Toussaint — Level 34+)",
        "items": [
          {
            "id": "q-p6-06",
            "title": "First Priority — Turn and Face the Strange (Mutations!)",
            "type": "gear",
            "level": "Lvl 35",
            "location": "Beauclair, Toussaint",
            "note": "<strong>Huge Sign Build Spike!</strong> Immediately rush <strong>Piercing Cold</strong> (turns Aard into a true freeze + instant-kill blast!) and upgrade <strong>Corvo Bianco’s</strong> alchemy lab to convert spare Red/Green mutagens into <strong>Blue Mutagens</strong>."
          },
          {
            "id": "q-p6-07",
            "title": "Gwent: To Everything – Turn, Turn, Tournament! & Never Fear, Skellige's Here",
            "type": "gwent",
            "location": "Toussaint",
            "cutoff": "Before Beauclair endgame",
            "note": "Collect the full Skellige Gwent deck from all 19 marked players before entering the endgame."
          },
          {
            "id": "q-p6-08",
            "title": "The Warble of a Smitten Knight",
            "type": "side",
            "location": "Tourney Grounds, Toussaint",
            "cutoff": "BEFORE Capture the Castle!",
            "note": "<strong>MUST complete BEFORE starting <em>Capture the Castle</em>!</strong>"
          },
          {
            "id": "q-p6-09",
            "title": "Amidst the Mill's Grist",
            "type": "side",
            "location": "Count de la Croix’s Mill",
            "cutoff": "Before Where Children Toil",
            "note": "Trigger & complete right after <em>La Cage au Fou</em> and <strong>BEFORE</strong> starting <em>Where Children Toil, Toys Waste Away</em>."
          },
          {
            "id": "q-p6-10",
            "title": "Capture the Castle → The Night of Long Fangs → Endgame Choice",
            "type": "main",
            "location": "Beauclair, Toussaint",
            "note": "Expansion climax and major ending branch."
          },
          {
            "id": "q-p6-11",
            "title": "Duck, Duck, Goosed!",
            "type": "side",
            "location": "Land of a Thousand Fables",
            "cutoff": "Only inside Fables!",
            "note": "Only accessible inside the Land of a Thousand Fables branch."
          },
          {
            "id": "q-p6-12",
            "title": "Craft Grandmaster Griffin or Forgotten Wolven Gear",
            "type": "gear",
            "location": "Lazare Lafargue (Beauclair)",
            "note": "Final endgame <strong>Aard + Yrden</strong> power spike (both are Medium Armor, keeping <em>Griffin School Techniques</em> active!)."
          },
          {
            "id": "q-p6-13",
            "title": "Be It Ever So Humble... (Post-Ending Epilogue)",
            "type": "main",
            "location": "Corvo Bianco",
            "note": "A special guest arrives at your vineyard based on your main-story choices."
          }
        ]
      }
    ]
  }
];

export const CARDS = [
  {
    "id": "nr-01",
    "faction": "northern",
    "group": "Leaders",
    "name": "Foltest: King of Temeria",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Pick an Impenetrable Fog card from your deck and play it instantly.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-02",
    "faction": "northern",
    "group": "Leaders",
    "name": "Foltest: Lord Commander of the North",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Clears any weather effects (Sun, Rain, Fog, Frost) in play.",
    "source": "White Orchard & Vizima",
    "location": "White Orchard: Buy from Elsa at the tavern or Bram (merchant at Woesong Bridge)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-03",
    "faction": "northern",
    "group": "Leaders",
    "name": "Foltest: The Siegemaster",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Doubles the strength of all your Siege units (unless a Commander’s Horn is already present).",
    "source": "White Orchard & Vizima",
    "location": "Vizima: Win from the Nilfgaardian Nobleman in the Royal Palace courtyard (can fast-travel back later)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-04",
    "faction": "northern",
    "group": "Leaders",
    "name": "Foltest: The Steel-Forged",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power",
      "Scorch"
    ],
    "abilityDesc": "Destroy your enemy’s strongest Siege unit(s) if combined enemy Siege strength is 10 or more.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 2 (vs. Sasha) in Gwent: High Stakes at the Passiflora",
    "missable": {
      "label": "MISSABLE",
      "note": "Save before starting Gwent: High Stakes (1,000-crown entry fee); losing any match permanently forfeits this card."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-05",
    "faction": "northern",
    "group": "Leaders",
    "name": "Foltest: Son of Medell",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power",
      "Scorch"
    ],
    "abilityDesc": "Destroy your enemy’s strongest Ranged unit(s) if combined enemy Ranged strength is 10 or more.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Merchant in Carsten (village northeast of Novigrad)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-06",
    "faction": "northern",
    "group": "Heroes",
    "name": "Vernon Roche",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Close Combat). Immune to weather, Scorch, and Decoy.",
    "source": "Velen",
    "location": "Velen: Win from Haddy in Midcopse (Quest: Gwent: Velen Players)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-07",
    "faction": "northern",
    "group": "Heroes",
    "name": "John Natalis",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Close Combat). Immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Reward in Zoltan Chivay’s side quest \"A Dangerous Game\"",
    "missable": {
      "label": "MISSABLE",
      "note": "Must choose \"Keep the cards\" instead of taking the crowns at the end of A Dangerous Game."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-08",
    "faction": "northern",
    "group": "Heroes",
    "name": "Esterad Thyssen",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Close Combat). Immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Sigismund Dijkstra at the Bathhouse (Quest: Gwent: Big City Players)",
    "missable": {
      "label": "MISSABLE",
      "note": "Complete before starting The Battle of Kaer Morhen / Reason of State, when Dijkstra becomes unavailable."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-09",
    "faction": "northern",
    "group": "Heroes",
    "name": "Philippa Eilhart",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-10",
    "faction": "northern",
    "group": "Spies & Medics",
    "name": "Sigismund Dijkstra",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Spy"
    ],
    "abilityDesc": "Spy (4 Close Combat). Plays onto opponent’s row and draws 2 cards from your deck.",
    "source": "Velen",
    "location": "Velen: Win from the Bloody Baron at Crow’s Perch (Quest: Gwent: Velen Players)",
    "missable": {
      "label": "QUEST LOCK",
      "note": "Play the Bloody Baron before finishing \"Family Matters\"; if missed, loot the card directly from his study desk in Crow’s Perch."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-11",
    "faction": "northern",
    "group": "Spies & Medics",
    "name": "Prince Stennis",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Spy"
    ],
    "abilityDesc": "Spy (5 Close Combat). Plays onto opponent’s row and draws 2 cards from your deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-12",
    "faction": "northern",
    "group": "Spies & Medics",
    "name": "Thaler",
    "strength": 1,
    "row": "Siege",
    "abilities": [
      "Spy"
    ],
    "abilityDesc": "Spy (1 Siege). Plays onto opponent’s Siege row and draws 2 cards from your deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep in Arinbjorn (Ard Skellig)",
    "missable": {
      "label": "MISSABLE",
      "note": "Buy immediately upon arriving in Skellige before advancing King’s Gambit or Madman Lugos questlines."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-13",
    "faction": "northern",
    "group": "Spies & Medics",
    "name": "Dun Banner Medic",
    "strength": 5,
    "row": "Siege",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (5 Siege). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-14",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Blue Stripes Commando (Copy 1/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (4 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-15",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Blue Stripes Commando (Copy 2/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (4 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "White Orchard & Vizima",
    "location": "White Orchard: Buy from Elsa or Bram (merchant at Woesong Bridge)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-16",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Blue Stripes Commando (Copy 3/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (4 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Quartermaster at Crow’s Perch (or Merchant in Midcopse)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-17",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Crinfrid Reavers Dragon Hunter (Copy 1/3)",
    "strength": 5,
    "row": "Ranged",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (5 Ranged). Doubles strength for each matching copy on the row.",
    "source": "White Orchard & Vizima",
    "location": "White Orchard: Buy from Elsa or Bram (merchant at Woesong Bridge)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-18",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Crinfrid Reavers Dragon Hunter (Copy 2/3)",
    "strength": 5,
    "row": "Ranged",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (5 Ranged). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Midcopse",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-19",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Crinfrid Reavers Dragon Hunter (Copy 3/3)",
    "strength": 5,
    "row": "Ranged",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (5 Ranged). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the rescued Merchant in Claywich (after freeing him from the bandit camp southeast of Claywich)",
    "missable": {
      "label": "BUG RISK",
      "note": "Make a manual save before clearing the Person in Distress bandit camp southeast of Claywich, as the cage key can occasionally glitch."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-20",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Catapult (Copy 1/2)",
    "strength": 8,
    "row": "Siege",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (8 Siege). Pairs with Copy 2/2 for 32 base points.",
    "source": "White Orchard & Vizima",
    "location": "White Orchard: Buy from Elsa or Bram (merchant at Woesong Bridge)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-21",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Catapult (Copy 2/2)",
    "strength": 8,
    "row": "Siege",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (8 Siege). Pairs with Copy 1/2 for 32 base points.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from Marquise Serenity at the Passiflora (or Merchant in Carsten)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-22",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Poor Fucking Infantry (Copy 1/4)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (1 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-23",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Poor Fucking Infantry (Copy 2/4)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (1 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Midcopse",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-24",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Poor Fucking Infantry (Copy 3/4)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (1 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Lindenvale",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-24b",
    "faction": "northern",
    "group": "Tight Bond Units",
    "name": "Poor Fucking Infantry (Copy 4/4)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (1 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-25",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Kaedweni Siege Expert (Copy 1/3)",
    "strength": 1,
    "row": "Siege",
    "abilities": [
      "Morale Boost"
    ],
    "abilityDesc": "Morale Boost (1 Siege). Adds +1 to all other units in your Siege row.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-26",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Kaedweni Siege Expert (Copy 2/3)",
    "strength": 1,
    "row": "Siege",
    "abilities": [
      "Morale Boost"
    ],
    "abilityDesc": "Morale Boost (1 Siege). Adds +1 to all other units in your Siege row.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-27",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Kaedweni Siege Expert (Copy 3/3)",
    "strength": 1,
    "row": "Siege",
    "abilities": [
      "Morale Boost"
    ],
    "abilityDesc": "Morale Boost (1 Siege). Adds +1 to all other units in your Siege row.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-28",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Dethmold",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-29",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Keira Metz",
    "strength": 5,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (5 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-30",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Síle de Tansarville",
    "strength": 5,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-31",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Sabrina Glevissig",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-32",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Sheldon Skaggs",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nr-33",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Ves",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-34",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Siegfried of Denesle",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-35",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Yarpen Zigrin",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (2 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-36",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Redanian Foot Soldier (Copy 1/2)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (1 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-37",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Redanian Foot Soldier (Copy 2/2)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (1 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-38",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Trebuchet (Copy 1/2)",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-39",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Trebuchet (Copy 2/2)",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-40",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Ballista (Copy 1/2)",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-41",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Ballista (Copy 2/2)",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nr-42",
    "faction": "northern",
    "group": "Morale Boost & Standard Units",
    "name": "Siege Tower",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-01",
    "faction": "nilfgaard",
    "group": "Leaders",
    "name": "Emhyr var Emreis: His Imperial Majesty",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Look at 3 random cards from your opponent’s hand.",
    "source": "Random Reward Pool",
    "location": "Default Faction Leader / Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-02",
    "faction": "nilfgaard",
    "group": "Leaders",
    "name": "Emhyr var Emreis: Emperor of Nilfgaard",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Cancels your opponent’s Leader ability.",
    "source": "Velen",
    "location": "Velen: Buy from the Innkeep at Inn at the Crossroads",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-03",
    "faction": "nilfgaard",
    "group": "Leaders",
    "name": "Emhyr var Emreis: The White Flame",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Pick a Torrential Rain card from your deck and play it instantly.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Vimme Vivaldi at Hierarch Square bank (Quest: Gwent: Big City Players)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-04",
    "faction": "nilfgaard",
    "group": "Leaders",
    "name": "Emhyr var Emreis: The Relentless",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Draw a card from your opponent’s discard pile.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 3 (vs. Count Tybalt) in Gwent: High Stakes at the Passiflora",
    "missable": {
      "label": "MISSABLE",
      "note": "Save before starting Gwent: High Stakes; losing any match forfeits this Leader card permanently."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-05",
    "faction": "nilfgaard",
    "group": "Leaders",
    "name": "Emhyr var Emreis: Invader of the North",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Restores a random unit from each player’s discard pile to the battlefield.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at The Golden Sturgeon (or Random Reward Pool)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-06",
    "faction": "nilfgaard",
    "group": "Heroes",
    "name": "Letho of Gulet",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Close Combat). Immune to weather, Scorch, and Decoy.",
    "source": "Velen",
    "location": "Velen: Win from the Boatbuilder in Oreton (Quest: Gwent: Velen Players)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-07",
    "faction": "nilfgaard",
    "group": "Heroes",
    "name": "Menno Coehoorn",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero",
      "Medic"
    ],
    "abilityDesc": "Hero Medic (10 Close Combat). Immune to weather/Scorch and revives 1 unit from your discard pile.",
    "source": "Velen",
    "location": "Velen: Win from the Innkeep at Inn at the Crossroads (Quest: Gwent: Playing Innkeeps)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-08",
    "faction": "nilfgaard",
    "group": "Heroes",
    "name": "Morvran Voorhis",
    "strength": 10,
    "row": "Siege",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Siege). Immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Marquise Serenity at the Passiflora (Quest: Gwent: Big City Players)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-09",
    "faction": "nilfgaard",
    "group": "Heroes",
    "name": "Tibor Eggebracht",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Olivier at the Kingfisher Inn (Quest: Gwent: Playing Innkeeps)",
    "missable": {
      "label": "MISSABLE",
      "note": "Must beat Olivier at the Kingfisher Inn BEFORE completing Triss’s quest \"Now or Never\"."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-10",
    "faction": "nilfgaard",
    "group": "Spies & Medics",
    "name": "Vattier de Rideaux",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Spy"
    ],
    "abilityDesc": "Spy (4 Close Combat). Plays onto opponent’s row and draws 2 cards from your deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-11",
    "faction": "nilfgaard",
    "group": "Spies & Medics",
    "name": "Stefan Skellen",
    "strength": 9,
    "row": "Close Combat",
    "abilities": [
      "Spy"
    ],
    "abilityDesc": "Spy (9 Close Combat). Plays onto opponent’s row and draws 2 cards from your deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-12",
    "faction": "nilfgaard",
    "group": "Spies & Medics",
    "name": "Shilard Fitz-Oesterlen",
    "strength": 7,
    "row": "Close Combat",
    "abilities": [
      "Spy"
    ],
    "abilityDesc": "Spy (7 Close Combat). Plays onto opponent’s row and draws 2 cards from your deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-13",
    "faction": "nilfgaard",
    "group": "Spies & Medics",
    "name": "Etolian Auxiliary Archers (Copy 1/2)",
    "strength": 1,
    "row": "Ranged",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (1 Ranged). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Lindenvale",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-14",
    "faction": "nilfgaard",
    "group": "Spies & Medics",
    "name": "Etolian Auxiliary Archers (Copy 2/2)",
    "strength": 1,
    "row": "Ranged",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (1 Ranged). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Velen",
    "location": "Velen: Buy from the rescued Merchant in Claywich",
    "missable": {
      "label": "BUG RISK",
      "note": "Save before freeing the merchant from the bandit camp southeast of Claywich in case the cage key glitches."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-15",
    "faction": "nilfgaard",
    "group": "Spies & Medics",
    "name": "Siege Technician",
    "strength": 0,
    "row": "Siege",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (0 Siege). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-16",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Impera Brigade Guard (Copy 1/4)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (3 Close Combat). Multiplies strength when stacked with matching copies.",
    "source": "Velen",
    "location": "Velen: Buy from the Innkeep at Inn at the Crossroads",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-17",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Impera Brigade Guard (Copy 2/4)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (3 Close Combat). Multiplies strength when stacked with matching copies.",
    "source": "Velen",
    "location": "Velen: Buy from the Quartermaster at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-18",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Impera Brigade Guard (Copy 3/4)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (3 Close Combat). Multiplies strength when stacked with matching copies.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Cunny of the Goose",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-19",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Impera Brigade Guard (Copy 4/4)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (3 Close Combat). Multiplies strength when stacked with matching copies.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Seven Cats Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-20",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Nausicaa Cavalry Rider (Copy 1/3)",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (2 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Innkeep at Inn at the Crossroads",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-21",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Nausicaa Cavalry Rider (Copy 2/3)",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (2 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Quartermaster at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-22",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Nausicaa Cavalry Rider (Copy 3/3)",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (2 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "Velen",
    "location": "Velen: Buy from the Trader at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-23",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Young Emissary (Copy 1/2)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (5 Close Combat). Pairs with Copy 2/2 for 20 base points.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-24",
    "faction": "nilfgaard",
    "group": "Tight Bond Units",
    "name": "Young Emissary (Copy 2/2)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (5 Close Combat). Pairs with Copy 1/2 for 20 base points.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-25",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Black Infantry Archer (Copy 1/2)",
    "strength": 10,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "High-strength Ranged unit (10 strength, non-Hero).",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Lindenvale",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-26",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Black Infantry Archer (Copy 2/2)",
    "strength": 10,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "High-strength Ranged unit (10 strength, non-Hero).",
    "source": "Velen",
    "location": "Velen: Buy from the rescued Merchant in Claywich",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-27",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Heavy Zerrikanian Fire Scorpion",
    "strength": 10,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "High-strength Siege unit (10 strength, non-Hero).",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Lindenvale",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-28",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Zerrikanian Fire Scorpion",
    "strength": 5,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (5 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the Quartermaster at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-29",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Siege Engineer",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the Innkeep at Inn at the Crossroads",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-30",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Cahir Mawr Dyffryn aep Ceallach",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-31",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Fringilla Vigo",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Reward in Zoltan’s side quest \"A Dangerous Game\"",
    "missable": {
      "label": "MISSABLE",
      "note": "Must choose \"Keep the cards\" instead of taking the crowns at the end of A Dangerous Game."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-32",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Assire var Anahid",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-33",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Cynthia",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the Quartermaster at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-34",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Vanhemar",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-35",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Vreemde",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (2 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-36",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Albrich",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the Trader at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-37",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Sweers",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the rescued Merchant in Claywich",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-38",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Puttkammer",
    "strength": 3,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (3 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the rescued Merchant in Claywich",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-39",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Morteisen",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (3 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Midcopse",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-40",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Rainfarn",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "Velen",
    "location": "Velen: Buy from the Merchant in Lindenvale",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "ng-41",
    "faction": "nilfgaard",
    "group": "Standard Units",
    "name": "Rotten Mangonel",
    "strength": 3,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (3 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-01",
    "faction": "scoiatael",
    "group": "Leaders",
    "name": "Francesca Findabair: Pureblood Elf",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Pick a Biting Frost card from your deck and play it instantly.",
    "source": "Random Reward Pool",
    "location": "Default Faction Leader / Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-02",
    "faction": "scoiatael",
    "group": "Leaders",
    "name": "Francesca Findabair: Daisy of the Valley",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Draw an extra card at the beginning of the battle.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-03",
    "faction": "scoiatael",
    "group": "Leaders",
    "name": "Francesca Findabair: The Beautiful",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Doubles the strength of all your Ranged units (unless a Commander’s Horn is present).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Scoia’tael Merchant at camp southwest of Novigrad (Quest: Gwent: Big City Players)",
    "missable": {
      "label": "MISSABLE",
      "note": "Complete Gwent: Big City Players before starting The Battle of Kaer Morhen."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-04",
    "faction": "scoiatael",
    "group": "Leaders",
    "name": "Francesca Findabair: Queen of Dol Blathanna",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power",
      "Scorch"
    ],
    "abilityDesc": "Destroy your enemy’s strongest Close Combat unit(s) if combined enemy Close Combat strength is 10 or more.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 1 (vs. Bernard Tulle) in Gwent: High Stakes at the Passiflora",
    "missable": {
      "label": "MISSABLE",
      "note": "Save before starting Gwent: High Stakes; losing forfeits this Leader card permanently."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-05",
    "faction": "scoiatael",
    "group": "Leaders",
    "name": "Francesca Findabair: Hope of the Aen Seidhe",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power",
      "Agile"
    ],
    "abilityDesc": "Moves Agile units to whichever row maximizes their strength.",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep in Harviken (Faroe) — meditate until 4:00 PM if he is absent",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-06",
    "faction": "scoiatael",
    "group": "Heroes",
    "name": "Eithné",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Zoltan Chivay after \"Broken Flowers\" (Quest: Gwent: Old Pals)",
    "missable": {
      "label": "MISSABLE",
      "note": "Complete Gwent: Old Pals before starting The Battle of Kaer Morhen."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-07",
    "faction": "scoiatael",
    "group": "Heroes",
    "name": "Iorveth",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "Skellige",
    "location": "Skellige: Reward for completing the side quest \"Shock Therapy\" at Gedyneith (Ard Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-08",
    "faction": "scoiatael",
    "group": "Heroes",
    "name": "Saesenthessis",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Vernon Roche at Temerian Partisan Camp (Quest: Gwent: Old Pals)",
    "missable": {
      "label": "MISSABLE",
      "note": "Complete before starting The Battle of Kaer Morhen / Reason of State."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-09",
    "faction": "scoiatael",
    "group": "Heroes",
    "name": "Isengrim Faoiltiarna",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero",
      "Morale Boost"
    ],
    "abilityDesc": "Hero Morale Boost (10 Close Combat). Immune to weather/Scorch and adds +1 to all other units in row.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Reward in Zoltan’s side quest \"A Dangerous Game\"",
    "missable": {
      "label": "MISSABLE",
      "note": "Must choose \"Keep the cards\" instead of taking crowns at the end of A Dangerous Game."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-10",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Havekar Healer (Copy 1/3)",
    "strength": 0,
    "row": "Ranged",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (0 Ranged). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Novigrad & Oxenfurt",
    "location": "Oxenfurt: Buy from Stjepan at The Alchemy Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-11",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Havekar Healer (Copy 2/3)",
    "strength": 0,
    "row": "Ranged",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (0 Ranged). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Cunny of the Goose",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-12",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Havekar Healer (Copy 3/3)",
    "strength": 0,
    "row": "Ranged",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (0 Ranged). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-13",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Havekar Smuggler (Copy 1/3)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (5 Close Combat). Summons all other Havekar Smugglers from hand and deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Oxenfurt: Buy from Stjepan at The Alchemy Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-14",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Havekar Smuggler (Copy 2/3)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (5 Close Combat). Summons all other Havekar Smugglers from hand and deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Seven Cats Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-15",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Havekar Smuggler (Copy 3/3)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (5 Close Combat). Summons all other Havekar Smugglers from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-16",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Dwarven Skirmisher (Copy 1/3)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (3 Close Combat). Summons all other Dwarven Skirmishers from hand and deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Seven Cats Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-17",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Dwarven Skirmisher (Copy 2/3)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (3 Close Combat). Summons all other Dwarven Skirmishers from hand and deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Cunny of the Goose",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-18",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Dwarven Skirmisher (Copy 3/3)",
    "strength": 3,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (3 Close Combat). Summons all other Dwarven Skirmishers from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-19",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Elven Skirmisher (Copy 1/3)",
    "strength": 2,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (2 Ranged). Summons all other Elven Skirmishers from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at Urialla Harbor (An Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-20",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Elven Skirmisher (Copy 2/3)",
    "strength": 2,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (2 Ranged). Summons all other Elven Skirmishers from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at New Port Inn (Kaer Trolde Harbor)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-21",
    "faction": "scoiatael",
    "group": "Medics & Muster Units",
    "name": "Elven Skirmisher (Copy 3/3)",
    "strength": 2,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (2 Ranged). Summons all other Elven Skirmishers from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-22",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Milva",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Morale Boost"
    ],
    "abilityDesc": "Morale Boost (10 Ranged). Adds +1 to all other units in your Ranged row.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 2 in the garden tournament during Triss’s quest \"A Matter of Life and Death\"",
    "missable": {
      "label": "MISSABLE",
      "note": "Only 1 attempt during Triss’s masquerade party—save before entering the garden Gwent tournament."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-23",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Barclay Els",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (6 Close Combat or Ranged).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at The Golden Sturgeon",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-24",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Dol Blathanna Scout (Copy 1/3)",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (6 Close Combat or Ranged).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at The Golden Sturgeon",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-25",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Dol Blathanna Scout (Copy 2/3)",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (6 Close Combat or Ranged).",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at Svorlag Inn (Spikeroog)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-26",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Dol Blathanna Scout (Copy 3/3)",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (6 Close Combat or Ranged).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-27",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Vrihedd Brigade Veteran (Copy 1/2)",
    "strength": 5,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (5 Close Combat or Ranged).",
    "source": "Novigrad & Oxenfurt",
    "location": "Oxenfurt: Buy from Stjepan at The Alchemy Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-28",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Vrihedd Brigade Veteran (Copy 2/2)",
    "strength": 5,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (5 Close Combat or Ranged).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-29",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Yaevinn",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (6 Close Combat or Ranged).",
    "source": "Skellige",
    "location": "Skellige: Win from Sjusta the Tailor in Kaer Trolde Harbor (Quest: Gwent: Skellige Style)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-30",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Filavandrel aén Fidháil",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (6 Close Combat or Ranged).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-31",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Ciaran aep Easnillien",
    "strength": 3,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (3 Close Combat or Ranged).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-32",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Dennis Cranmer",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-33",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Ida Emean aep Sivney",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-34",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Riordain",
    "strength": 1,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (1 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-35",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Toruviel",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-36",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Dol Blathanna Archer",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-37",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Mahakaman Defender (Copy 1/5)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from Marquise Serenity at the Passiflora",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-38",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Mahakaman Defender (Copy 2/5)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Seven Cats Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-39",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Mahakaman Defender (Copy 3/5)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Cunny of the Goose",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-40",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Mahakaman Defender (Copy 4/5)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at New Port Inn (Kaer Trolde Harbor)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-41",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Mahakaman Defender (Copy 5/5)",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at Svorlag Inn (Spikeroog) or Random Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "st-42",
    "faction": "scoiatael",
    "group": "Morale Boost, Agile & Standard Units",
    "name": "Vrihedd Brigade Recruit",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-01",
    "faction": "monsters",
    "group": "Leaders",
    "name": "Eredin: Commander of the Red Riders",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Doubles the strength of all your Close Combat units (unless a Commander’s Horn is present).",
    "source": "Random Reward Pool",
    "location": "Default Faction Leader / Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-02",
    "faction": "monsters",
    "group": "Leaders",
    "name": "Eredin: Bringer of Death",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Restore a card from your discard pile to your hand.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-03",
    "faction": "monsters",
    "group": "Leaders",
    "name": "Eredin: King of the Wild Hunt",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Discard 2 cards and draw 1 card of your choice from your deck.",
    "source": "Skellige",
    "location": "Skellige: Win from Ermion at Gedyneith (Quest: Gwent: Skellige Style)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-04",
    "faction": "monsters",
    "group": "Leaders",
    "name": "Eredin: Destroyer of Worlds",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Pick any weather card from your deck and play it instantly.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 4 (Finals vs. Finneas) in Gwent: High Stakes at the Passiflora",
    "missable": {
      "label": "MISSABLE",
      "note": "Save before starting Gwent: High Stakes; losing forfeits this Leader card permanently."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-05",
    "faction": "monsters",
    "group": "Leaders",
    "name": "Eredin: The Treacherous",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Doubles the strength of all Spy cards (affects both players).",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Harviken / House of Warriors (or Random Reward Pool)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-06",
    "faction": "monsters",
    "group": "Heroes",
    "name": "Imlerith",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Close Combat). Immune to weather, Scorch, and Decoy.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-07",
    "faction": "monsters",
    "group": "Heroes",
    "name": "Leshen",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "Skellige",
    "location": "Skellige: Win from Gremist at Gedyneith (Quest: Gwent: Skellige Style — complete \"Practicum in Advanced Alchemy\" first)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-08",
    "faction": "monsters",
    "group": "Heroes",
    "name": "Draug",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Close Combat). Immune to weather, Scorch, and Decoy.",
    "source": "Skellige",
    "location": "Skellige: Win from Crach an Craite at Kaer Trolde (Quest: Gwent: Skellige Style)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-09",
    "faction": "monsters",
    "group": "Heroes",
    "name": "Kayran",
    "strength": 8,
    "row": "Agile",
    "abilities": [
      "Hero",
      "Morale Boost",
      "Agile"
    ],
    "abilityDesc": "Hero Agile Morale Boost (8 Close Combat or Ranged). Adds +1 to all other units in its row.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-10",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Crone: Weavess",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (6 Close Combat). Summons Brewess and Whispess from hand and deck (18 total points).",
    "source": "Velen",
    "location": "Velen: Win from the Old Sage in Benek (Quest: Gwent: Velen Players)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-11",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Crone: Brewess",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (6 Close Combat). Summons Weavess and Whispess from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-12",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Crone: Whispess",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (6 Close Combat). Summons Weavess and Brewess from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-13",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Vampire: Bruxa",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Vampire units from hand and deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 3 (Finals) in the garden tournament during \"A Matter of Life and Death\"",
    "missable": {
      "label": "MISSABLE",
      "note": "Only 1 attempt during Triss’s masquerade party—save before entering the garden tournament."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-14",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Vampire: Katakan",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (5 Close Combat). Summons all Vampire units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Win from Madman Lugos at Kaer Muire (Quest: Gwent: Skellige Style)",
    "missable": {
      "label": "MISSABLE",
      "note": "Beat Madman Lugos before advancing The Battle of Kaer Morhen / The Sunstone."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-15",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Vampire: Ekimmara",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Vampire units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep at Urialla Harbor (An Skellig) or Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-16",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Vampire: Fleder",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Vampire units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from House of Warriors Inn (Larvik) or Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-17",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Vampire: Garkain",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Vampire units from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool / Skellige Innkeeps",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-18",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Arachas (Copy 1/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Arachas and Arachas Behemoth units.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep at New Port Inn (Kaer Trolde Harbor)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-19",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Arachas (Copy 2/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Arachas and Arachas Behemoth units.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep at Urialla Harbor (An Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-20",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Arachas (Copy 3/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Close Combat). Summons all Arachas and Arachas Behemoth units.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Harviken (Faroe) or Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-21",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Arachas Behemoth",
    "strength": 6,
    "row": "Siege",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (6 Siege). Summons all Arachas units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Urialla Harbor (An Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-22",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Ghoul (Copy 1/3)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (1 Close Combat). Summons all Ghoul units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Arinbjorn (Ard Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-23",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Ghoul (Copy 2/3)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (1 Close Combat). Summons all Ghoul units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Svorlag (Spikeroog)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-24",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Ghoul (Copy 3/3)",
    "strength": 1,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (1 Close Combat). Summons all Ghoul units from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-25",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Nekker (Copy 1/3)",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (2 Close Combat). Summons all Nekker units from hand and deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad / Kaer Morhen: Win from Lambert (Quest: Gwent: Old Pals)",
    "missable": {
      "label": "MISSABLE",
      "note": "Play Lambert at Nowhere Inn during \"Following the Thread\" or at Kaer Morhen before starting The Battle of Kaer Morhen."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-26",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Nekker (Copy 2/3)",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (2 Close Combat). Summons all Nekker units from hand and deck.",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Harviken (Faroe) or Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-27",
    "faction": "monsters",
    "group": "Muster Swarms",
    "name": "Nekker (Copy 3/3)",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (2 Close Combat). Summons all Nekker units from hand and deck.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-28",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Toad",
    "strength": 7,
    "row": "Ranged",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "Scorch Ranged (7 Ranged). Destroys enemy’s strongest Ranged unit(s) if enemy Ranged total is 10+.",
    "source": "Skellige",
    "location": "Skellige Innkeep / Random Reward Pool",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-29",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Fiend",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (6 strength).",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Arinbjorn (Ard Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-30",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Earth Elemental",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-31",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Fire Elemental",
    "strength": 6,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (6 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-32",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Ice Giant",
    "strength": 5,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-33",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Forktail",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-34",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Frightener",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-35",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Werewolf",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-36",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Griffin",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-37",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Plague Maiden",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-38",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Grave Hag",
    "strength": 5,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (5 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-39",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Water Hag",
    "strength": 4,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-40",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Botchling",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-41",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Foglet",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (2 strength).",
    "source": "Skellige",
    "location": "Skellige: Buy from Innkeep in Svorlag (Spikeroog)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-42",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Harpy",
    "strength": 2,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (2 Close Combat or Ranged).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-43",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Celaeno Harpy",
    "strength": 2,
    "row": "Agile",
    "abilities": [
      "Agile"
    ],
    "abilityDesc": "Agile (2 Close Combat or Ranged).",
    "source": "Skellige",
    "location": "Skellige: Buy from House of Warriors Inn (Larvik, Hindarsfjall)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-44",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Gargoyle",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-45",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Wyvern",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-46",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Cockatrice",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "mo-47",
    "faction": "monsters",
    "group": "Scorch, Agile & Standard Units",
    "name": "Endrega",
    "strength": 2,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (2 strength).",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-01",
    "faction": "neutral",
    "group": "Neutral Heroes",
    "name": "Geralt of Rivia",
    "strength": 15,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Neutral Hero (15 Close Combat). Fits in any deck; immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Thaler at Seven Cats Inn (Quest: Gwent: Old Pals — unlocks after \"A Deadly Plot\")",
    "missable": {
      "label": "MISSABLE",
      "note": "Complete Gwent: Old Pals before starting The Battle of Kaer Morhen / Reason of State."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-02",
    "faction": "neutral",
    "group": "Neutral Heroes",
    "name": "Cirilla Fiona Elen Riannon",
    "strength": 15,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Neutral Hero (15 Close Combat). Fits in any deck; immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Scoia’tael Merchant southwest of Novigrad (Quest: Gwent: Big City Players)",
    "missable": {
      "label": "MISSABLE",
      "note": "Complete Gwent: Big City Players before starting The Battle of Kaer Morhen."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-03",
    "faction": "neutral",
    "group": "Neutral Heroes",
    "name": "Yennefer of Vengerberg",
    "strength": 7,
    "row": "Ranged",
    "abilities": [
      "Hero",
      "Medic"
    ],
    "abilityDesc": "Neutral Hero Medic (7 Ranged). Fits in any deck; immune to weather/Scorch and revives 1 unit.",
    "source": "Novigrad & Oxenfurt",
    "location": "Oxenfurt: Win from Stjepan at The Alchemy Inn (Quest: Gwent: Playing Innkeeps)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-04",
    "faction": "neutral",
    "group": "Neutral Heroes",
    "name": "Triss Merigold",
    "strength": 7,
    "row": "Close Combat",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Neutral Hero (7 Close Combat). Fits in any deck; immune to weather, Scorch, and Decoy.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad / Kaer Morhen: Win from Lambert (Quest: Gwent: Old Pals)",
    "missable": {
      "label": "MISSABLE",
      "note": "Play Lambert during \"Following the Thread\" or at Kaer Morhen before starting The Battle of Kaer Morhen."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-05",
    "faction": "neutral",
    "group": "Neutral Heroes",
    "name": "Dandelion",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Hero",
      "Commander's Horn"
    ],
    "abilityDesc": "Neutral Hero Commander’s Horn (2 Close Combat). Doubles strength of all non-Hero units on your Close Combat row.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win Match 1 in the garden tournament during Triss’s quest \"A Matter of Life and Death\"",
    "missable": {
      "label": "MISSABLE",
      "note": "Only 1 attempt during Triss’s masquerade party—save before entering the garden tournament."
    },
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-06",
    "faction": "neutral",
    "group": "Neutral Heroes",
    "name": "Mysterious Elf (Avallac'h)",
    "strength": 0,
    "row": "Close Combat",
    "abilities": [
      "Hero",
      "Spy"
    ],
    "abilityDesc": "Neutral Hero Spy (0 Close Combat). Gives opponent 0 points, draws 2 cards, and cannot be Decoyed or revived.",
    "source": "Skellige",
    "location": "Skellige: Win from Gremist at Gedyneith (Quest: Gwent: Skellige Style — complete \"Practicum in Advanced Alchemy\" first)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-07",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Villentretenmerth",
    "strength": 7,
    "row": "Close Combat",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "Neutral Scorch Close Combat (7 Close Combat). Destroys enemy’s strongest Close Combat unit(s) if enemy front row is 10+.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-08",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Vesemir",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Neutral Close Combat unit (6 strength). Fits in any faction deck.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Win from Vimme Vivaldi at Hierarch Square bank (Quest: Gwent: Big City Players)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-09",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Zoltan Chivay",
    "strength": 5,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Neutral Close Combat unit (5 strength). Fits in any faction deck.",
    "source": "White Orchard & Vizima",
    "location": "White Orchard: Win from Aldert Geert at the tavern (or loot beneath Hanged Man’s Tree in Velen if missed)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-10",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Olgierd von Everec",
    "strength": 6,
    "row": "Agile",
    "abilities": [
      "Agile",
      "Morale Boost"
    ],
    "abilityDesc": "DLC Neutral Agile Morale Boost (6 Close Combat or Ranged). Adds +1 to all other units in its row.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Win from Olgierd at The Alchemy Inn in Oxenfurt",
    "missable": {
      "label": "DLC MISSABLE",
      "note": "Play Olgierd at The Alchemy Inn before finishing the Hearts of Stone main questline."
    },
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-10b",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Schirrú",
    "strength": 8,
    "row": "Siege",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "DLC Neutral Scorch Siege (8 Siege). Destroys enemy’s strongest Siege unit(s) if enemy Siege row is 10+.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Win from the Ofieri Merchant at Upper Mill",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-10c",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Toad Prince",
    "strength": 7,
    "row": "Ranged",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "DLC Neutral Scorch Ranged (7 Ranged). Destroys enemy’s strongest Ranged unit(s) if enemy Ranged row is 10+.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Win from Shani at her clinic in Oxenfurt",
    "missable": {
      "label": "DLC MISSABLE",
      "note": "Play Shani at her Oxenfurt clinic before completing the Hearts of Stone main questline (or loot from her table afterward)."
    },
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-11",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Cow",
    "strength": 0,
    "row": "Ranged",
    "abilities": [
      "Avenger"
    ],
    "abilityDesc": "DLC Avenger (0 Ranged). Spawns an 8-strength Bovine Defense Force unit at the start of the next round.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Loot from the upper barn loft in Brunwich (northeast of Novigrad)",
    "missable": {
      "label": "DLC MISSABLE",
      "note": "Loot from the upper barn loft in Brunwich during or after the wedding party in \"Dead Man’s Party\"."
    },
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-12",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Gaunter O'Dimm",
    "strength": 2,
    "row": "Siege",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "DLC Muster (2 Siege). Summons all Gaunter O'Dimm: Darkness cards from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Buy from the Ofieri Merchant at Upper Mill",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-13",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Gaunter O'Dimm: Darkness (Copy 1/3)",
    "strength": 4,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "DLC Muster (4 Ranged). Summons all other Gaunter O'Dimm: Darkness copies from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Buy from the Ofieri Merchant at Upper Mill",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-14",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Gaunter O'Dimm: Darkness (Copy 2/3)",
    "strength": 4,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "DLC Muster (4 Ranged). Summons all other Gaunter O'Dimm: Darkness copies from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Buy from the Innkeep at The Alchemy Inn in Oxenfurt",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-15",
    "faction": "neutral",
    "group": "Neutral & DLC Units",
    "name": "Gaunter O'Dimm: Darkness (Copy 3/3)",
    "strength": 4,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "DLC Muster (4 Ranged). Summons all other Gaunter O'Dimm: Darkness copies from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "DLC (Hearts of Stone): Buy from the Merchant in Carsten (northeast of Novigrad)",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "nu-16",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Decoy (Copy 1/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Special"
    ],
    "abilityDesc": "Swap with a non-Hero card on your battlefield to return it to your hand (essential for reusing Spies and Medics).",
    "source": "White Orchard & Vizima",
    "location": "White Orchard: Buy from Elsa at the tavern or Bram (merchant at Woesong Bridge)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-17",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Decoy (Copy 2/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Special"
    ],
    "abilityDesc": "Swap with a non-Hero card on your battlefield to return it to your hand.",
    "source": "Velen",
    "location": "Velen: Buy from the Quartermaster at Crow’s Perch",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-18",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Decoy (Copy 3/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Special"
    ],
    "abilityDesc": "Swap with a non-Hero card on your battlefield to return it to your hand.",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Seven Cats Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-19",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Commander's Horn (Copy 1/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Commander's Horn"
    ],
    "abilityDesc": "Doubles the strength of all non-Hero units in that row (limit 1 per row).",
    "source": "Velen",
    "location": "Velen: Buy from the Innkeep at Inn at the Crossroads",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-20",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Commander's Horn (Copy 2/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Commander's Horn"
    ],
    "abilityDesc": "Doubles the strength of all non-Hero units in that row (limit 1 per row).",
    "source": "Novigrad & Oxenfurt",
    "location": "Oxenfurt: Buy from Stjepan at The Alchemy Inn",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-21",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Commander's Horn (Copy 3/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Commander's Horn"
    ],
    "abilityDesc": "Doubles the strength of all non-Hero units in that row (limit 1 per row).",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at New Port Inn (Kaer Trolde Harbor)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-22",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Scorch (Copy 1/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "Destroys the highest-strength non-Hero unit(s) on the entire battlefield (affects both players).",
    "source": "Novigrad & Oxenfurt",
    "location": "Novigrad: Buy from the Innkeep at Cunny of the Goose",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-23",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Scorch (Copy 2/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "Destroys the highest-strength non-Hero unit(s) on the entire battlefield (affects both players).",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at Urialla Harbor (An Skellig)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-24",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Scorch (Copy 3/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "Destroys the highest-strength non-Hero unit(s) on the entire battlefield (affects both players).",
    "source": "Skellige",
    "location": "Skellige: Buy from the Innkeep at Svorlag Inn (Spikeroog)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-25",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Biting Frost (Copy 1/4)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Close Combat units to 1 for both players.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-26",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Biting Frost (Copy 2/4)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Close Combat units to 1 for both players.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-27",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Biting Frost (Copy 3/4)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Close Combat units to 1 for both players.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-27b",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Biting Frost (Copy 4/4)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Close Combat units to 1 for both players.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-28",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Impenetrable Fog (Copy 1/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Ranged units to 1 for both players.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-29",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Impenetrable Fog (Copy 2/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Ranged units to 1 for both players.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-30",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Impenetrable Fog (Copy 3/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Ranged units to 1 for both players.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-31",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Torrential Rain (Copy 1/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Siege units to 1 for both players.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-32",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Torrential Rain (Copy 2/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Siege units to 1 for both players.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-33",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Torrential Rain (Copy 3/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Sets the base strength of all non-Hero Siege units to 1 for both players.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "nu-34",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Clear Weather (Copy 1/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Removes all Weather cards (Frost, Fog, Rain, Skellige Storm) currently in play.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-35",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Clear Weather (Copy 2/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Removes all Weather cards currently in play.",
    "source": "Starter Deck",
    "location": "Starter Deck (Owned automatically at the start of the game)",
    "starter": true,
    "isDlc": false
  },
  {
    "id": "nu-36",
    "faction": "neutral",
    "group": "Special & Weather Cards",
    "name": "Clear Weather (Copy 3/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Removes all Weather cards currently in play.",
    "source": "Random Reward Pool",
    "location": "Random Reward Pool (win from everyday merchants, blacksmiths, armorers, or herbalists)",
    "starter": false,
    "isDlc": false
  },
  {
    "id": "sk-01",
    "faction": "skellige",
    "group": "Leaders",
    "name": "Crach an Craite",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Shuffles all cards from each player’s discard pile back into their respective decks.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck at The Cockatrice Inn (\"Gwent: To Everything - Turn, Turn, Tournament!\")",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-02",
    "faction": "skellige",
    "group": "Leaders",
    "name": "King Bran",
    "strength": "Leader",
    "row": "Leader",
    "abilities": [
      "Leader Power"
    ],
    "abilityDesc": "Units only lose half their strength in bad weather conditions.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from the Skellige Deck creator / Toussaint tournament questline",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-03",
    "faction": "skellige",
    "group": "Heroes",
    "name": "Cerys",
    "strength": 10,
    "row": "Close Combat",
    "abilities": [
      "Hero",
      "Muster"
    ],
    "abilityDesc": "Hero Muster (10 Close Combat). Immune to weather/Scorch and summons all Clan Drummond Shieldmaidens.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players (\"Gwent: Never Fear, Skellige’s Here\")",
    "missable": {
      "label": "DLC QUEST LOCK",
      "note": "Complete \"Gwent: Never Fear, Skellige’s Here\" before entering the final tournament or triggering the Beauclair endgame."
    },
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-04",
    "faction": "skellige",
    "group": "Heroes",
    "name": "Hjalmar",
    "strength": 10,
    "row": "Ranged",
    "abilities": [
      "Hero"
    ],
    "abilityDesc": "Hero unit (10 Ranged). Immune to weather, Scorch, and Decoy.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players (\"Gwent: Never Fear, Skellige’s Here\")",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-05",
    "faction": "skellige",
    "group": "Heroes",
    "name": "Ermion",
    "strength": 8,
    "row": "Ranged",
    "abilities": [
      "Hero",
      "Mardroeme"
    ],
    "abilityDesc": "Hero Mardroeme (8 Ranged). Immune to weather/Scorch and transforms Berserkers in its row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players (\"Gwent: Never Fear, Skellige’s Here\")",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-06",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Birna Bran",
    "strength": 2,
    "row": "Close Combat",
    "abilities": [
      "Medic"
    ],
    "abilityDesc": "Medic (2 Close Combat). Revives 1 non-Hero unit from your discard pile immediately.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-07",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Draig Bon-Dhu",
    "strength": 2,
    "row": "Siege",
    "abilities": [
      "Commander's Horn"
    ],
    "abilityDesc": "Commander’s Horn unit (2 Siege). Doubles strength of all non-Hero units in your Siege row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-08",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Olaf",
    "strength": 12,
    "row": "Agile",
    "abilities": [
      "Agile",
      "Morale Boost"
    ],
    "abilityDesc": "Agile Morale Boost (12 Close Combat or Ranged). Adds +1 to all other units in its row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-09",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan Dimun Pirate",
    "strength": 6,
    "row": "Ranged",
    "abilities": [
      "Scorch"
    ],
    "abilityDesc": "Scorch (6 Ranged). Destroys strongest non-Hero unit(s) on the battlefield.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-10",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Kambi",
    "strength": 0,
    "row": "Close Combat",
    "abilities": [
      "Avenger"
    ],
    "abilityDesc": "Avenger (0 Close Combat). Summons an 11-strength Hemdall Hero unit at the start of the next round.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-11",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan Drummond Shieldmaiden (Copy 1/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (4 Close Combat). Also summoned directly from deck by Cerys.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-12",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan Drummond Shieldmaiden (Copy 2/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (4 Close Combat). Also summoned directly from deck by Cerys.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-13",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan Drummond Shieldmaiden (Copy 3/3)",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (4 Close Combat). Also summoned directly from deck by Cerys.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-14",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan an Craite Warrior (Copy 1/3)",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (6 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-15",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan an Craite Warrior (Copy 2/3)",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (6 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-16",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Clan an Craite Warrior (Copy 3/3)",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (6 Close Combat). Doubles strength for each matching copy on the row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-17",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "War Longship (Copy 1/3)",
    "strength": 6,
    "row": "Siege",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (6 Siege). Doubles strength for each matching copy on the row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-18",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "War Longship (Copy 2/3)",
    "strength": 6,
    "row": "Siege",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (6 Siege). Doubles strength for each matching copy on the row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-19",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "War Longship (Copy 3/3)",
    "strength": 6,
    "row": "Siege",
    "abilities": [
      "Tight Bond"
    ],
    "abilityDesc": "Tight Bond (6 Siege). Doubles strength for each matching copy on the row.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-20",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Light Longship (Copy 1/3)",
    "strength": 4,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Ranged). Summons all Light Longships from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-21",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Light Longship (Copy 2/3)",
    "strength": 4,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Ranged). Summons all Light Longships from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-22",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Light Longship (Copy 3/3)",
    "strength": 4,
    "row": "Ranged",
    "abilities": [
      "Muster"
    ],
    "abilityDesc": "Muster (4 Ranged). Summons all Light Longships from hand and deck.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-23",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Berserker",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [
      "Berserker"
    ],
    "abilityDesc": "Berserker (4 Close Combat). Transforms into a 14-strength Transformed Vildkaarl when Mardroeme is played.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-24",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Young Berserker (Copy 1/3)",
    "strength": 2,
    "row": "Ranged",
    "abilities": [
      "Berserker"
    ],
    "abilityDesc": "Berserker (2 Ranged). Transforms into an 8-strength Transformed Young Vildkaarl (Tight Bond) when Mardroeme is played.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-25",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Young Berserker (Copy 2/3)",
    "strength": 2,
    "row": "Ranged",
    "abilities": [
      "Berserker"
    ],
    "abilityDesc": "Berserker (2 Ranged). Transforms into an 8-strength Transformed Young Vildkaarl (Tight Bond) when Mardroeme is played.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-26",
    "faction": "skellige",
    "group": "Support, Berserkers & Tight Bond",
    "name": "Young Berserker (Copy 3/3)",
    "strength": 2,
    "row": "Ranged",
    "abilities": [
      "Berserker"
    ],
    "abilityDesc": "Berserker (2 Ranged). Transforms into an 8-strength Transformed Young Vildkaarl (Tight Bond) when Mardroeme is played.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-27",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Clan Brokvar Archer (Copy 1/3)",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-28",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Clan Brokvar Archer (Copy 2/3)",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-29",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Clan Brokvar Archer (Copy 3/3)",
    "strength": 6,
    "row": "Ranged",
    "abilities": [],
    "abilityDesc": "Standard Ranged unit (6 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-30",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Madman Lugos",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (6 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-31",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Blueboy Lugos",
    "strength": 6,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (6 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-32",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Clan Tordarroch Armorsmith",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-33",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Clan Heymaey Skald",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-34",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Svanrige",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-35",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Udalryk",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-36",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Donar an Hindar",
    "strength": 4,
    "row": "Close Combat",
    "abilities": [],
    "abilityDesc": "Standard Close Combat unit (4 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-37",
    "faction": "skellige",
    "group": "Standard Units",
    "name": "Holger Blackhand",
    "strength": 4,
    "row": "Siege",
    "abilities": [],
    "abilityDesc": "Standard Siege unit (4 strength).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-38",
    "faction": "skellige",
    "group": "Specials & Weather",
    "name": "Mardroeme (Copy 1/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Mardroeme"
    ],
    "abilityDesc": "Transforms all Berserker units in the chosen row into powerful Vildkaarl bears.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-39",
    "faction": "skellige",
    "group": "Specials & Weather",
    "name": "Mardroeme (Copy 2/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Mardroeme"
    ],
    "abilityDesc": "Transforms all Berserker units in the chosen row into powerful Vildkaarl bears.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-40",
    "faction": "skellige",
    "group": "Specials & Weather",
    "name": "Mardroeme (Copy 3/3)",
    "strength": "Special",
    "row": "Special",
    "abilities": [
      "Mardroeme"
    ],
    "abilityDesc": "Transforms all Berserker units in the chosen row into powerful Vildkaarl bears.",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-41",
    "faction": "skellige",
    "group": "Specials & Weather",
    "name": "Skellige Storm (Copy 1/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Combines Impenetrable Fog and Torrential Rain (reduces both Ranged and Siege rows to 1).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Received in Starter Skellige Deck / Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-42",
    "faction": "skellige",
    "group": "Specials & Weather",
    "name": "Skellige Storm (Copy 2/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Combines Impenetrable Fog and Torrential Rain (reduces both Ranged and Siege rows to 1).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  },
  {
    "id": "sk-43",
    "faction": "skellige",
    "group": "Specials & Weather",
    "name": "Skellige Storm (Copy 3/3)",
    "strength": "Weather",
    "row": "Weather",
    "abilities": [
      "Weather"
    ],
    "abilityDesc": "Combines Impenetrable Fog and Torrential Rain (reduces both Ranged and Siege rows to 1).",
    "source": "DLC (HoS / B&W)",
    "location": "Toussaint: Win from one of the 19 marked Toussaint Gwent players",
    "starter": false,
    "isDlc": true
  }
];

export const FACTIONS = [
  {
    "id": "northern",
    "name": "Northern Realms",
    "short": "Northern Realms",
    "icon": "⚜️",
    "accent": "blue",
    "dlc": false
  },
  {
    "id": "nilfgaard",
    "name": "Nilfgaardian Empire",
    "short": "Nilfgaard",
    "icon": "☀️",
    "accent": "gold",
    "dlc": false
  },
  {
    "id": "scoiatael",
    "name": "Scoia'tael",
    "short": "Scoia'tael",
    "icon": "🐿️",
    "accent": "emerald",
    "dlc": false
  },
  {
    "id": "monsters",
    "name": "Monsters",
    "short": "Monsters",
    "icon": "👹",
    "accent": "crimson",
    "dlc": false
  },
  {
    "id": "neutral",
    "name": "Neutral & Specials",
    "short": "Neutral & Specials",
    "icon": "🃏",
    "accent": "amber",
    "dlc": false
  },
  {
    "id": "skellige",
    "name": "Skellige (B&W DLC)",
    "short": "Skellige DLC",
    "icon": "⛵",
    "accent": "teal",
    "dlc": true
  }
];

export const OILS = [
  {
    "id": "necrophage",
    "name": "Necrophage Oil",
    "sword": "Silver Sword",
    "priority": true,
    "startingKnown": true,
    "targetGroup": "Necrophages",
    "enemies": "Drowners, Ghouls, Alghouls, Rotfiends, Foglets, Water Hags, Grave Hags, Devourers",
    "whyPriority": "Covers over half of Velen’s swamps, riverbanks, and monster nests.",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Known automatically at the start of the game (also sold by Tomira & The Pellar).",
        "ingredients": [
          "1× Dog Tallow",
          "4× Blowball"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Sold by The Pellar (Velen), Herbalist’s Hut (NE of Oxenfurt), or found in random alchemy chests.",
        "ingredients": [
          "1× Necrophage Oil",
          "4× Bear Fat",
          "1× Arenaria",
          "1× Blowball",
          "1× Cortinarius",
          "1× Pringrape",
          "1× Rotfiend Blood"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Loot from chest inside the elven ruins east of Byways (SW Velen) or high-tier alchemy chests.",
        "ingredients": [
          "1× Enhanced Necrophage Oil",
          "5× Alchemy Paste",
          "1× Arenaria",
          "1× Beggartick Blossoms",
          "1× Devourer's Blood",
          "1× Hydragenum",
          "1× Pringrape"
        ]
      }
    }
  },
  {
    "id": "hanged-mans",
    "name": "Hanged Man's Venom",
    "sword": "Steel Sword",
    "priority": true,
    "startingKnown": false,
    "targetGroup": "Humans & Nonhumans",
    "enemies": "Bandits, Deserters, Pirates, Cannibals, Witch Hunters, Fallen Knights",
    "whyPriority": "The ONLY Steel Sword oil for humans—gives a permanent damage boost in every human fight.",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Loot from tinderbox/chest in Keira Metz’s cellar (near Midcopse) or buy from Tomira / The Pellar.",
        "ingredients": [
          "1× Dog Tallow",
          "4× Arenaria"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Sold by Herbalist’s Hut (NE of Oxenfurt), Gremist (Skellige), or found in random alchemy chests.",
        "ingredients": [
          "1× Hanged Man's Venom",
          "1× Bear Fat",
          "1× Arenaria",
          "1× Fool's Parsley Leaves",
          "1× Han Fiber",
          "1× Mandrake Root",
          "1× Nekker Eye"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Aeramas’ Abandoned Manor (behind illusion wall, east of Oxenfurt), chest inside Crow’s Perch, or sunken ship south of Condyle.",
        "ingredients": [
          "1× Enhanced Hanged Man's Venom",
          "1× Alchemy Paste",
          "1× Bloodmoss",
          "1× Devourer's Blood",
          "1× Fool's Parsley Leaves",
          "1× Green Mold",
          "1× Quebrith"
        ]
      }
    }
  },
  {
    "id": "specter",
    "name": "Specter Oil",
    "sword": "Silver Sword",
    "priority": true,
    "startingKnown": true,
    "targetGroup": "Specters",
    "enemies": "Wraiths, Noonwraiths, Nightwraiths, Hym, Barghests",
    "whyPriority": "Essential alongside Yrden for early Velen Wraith contracts, crypts, and Places of Power.",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Known automatically at the start of the game.",
        "ingredients": [
          "1× Bear Fat",
          "4× Arenaria"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Sold by The Pellar (Velen), Herbalist’s Hut (NE of Oxenfurt), or found in random alchemy chests.",
        "ingredients": [
          "1× Specter Oil",
          "1× Bear Fat",
          "1× Arenaria",
          "1× Essence of Wraith",
          "1× Mistletoe",
          "1× Wolf's Liver"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Guarded Treasure chest NE of Ruined Watchtower (Kaer Morhen) or high-tier alchemy chests.",
        "ingredients": [
          "1× Enhanced Specter Oil",
          "1× Alchemy Paste",
          "1× Ergot Seeds",
          "1× Essence of Wraith",
          "1× Longrube",
          "1× Mistletoe",
          "1× Rebis"
        ]
      }
    }
  },
  {
    "id": "cursed",
    "name": "Cursed Oil",
    "sword": "Silver Sword",
    "priority": true,
    "startingKnown": false,
    "targetGroup": "Cursed Ones",
    "enemies": "Werewolves, Botchlings, Berserkers, Ulfhedinn, Archespores",
    "whyPriority": "Critical for early Velen Werewolf fights (such as Wild at Heart) to out-damage their rapid regeneration.",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Tomira in White Orchard (after helping Lena in On Death’s Bed) or The Pellar (Velen).",
        "ingredients": [
          "1× Dog Tallow",
          "4× Wolfsbane"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Herbalist’s Hut (NE of Oxenfurt) or Gremist (Gedyneith, Ard Skellig).",
        "ingredients": [
          "1× Cursed Oil",
          "1× Bear Fat",
          "1× Balisse Fruit",
          "1× Ekimmara Hide",
          "1× Puffball",
          "1× Wolf's Liver",
          "1× Wolfsbane"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Chest in Novigrad sewers (during Triss’s quest Now or Never) or Perfumery (Beauclair, Toussaint).",
        "ingredients": [
          "1× Enhanced Cursed Oil",
          "1× Alchemy Paste",
          "1× Cave Troll Liver",
          "1× Ekimmara Hide",
          "1× Mistletoe",
          "1× Rubedo",
          "1× Wolfsbane"
        ]
      }
    }
  },
  {
    "id": "beast",
    "name": "Beast Oil",
    "sword": "Steel Sword",
    "priority": true,
    "startingKnown": true,
    "targetGroup": "Beasts",
    "enemies": "Wolves, Wild Dogs, Bears, Wild Boars, Panthers",
    "whyPriority": "Already known at game start; speeds up clearing Velen’s frequent wolf packs and bears.",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Known automatically at the start of the game (also sold by Keira Metz & Jonna).",
        "ingredients": [
          "1× Dog Tallow",
          "1× Wolf's Liver"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Shopkeeper in Electors’ Square (Novigrad) or Gremist (Gedyneith, Ard Skellig).",
        "ingredients": [
          "1× Beast Oil",
          "5× Bear Fat",
          "1× Bear Hide",
          "1× Bison Grass",
          "1× Celandine",
          "1× Puffball"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Chest on small islet between Fyke Isle, Frischlow, and Byways (southern Velen).",
        "ingredients": [
          "1× Enhanced Beast Oil",
          "1× Alchemy Paste",
          "1× Bison Grass",
          "1× Celandine",
          "1× Cockatrice Stomach",
          "1× Puffball",
          "1× Rubedo"
        ]
      }
    }
  },
  {
    "id": "draconid",
    "name": "Draconid Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Draconids",
    "enemies": "Cockatrices (The Shrieker), Forktails, Wyverns, Basilisks, Slyzards",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (Midcopse, Velen) or loot inside the elven mage’s lab during Wandering in the Dark.",
        "ingredients": [
          "1× Dog Tallow",
          "4× Ergot Seeds"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Jonna (Rannvaig, Skellige), or loot in Novigrad canal / mage lab beneath Temple Isle.",
        "ingredients": [
          "1× Draconid Oil",
          "1× Bear Fat",
          "1× Arenaria",
          "1× Bryonia",
          "1× Cockatrice Stomach",
          "1× Moleyarrow",
          "1× Nekker Warrior's Liver"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Hidden illusion chamber inside Monster Den far NE of Oxenfurt (after defeating the Golem) or high-tier chests.",
        "ingredients": [
          "1× Enhanced Draconid Oil",
          "1× Alchemy Paste",
          "1× Albedo",
          "1× Bryonia",
          "1× Cockatrice Stomach",
          "1× Nekker Warrior's Liver",
          "1× Nostrix"
        ]
      }
    }
  },
  {
    "id": "elementa",
    "name": "Elementa Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Elementa",
    "enemies": "Earth, Fire & Ice Elementals, Golems, Gargoyles, Wild Hunt Hounds",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (northeast of Midcopse, Velen).",
        "ingredients": [
          "1× Dog Tallow",
          "4× Puffball"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Shopkeeper in Electors’ Square (Novigrad).",
        "ingredients": [
          "1× Elementa Oil",
          "1× Bear Fat",
          "1× Allspice",
          "1× Buckthorn",
          "1× Honeysuckle",
          "1× Moleyarrow",
          "1× Puffball"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Chest near the door inside Crach an Craite’s room at Kaer Trolde (Ard Skellig).",
        "ingredients": [
          "1× Enhanced Elementa Oil",
          "1× Alchemy Paste",
          "1× Albedo",
          "1× Allspice",
          "1× Essence of Wraith",
          "1× Honeysuckle",
          "1× Nostrix"
        ]
      }
    }
  },
  {
    "id": "hybrid",
    "name": "Hybrid Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Hybrids",
    "enemies": "Griffins, Harpies, Sirens, Ekhidnas, Erynias, Succubi",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (Midcopse, Velen) or The Pellar (west of Blackbough).",
        "ingredients": [
          "1× Dog Tallow",
          "4× White Myrtle Petals"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Sold by Herbalist’s Hut (NE of Oxenfurt), Gremist (Skellige), or found in random alchemy chests.",
        "ingredients": [
          "1× Hybrid Oil",
          "1× Bear Fat",
          "1× Bryonia",
          "1× Erynia Eye",
          "1× Ginatia Petals",
          "1× Hornwort",
          "1× White Myrtle Petals"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Wastrel Manor cellar during side quest \"A Greedy God\" (SW of Crow’s Perch) or Clan Tordarroch Forge on Undvik.",
        "ingredients": [
          "1× Enhanced Hybrid Oil",
          "1× Alchemy Paste",
          "1× Albedo",
          "1× Bison Grass",
          "1× Erynia Eye",
          "1× Ginatia Petals",
          "1× White Myrtle Petals"
        ]
      }
    }
  },
  {
    "id": "insectoid",
    "name": "Insectoid Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Insectoids",
    "enemies": "Endregas, Arachasae, Kikimores, Giant Centipedes",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (Midcopse, Velen) or The Pellar (west of Blackbough).",
        "ingredients": [
          "1× Bear Fat",
          "4× Ranogrin"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Gremist at Gedyneith (Ard Skellig).",
        "ingredients": [
          "1× Insectoid Oil",
          "1× Bear Fat",
          "1× Endrega Heart",
          "1× Honeysuckle",
          "1× Hornwort",
          "1× Puffball",
          "1× Ranogrin"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "Buy from Jonna (Rannvaig, Skellige), Perfumery (Beauclair), or high-tier alchemy chests.",
        "ingredients": [
          "1× Enhanced Insectoid Oil",
          "1× Alchemy Paste",
          "1× Bloodmoss",
          "1× Endrega Heart",
          "1× Hornwort",
          "1× Hydragenum",
          "1× Puffball"
        ]
      }
    }
  },
  {
    "id": "ogroid",
    "name": "Ogroid Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Ogroids",
    "enemies": "Nekkers, Rock Trolls, Ice Trolls, Cyclopes, Ice Giants",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (Midcopse, Velen) or Jonna in Rannvaig (Skellige — buy before completing The Nithing).",
        "ingredients": [
          "1× Dog Tallow",
          "4× Ginatia Petals"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Gremist at Gedyneith (Ard Skellig).",
        "ingredients": [
          "1× Ogroid Oil",
          "1× Bear Fat",
          "1× Cave Troll Liver",
          "1× Ginatia Petals",
          "1× Longrube",
          "1× Ranogrin",
          "1× Ribleaf"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "High-tier alchemy chests (Skellige smuggler caches / monster dens) or Perfumery (Beauclair).",
        "ingredients": [
          "1× Enhanced Ogroid Oil",
          "2× Alchemy Paste",
          "1× Aether",
          "1× Arenaria",
          "1× Cave Troll Liver",
          "1× Ranogrin",
          "1× Ribleaf"
        ]
      }
    }
  },
  {
    "id": "relict",
    "name": "Relict Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Relicts",
    "enemies": "Leshens, Fiends, Chorts, Crones, Sylvans, Shaelmaars",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (Midcopse, Velen) or The Pellar (west of Blackbough).",
        "ingredients": [
          "1× Dog Tallow",
          "4× Mistletoe"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Gremist at Gedyneith (Ard Skellig).",
        "ingredients": [
          "1× Relict Oil",
          "1× Bear Fat",
          "1× Beggartick Blossoms",
          "1× Cave Troll Liver",
          "1× Green Mold",
          "1× Hop Umbels",
          "1× Water Hag Tooth"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "High-tier alchemy chests (Skellige / Kaer Morhen) or Perfumery (Beauclair).",
        "ingredients": [
          "1× Enhanced Relict Oil",
          "4× Alchemy Paste",
          "1× Beggartick Blossoms",
          "1× Devourer's Blood",
          "1× Green Mold",
          "1× Hop Umbels",
          "1× Nigredo"
        ]
      }
    }
  },
  {
    "id": "vampire",
    "name": "Vampire Oil",
    "sword": "Silver Sword",
    "priority": false,
    "startingKnown": false,
    "targetGroup": "Vampires",
    "enemies": "Ekimmaras, Katakans, Bruxae, Alps, Fleders, Garkains",
    "whyPriority": "",
    "tiers": {
      "basic": {
        "bonus": "+10% Attack Power",
        "recipeLocation": "Buy from Keira Metz (Midcopse), The Pellar (Velen), or Tomira (White Orchard).",
        "ingredients": [
          "1× Dog Tallow",
          "4× Ducal Water"
        ]
      },
      "enhanced": {
        "bonus": "+25% Attack Power",
        "recipeLocation": "Buy from Gremist at Gedyneith (Ard Skellig).",
        "ingredients": [
          "1× Vampire Oil",
          "2× Bear Fat",
          "1× Cortinarius",
          "1× Fifth Essence",
          "1× Ribleaf",
          "1× Wine Stone",
          "1× Wolfsbane"
        ]
      },
      "superior": {
        "bonus": "+50% Attack Power",
        "recipeLocation": "High-tier alchemy chests (Skellige / Novigrad sewers) or Perfumery (Beauclair).",
        "ingredients": [
          "1× Enhanced Vampire Oil",
          "2× Alchemy Paste",
          "1× Cortinarius",
          "1× Fifth Essence",
          "1× Vermilion",
          "1× Wine Stone",
          "1× Wolfsbane"
        ]
      }
    }
  }
];

export const INGREDIENT_TIPS = {
  "Dog Tallow": "Looted from Wild Dogs & Wolves or sold by herbalists/innkeeps.",
  "Bear Fat": "Looted from Bears or bought from Tomira, The Pellar, and Keira Metz.",
  "Alchemy Paste": "Bought from herbalists/alchemists (Oxenfurt Hut, Gremist) or found in chests.",
  "Cave Troll Liver": "Dropped by Rabid Rock Trolls in Skellige (e.g., Farting Trolls cave) & NE of Oxenfurt.",
  "Cockatrice Stomach": "Guaranteed from Contract: The Shrieker (Crow’s Perch) or Cockatrices around Novigrad/Oxenfurt.",
  "Devourer's Blood": "Dropped by Devourers outside Toderas (eastern Velen) & southern Velen swamps.",
  "Ekimmara Hide": "Dropped by Ekimmaras (Dragonslayer’s Grotto in Velen, Following the Thread in Novigrad).",
  "Erynia Eye": "Dropped by Erynias along Ard Skellig’s eastern cliffs near Redgill.",
  "Nekker Warrior's Liver": "Farmed from the 4 Nekker Monster Nests in eastern Velen.",
  "Endrega Heart": "Dropped by Endrega Warriors/Drones around Hindhold (eastern Velen).",
  "Water Hag Tooth": "Dropped by Water Hags in Crookback Bog / Velen coastlines or sold by The Pellar.",
  "Essence of Wraith": "Dropped by Wraiths in cemeteries & ruins (e.g., Byways ruins in SW Velen).",
  "Fifth Essence": "Dropped by Sirens/Ekhidnas in Skellige or dismantled from monster parts.",
  "Albedo": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Nigredo": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Rubedo": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Rebis": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Quebrith": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Hydragenum": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Aether": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs).",
  "Vermilion": "Crafted in Alchemy → Alchemy Substances (requires White Gull + herbs)."
};

export const LOOT_DATABASE = [
  {
    "keywords": [
      "gold ruby ring",
      "ruby ring",
      "silver ruby ring"
    ],
    "title": "Gold ruby ring",
    "status": "dismantle",
    "merchant": "Dismantle @ Smith / Armorer",
    "desc": "Dismantle at Willis the Blacksmith or the Nilfgaardian Quartermaster instead of selling to Bram. Dismantling extracts 1× Gold and 1× Ruby—valuable materials needed later for high-tier Witcher gear and worth far more than the ring’s raw vendor price."
  },
  {
    "keywords": [
      "sea shell",
      "shell",
      "seashell"
    ],
    "title": "Sea shell / Shell",
    "status": "dismantle",
    "merchant": "Dismantle @ Smith / Armorer",
    "desc": "Do not sell raw shells to Bram! Dismantle them at Willis or the Quartermaster to turn them into Pearls or Black Pearls, which sell for significantly more Crowns."
  },
  {
    "keywords": [
      "fishing rod",
      "vial",
      "smoking pipe",
      "broken rake",
      "mug",
      "goblet",
      "candlestick",
      "doll",
      "rope",
      "ashes"
    ],
    "title": "Household Junk (Fishing rod, Vial, Pipe, etc.)",
    "status": "safe",
    "merchant": "Sell Directly @ Bram",
    "desc": "100% safe vendor trash with zero quest or alchemy use. Sell directly to Bram—dismantling these costs more in fees than the basic wood or glass is worth."
  },
  {
    "keywords": [
      "wolf hide",
      "bear hide",
      "rabbit pelt",
      "goat hide",
      "deer hide",
      "sheep skin",
      "pelt",
      "hide"
    ],
    "title": "Animal Hides & Pelts",
    "status": "safe",
    "merchant": "Sell Directly @ Bram",
    "desc": "Safe to sell to Bram for quick Crowns (keep 1–2 hides only if you plan to craft armor soon). Wolves and wildlife are everywhere, so pelts are easy to replace."
  },
  {
    "keywords": [
      "honeycomb",
      "herb",
      "celandine",
      "buckthorn",
      "arenaria"
    ],
    "title": "Honeycomb & Excess Herbs",
    "status": "safe",
    "merchant": "Sell @ Tomira the Herbalist",
    "desc": "Tomira (west of the village) pays much better rates for Honeycombs and spare herbs than Bram. Keep at least 10–15 of each herb for alchemy and sell the rest to her."
  },
  {
    "keywords": [
      "emerald dust",
      "ruby dust",
      "sapphire dust",
      "amethyst dust",
      "diamond dust"
    ],
    "title": "Gem Dusts (Emerald Dust, etc.)",
    "status": "keep",
    "merchant": "DO NOT SELL — Keep for Crafting",
    "desc": "Essential crafting ingredient! Emerald Dust is required right now in White Orchard to craft both Viper Serpentine Swords at Willis the Blacksmith."
  },
  {
    "keywords": [
      "alcohest",
      "dwarven spirit",
      "mahakaman spirit",
      "mandrake cordial",
      "cherry cordial",
      "white gull"
    ],
    "title": "Strong Alcohols & Cordials",
    "status": "keep",
    "merchant": "DO NOT SELL — Keep for Alchemy",
    "desc": "Alcohest and Dwarven Spirit automatically refill all your potions and bombs when you meditate. Mandrake and Cherry Cordials are key ingredients for White Gull later."
  },
  {
    "keywords": [
      "dimeritium",
      "shackles",
      "meteorite",
      "dark steel",
      "silver ingot"
    ],
    "title": "Dimeritium & Rare Crafting Metals",
    "status": "keep",
    "merchant": "DO NOT SELL — Keep / Dismantle",
    "desc": "Never sell Dimeritium shackles, ore, or rare ingots. Dismantle shackles into Dimeritium components and store them for high-level Witcher school armor and swords."
  },
  {
    "keywords": [
      "mutagen"
    ],
    "title": "Monster Mutagens (Red, Blue, Green)",
    "status": "keep",
    "merchant": "DO NOT SELL — Equip / Combine",
    "desc": "Slot Mutagens into your Character screen next to matching-color skills for big stat multipliers, or combine 3 Lesser Mutagens into a stronger Mutagen in Alchemy."
  },
  {
    "keywords": [
      "book",
      "letter",
      "note",
      "journal",
      "scroll"
    ],
    "title": "Books, Letters & Notes",
    "status": "safe",
    "merchant": "Read First → Sell @ Bram",
    "desc": "Once you open a book or note in your inventory to read it (unlocking any bestiary or recipe entries), it has no further quest use and can be sold to Bram."
  },
  {
    "keywords": [
      "sword",
      "armor",
      "boots",
      "gauntlets",
      "trousers",
      "club",
      "axe",
      "mace"
    ],
    "title": "Looted Common Weapons & Armor",
    "status": "safe",
    "merchant": "Sell @ Willis or Quartermaster",
    "desc": "Blacksmiths and armorers pay much higher prices for spare weapons and armor than general merchants like Bram. (Never sell green Witcher School gear!)"
  }
];

export const SKILL_STEPS = [
  {
    "id": "pt_1",
    "pointNum": 1,
    "phase": "Immediate Start (Points #1 – #3 • White Orchard)",
    "phaseSubtitle": "Your very first 3 points give dialogue control, a combat knockback shield, and passive out-of-combat healing.",
    "skillKey": "delusion",
    "title": "Delusion — Rank 1 / 3",
    "tree": "blue",
    "row": "Tier 1 (Axii)",
    "why": "Unlocks special [Axii] persuasion options in conversations immediately in White Orchard and Velen—letting you skip unnecessary fights, save Crowns on bribes, and gain bonus XP.",
    "howToUse": "Select the glowing [Axii] line in dialogue, or cast Axii (ZR) in combat to stun a human enemy for an easy opening.",
    "done": false
  },
  {
    "id": "pt_2",
    "pointNum": 2,
    "phase": "Immediate Start (Points #1 – #3 • White Orchard)",
    "skillKey": "exploding_shield",
    "title": "Exploding Shield — Rank 1 / 3",
    "tree": "blue",
    "row": "Tier 1 (Quen)",
    "why": "Upgrades your protective Quen shield so that when a monster or bandit breaks it, the blast pushes attackers backward—giving you safe breathing room without needing dodge timing.",
    "howToUse": "Always cast Quen (ZR) before running into combat. When an enemy hits you, Quen absorbs 100% of the damage and knocks them back.",
    "done": false
  },
  {
    "id": "pt_3",
    "pointNum": 3,
    "phase": "Immediate Start (Points #1 – #3 • White Orchard)",
    "skillKey": "sun_and_stars",
    "title": "Sun and Stars — Rank 1 / 1 (1-Point Wonder)",
    "tree": "brown",
    "row": "General (Passive)",
    "why": "Passively regenerates Vitality during the day outside combat and Stamina at night. Because it only has 1 rank, a single point maxes it out and saves tons of food and Swallow potions.",
    "howToUse": "Just keep it equipped in an active slot—healing happens automatically whenever you finish a fight during daylight hours.",
    "done": false
  },
  {
    "id": "pt_4",
    "pointNum": 4,
    "phase": "Early Power-Up (Points #4 – #8 • Places of Power & Level 4)",
    "phaseSubtitle": "Use White Orchard’s free Places of Power to max Delusion and reach the 6-point threshold for Tier 2 Signs.",
    "skillKey": "delusion",
    "title": "Delusion — Rank 2 / 3",
    "tree": "blue",
    "row": "Tier 1 (Axii)",
    "why": "Raises your Axii persuasion level to 2 so you pass stricter dialogue checks in early Velen, while pushing your Blue tree closer to the 6-point Tier 2 gate.",
    "howToUse": "Keep Delusion equipped in Quadrant I alongside Exploding Shield to stack your Blue Mutagen bonus.",
    "done": false
  },
  {
    "id": "pt_5",
    "pointNum": 5,
    "phase": "Early Power-Up (Points #4 – #8 • Places of Power & Level 4)",
    "skillKey": "delusion",
    "title": "Delusion — Rank 3 / 3 (Maxed)",
    "tree": "blue",
    "row": "Tier 1 (Axii)",
    "why": "Maxes out Delusion so you never get locked out of any Axii conversation option for the rest of the game (3 points total in Blue so far).",
    "howToUse": "No extra buttons needed—every dialogue persuasion check is now unlocked.",
    "done": false
  },
  {
    "id": "pt_6",
    "pointNum": 6,
    "phase": "Early Power-Up (Points #4 – #8 • Places of Power & Level 4)",
    "skillKey": "muscle_memory",
    "title": "Muscle Memory — Rank 1 / 3",
    "tree": "red",
    "row": "Tier 1 (Fast Attack)",
    "why": "Boosts your Fast Attack (X button) sword damage by +10%. Requires zero special combos or parry timing—your normal light sword strikes simply hit harder.",
    "howToUse": "Equip when your 3rd or 4th skill slot opens (Levels 4–6) to speed up every fight.",
    "done": false
  },
  {
    "id": "pt_7",
    "pointNum": 7,
    "phase": "Early Power-Up (Points #4 – #8 • Places of Power & Level 4)",
    "skillKey": "exploding_shield",
    "title": "Exploding Shield — Rank 2 / 3",
    "tree": "blue",
    "row": "Tier 1 (Quen)",
    "why": "Increases Quen’s knockback force and adds knockdown chance when your shield breaks, bringing your Blue tree investment to 5 out of 6 points.",
    "howToUse": "Recast Quen (ZR) whenever your golden shield breaks.",
    "done": false
  },
  {
    "id": "pt_8",
    "pointNum": 8,
    "phase": "Early Power-Up (Points #4 – #8 • Places of Power & Level 4)",
    "skillKey": "exploding_shield",
    "title": "Exploding Shield — Rank 3 / 3 (Unlocks Tier 2 Signs!)",
    "tree": "blue",
    "row": "Tier 1 (Quen)",
    "why": "Maxes Exploding Shield and hits the crucial 6-point milestone in the Blue tree—unlocking Row 2 (Tier 2) Sign skills!",
    "howToUse": "With 3/3 Delusion and 3/3 Exploding Shield, Row 2 of the Blue tree lights up immediately.",
    "done": false
  },
  {
    "id": "pt_9",
    "pointNum": 9,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "phaseSubtitle": "Unlock Active Shield—the ultimate low-reflex survival ability—plus armor synergy and potion capacity.",
    "skillKey": "active_shield",
    "title": "Active Shield — Rank 1 / 3 (Top Priority Tier 2 Skill)",
    "tree": "blue",
    "row": "Tier 2 (Quen)",
    "why": "The single best defensive skill for low-reflex play: holding ZR with Quen creates a protective bubble around Geralt that HEALS your Vitality whenever enemies strike it!",
    "howToUse": "Equip in Quadrant I (replacing Sun and Stars during tough boss fights) and hold ZR whenever your health gets low.",
    "done": false
  },
  {
    "id": "pt_10",
    "pointNum": 10,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "skillKey": "cat_school",
    "title": "Cat School Techniques — Rank 1 / 1 (1-Point Wonder)",
    "tree": "brown",
    "row": "General (Armor Passive)",
    "why": "Because the Level 4 Temerian Armor Set is Light Armor, wearing all 4 pieces gives +100% Critical Hit Damage and +20% Fast Attack Damage for just 1 skill point!",
    "howToUse": "Keep equipped while wearing Light Armor (switch to Griffin School Techniques at Level 11 if you craft Medium Griffin Armor).",
    "done": false
  },
  {
    "id": "pt_11",
    "pointNum": 11,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "skillKey": "active_shield",
    "title": "Active Shield — Rank 2 / 3",
    "tree": "blue",
    "row": "Tier 2 (Quen)",
    "why": "Cuts the stamina drain of holding your Quen healing bubble in half and increases the Vitality restored per enemy hit.",
    "howToUse": "Hold ZR against aggressive monsters or archers to top off your health bar for free.",
    "done": false
  },
  {
    "id": "pt_12",
    "pointNum": 12,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "skillKey": "active_shield",
    "title": "Active Shield — Rank 3 / 3 (Maxed — Zero Stamina Drain)",
    "tree": "blue",
    "row": "Tier 2 (Quen)",
    "why": "Maintaining the Quen bubble drains ZERO stamina until an enemy hits you, making it effortless to hold your shield up and heal back to full health.",
    "howToUse": "Pair Delusion + Exploding Shield + Active Shield together in Quadrant I with a Blue Mutagen for huge Sign Intensity.",
    "done": false
  },
  {
    "id": "pt_13",
    "pointNum": 13,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "skillKey": "muscle_memory",
    "title": "Muscle Memory — Rank 2 / 3",
    "tree": "red",
    "row": "Tier 1 (Fast Attack)",
    "why": "Pushes your Fast Attack sword damage bonus to +20% as enemy health pools scale up in Velen.",
    "howToUse": "Place in Quadrant II alongside a Red Mutagen.",
    "done": false
  },
  {
    "id": "pt_14",
    "pointNum": 14,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "skillKey": "muscle_memory",
    "title": "Muscle Memory — Rank 3 / 3 (Maxed)",
    "tree": "red",
    "row": "Tier 1 (Fast Attack)",
    "why": "Maxes out Fast Attack damage at +30% and brings your Red Combat tree halfway toward Tier 2 Combat skills.",
    "howToUse": "Combine with Thunderbolt potion for fast, high-damage sword combos.",
    "done": false
  },
  {
    "id": "pt_15",
    "pointNum": 15,
    "phase": "Mid-Game Spike (Points #9 – #15 • Velen Levels 5–10)",
    "skillKey": "acquired_tolerance",
    "title": "Acquired Tolerance — Rank 1 / 3",
    "tree": "green",
    "row": "Tier 1 (Brewing)",
    "why": "Increases your maximum Toxicity based on every alchemy recipe you know, allowing you to drink Thunderbolt (damage) + Swallow (healing) + Tawny Owl (stamina) simultaneously.",
    "howToUse": "Equip once your 5th or 6th skill slot unlocks (Levels 8–10) whenever you want to stack multiple potions safely.",
    "done": false
  }
];

export const SKILL_CATALOG = {
  "delusion": {
    "name": "Delusion (Axii)",
    "tree": "blue",
    "label": "Signs • Blue"
  },
  "exploding_shield": {
    "name": "Exploding Shield (Quen)",
    "tree": "blue",
    "label": "Signs • Blue"
  },
  "sun_and_stars": {
    "name": "Sun and Stars",
    "tree": "brown",
    "label": "General • Brown"
  },
  "muscle_memory": {
    "name": "Muscle Memory (Fast Attack)",
    "tree": "red",
    "label": "Combat • Red"
  },
  "active_shield": {
    "name": "Active Shield (Quen Tier 2)",
    "tree": "blue",
    "label": "Signs • Blue"
  },
  "cat_school": {
    "name": "Cat School Techniques",
    "tree": "brown",
    "label": "General • Brown"
  },
  "acquired_tolerance": {
    "name": "Acquired Tolerance",
    "tree": "green",
    "label": "Alchemy • Green"
  },
  "undying": {
    "name": "Undying (Adrenaline Heal)",
    "tree": "red",
    "label": "Combat • Red"
  }
};

export const QUADRANTS = [
  {
    "id": "q1",
    "name": "Quadrant I (Top-Left)",
    "mutagenUnlockLevel": 3,
    "defaultMutagen": "Lesser Blue Mutagen",
    "slots": [
      {
        "index": 0,
        "unlockLevel": 1
      },
      {
        "index": 1,
        "unlockLevel": 2
      },
      {
        "index": 2,
        "unlockLevel": 4
      }
    ]
  },
  {
    "id": "q2",
    "name": "Quadrant II (Top-Right)",
    "mutagenUnlockLevel": 9,
    "defaultMutagen": "Lesser Red Mutagen",
    "slots": [
      {
        "index": 3,
        "unlockLevel": 6
      },
      {
        "index": 4,
        "unlockLevel": 8
      },
      {
        "index": 5,
        "unlockLevel": 10
      }
    ]
  },
  {
    "id": "q3",
    "name": "Quadrant III (Bottom-Left)",
    "mutagenUnlockLevel": 16,
    "defaultMutagen": "Blue Mutagen",
    "slots": [
      {
        "index": 6,
        "unlockLevel": 12
      },
      {
        "index": 7,
        "unlockLevel": 15
      },
      {
        "index": 8,
        "unlockLevel": 18
      }
    ]
  },
  {
    "id": "q4",
    "name": "Quadrant IV (Bottom-Right)",
    "mutagenUnlockLevel": 28,
    "defaultMutagen": "Greater Red Mutagen",
    "slots": [
      {
        "index": 9,
        "unlockLevel": 22
      },
      {
        "index": 10,
        "unlockLevel": 26
      },
      {
        "index": 11,
        "unlockLevel": 30
      }
    ]
  }
];

export const roadmap = [
  {
    "id": "phase1",
    "badge": "Phase 1",
    "title": "White Orchard Main Quest & Griffin Prep",
    "subtitle": "Complete these core objectives before taking on the Royal Griffin contract.",
    "tasks": [
      {
        "id": "p1_1",
        "text": "Inquire at the Nilfgaardian Garrison about Yennefer's whereabouts",
        "tip": "Completed at the northern fort.",
        "done": true
      },
      {
        "id": "p1_2",
        "text": "Collect Buckthorn from the riverbed east of Tomira's herbalist hut",
        "tip": "Clear Drowners on shore first, scan with ZL, press Y to dive.",
        "done": false
      },
      {
        "id": "p1_3",
        "text": "Track the Griffin's Nest with Mislav the hunter south of the village",
        "tip": "Follow Mislav into the woods to examine the nest.",
        "done": false
      },
      {
        "id": "p1_4",
        "text": "Brew Thunderbolt Potion and receive the Crossbow from Vesemir at the Inn",
        "tip": "Crossbow grounds the Griffin mid-air.",
        "done": false
      },
      {
        "id": "p1_5",
        "text": "Defeat the Royal Griffin",
        "tip": "Keep Quen active, shoot it down with Crossbow, and use Aard/Igni.",
        "done": false
      }
    ]
  },
  {
    "id": "phase2",
    "badge": "Phase 2",
    "title": "Economy & Gear Milestones",
    "subtitle": "Sell to the right merchants for maximum Crowns, then lock in your best early gear.",
    "tasks": [
      {
        "id": "p2_1",
        "text": "Bram (Merchant): Sell lightweight junk (fishing rods, vials, pipes), read books, & wolf hides",
        "tip": "Keep Alcohest, Dwarven Spirit, and Emerald Dust.",
        "done": false
      },
      {
        "id": "p2_2",
        "text": "Tomira (Herbalist): Knock down beehives with Igni and sell Honeycombs + excess herbs",
        "tip": "Wait for flames and bees to clear before pressing A.",
        "done": false
      },
      {
        "id": "p2_3",
        "text": "Willis or Quartermaster: Sell looted swords/armor & dismantle Sea Shells into Pearls",
        "tip": "Pearls sell for far more than raw shells.",
        "done": false
      },
      {
        "id": "p2_4",
        "text": "Craft Warrior's Leather Jacket at the Nilfgaardian Quartermaster",
        "tip": "Immediate chest armor upgrade using starting diagram.",
        "done": false
      },
      {
        "id": "p2_5",
        "text": "Loot Viper School Sword Diagrams (Cemetery crypt & southern bandit ruins)",
        "tip": "Use Yrden inside the crypt to solidify the Wraith.",
        "done": false
      },
      {
        "id": "p2_6",
        "text": "Craft Viper Serpentine Silver & Steel Swords at Willis the Blacksmith",
        "tip": "Requires Emerald Dust from the crypt wraith or blacksmith.",
        "done": false
      },
      {
        "id": "p2_7",
        "text": "Buy Temerian Saddlebags (+30 carry weight) from Bram",
        "tip": "Buy horse gear first so you can carry more loot.",
        "done": false
      },
      {
        "id": "p2_8",
        "text": "Buy Temerian Saddle (+25 stamina) & Horse Blinders (+20 fear resist) from Bram",
        "tip": "Keeps Roach calm near enemies.",
        "done": false
      },
      {
        "id": "p2_9",
        "text": "Reach Level 4 & Buy Full Temerian Armor Set from Bram (~1,000–1,200 Crowns)",
        "tip": "Includes Armor, Trousers, Gauntlets, and Boots.",
        "done": false
      }
    ]
  },
  {
    "id": "phase3",
    "badge": "Phase 3",
    "title": "Exploration & Free Power-Ups (Before Leaving)",
    "subtitle": "White Orchard holds 6 Places of Power (6 free ability points) and early Gwent upgrades.",
    "tasks": [
      {
        "id": "p3_pop1",
        "isPlaceOfPower": true,
        "text": "Place of Power #1 — Abandoned Village (south-central, near Ghoul nest)",
        "tip": "+1 Free Ability Point",
        "done": false
      },
      {
        "id": "p3_pop2",
        "isPlaceOfPower": true,
        "text": "Place of Power #2 — Cemetery Crypt (guarded by Wraith; Viper Silver Sword)",
        "tip": "+1 Free Ability Point",
        "done": false
      },
      {
        "id": "p3_pop3",
        "isPlaceOfPower": true,
        "text": "Place of Power #3 — Forest north of the Sawmill signpost",
        "tip": "+1 Free Ability Point",
        "done": false
      },
      {
        "id": "p3_pop4",
        "isPlaceOfPower": true,
        "text": "Place of Power #4 — Swamps northwest of the Ransacked Village",
        "tip": "+1 Free Ability Point",
        "done": false
      },
      {
        "id": "p3_pop5",
        "isPlaceOfPower": true,
        "text": "Place of Power #5 — Hilltop east of the Nilfgaardian Garrison",
        "tip": "+1 Free Ability Point",
        "done": false
      },
      {
        "id": "p3_pop6",
        "isPlaceOfPower": true,
        "text": "Place of Power #6 — Hill southwest of Broken Bridge (guarded by Bear)",
        "tip": "+1 Free Ability Point",
        "done": false
      },
      {
        "id": "p3_7",
        "text": "Beat the Scholar in Gwent at the White Orchard Inn (Earned: Zoltan Chivay)",
        "tip": "Equip Zoltan Chivay into your active Northern Realms deck.",
        "done": true
      },
      {
        "id": "p3_8",
        "text": "Buy any remaining Northern Realms Gwent cards from Bram",
        "tip": "Checks Elsa’s stock if any cards were missed.",
        "done": false
      },
      {
        "id": "p3_9",
        "text": "Clear remaining Map \"?\" Markers (Bandit Camps, Monster Nests, Smuggler Caches)",
        "tip": "Great source of XP toward Level 4 and loot to sell.",
        "done": false
      }
    ]
  },
  {
    "id": "phase4",
    "badge": "Phase 4",
    "title": "Next Horizon — Velen & Beyond (Levels 4–11)",
    "subtitle": "Future milestones once you ride out of White Orchard with Vesemir.",
    "tasks": [
      {
        "id": "p4_1",
        "text": "Royal Palace in Vizima: Complete audience with Emperor Emhyr & meet Yennefer",
        "tip": "Unlocks travel to Velen.",
        "done": false
      },
      {
        "id": "p4_2",
        "text": "Velen Arrival: Unlock fast-travel signposts & check notice boards for Lvl 5–7 contracts",
        "tip": "Stick to yellow/green level quests early on.",
        "done": false
      },
      {
        "id": "p4_3",
        "text": "The Bloody Baron & Ladies of the Wood: Progress main story toward Level 10",
        "tip": "Core Velen story arcs.",
        "done": false
      },
      {
        "id": "p4_4",
        "text": "Level 11 Target: Begin Scavenger Hunt: Griffin School Gear",
        "tip": "Your first full Witcher school armor & sword set.",
        "done": false
      }
    ]
  }
];

export const cutoffs = [
  "Trigger / Point of No Return",
  "What Fails or Locks Permanently",
  "Leaving White Orchard (Imperial Audience)",
  "Unstarted prologue side quests: On Death's Bed, Twisted Firestarter, Missing in Action, Precious Cargo, A Frying Pan (Places of Power, Devil by the Well & Viper gear stay available!).",
  "A Favor for a Friend (Keira)",
  "Auto-completes Lynch Mob (Hangman's Alley) off-screen.",
  "Forefathers' Eve (The Pellar)",
  "Walking away when Witch Hunters arrive permanently locks The Pellar's alchemy shop.",
  "Finishing Fake Papers",
  "Permanently erases Thou Shalt Not Pass if not already started at the Border Post.",
  "Get Junior (After Bathhouse)",
  "Must start & finish Gangs of Novigrad (Casino & Arena with Cleaver) before meeting Roche's contact.",
  "Starting Now or Never (Triss)",
  "Locks Olivier (Kingfisher Inn Gwent card), Witch Hunter Raids, and early turn-in for Nobleman/Soldier Statuette.",
  "Starting Following the Thread (Lambert)",
  "Auto-fails Flesh for Sale on Faroe (Skellige). Do Flesh for Sale first!",
  "King's Gambit (Skellige)",
  "Fails Contract: The Phantom of Eldberg, Stranger in a Strange Land & The Cave of Dreams.",
  "Starting Ugly Baby (Act II)",
  "Fails The Last Wish (Yennefer) and Following the Thread (Lambert).",
  "🛑 The Isle of Mists (Hard Wall)",
  "Auto-fails ~22 major ally/political quests (Keira, Triss, Roche, Dijkstra, Dandelion, Skellige succession, Kaer Morhen & Gwent Big City/Old Pals/Skellige Style). Always manual save first!",
  "Blindingly Obvious → On Thin Ice",
  "Shoving Dijkstra cancels Reason of State. Finish Reason of State, Playing Thaler, & Tomira's follow-up for Devil by the Well before On Thin Ice.",
  "Hearts of Stone & Blood & Wine",
  "A Midnight Clear (wedding), Shani/Olgierd Gwent cards (HoS), The Warble of a Smitten Knight (before Capture the Castle), Amidst the Mill's Grist (before Where Children Toil), Duck, Duck, Goosed! (Fables)."
];

export const order = [
  "The Witcher 3: Wild Hunt — Complete Missable-Safe Quest Order",
  "How to use this checklist: Play through each phase from top to bottom. Quests marked ⚠️ CUTOFF will permanently fail or disappear if you push past the listed main quest. This guide is tailored to your current run (Level 7, Velen, Aard/Yrden Sign build, Alchemy & Gwent collector) and works identically on Remastered (Patch 5.02).",
  "Phase 0: White Orchard Return Cleanup (Do First — Level 7+)",
  "To return anytime: walk to any green signpost in Velen → open your map → zoom out to the World Map → select White Orchard. (Everything in this phase is easy at Level 7!)",
  "0A. Check What Permanently Closed After Imperial Audience",
  "(Check your Quest Log under Secondary Quests or Failed Quests—if you never picked these up before sailing/riding out with Yennefer, they vanished permanently and cannot be triggered on a return trip.)",
  "𝑥\nx",
  " Lilac and Gooseberries → The Beast of White Orchard → The Incident at White Orchard → Imperial Audience",
  "❌ Closed if never started: On Death's Bed, Twisted Firestarter, Missing in Action, Precious Cargo, and A Frying Pan, Spick and Span (also Yennefer's Crystal Bird Skull near the opening campfire disappears after The Beast of White Orchard).",
  "(If any of those 5 side quests are still sitting active in your Secondary Quests log, go finish them right now! And even if A Frying Pan is gone, check the riverside hut door with Aard just in case.)",
  "0B. All 6 Places of Power (Top Priority — +6 Free Ability Points!)",
  "(Draw from all 5 different Sign stones within 30 minutes to also unlock the Power Overwhelming achievement/trophy!)",
  " Quen #1 — South of Broken Bridge signpost: On top of the hill overlooking the battlefield/ravine.",
  " Yrden — East of Abandoned Village signpost: In the woods just off the road, guarded by a Level 6 Bear (use Beast Oil).",
  " Quen #2 — Near Cackler Bridge signpost (NE): On a hilltop just east/northeast of the bridge next to a Ghoul nest (use Necrophage Oil).",
  " Igni — White Orchard Cemetery (north of Mill signpost): Guarded by a Level 7 Wraith (use Specter Oil + Yrden; also check the crypt below for the Viper Silver Sword diagram if not already looted).",
  " Aard — Far North (north of Sawmill / east of Nilfgaardian Garrison): Inside a stone ritual circle (ghouls nearby).",
  " Axii — West of Mill / near Nilfgaardian Garrison: In a forest clearing between the two western roads (Wolves / Wraith possible).",
  "0C. Remaining Quests & Treasure Hunts (Still Completable Right Now!)",
  " ⚠️ Contract: Devil by the Well (White Orchard Notice Board → Odolan): Still available! Use Specter Oil + Yrden against the Noonwraith. Important: After collecting from Odolan, go talk to Tomira the Herbalist about Claer for bonus ingredients/lore and to prevent a rare postgame fail bug later (must finish before Act III On Thin Ice).",
  " Scavenger Hunt: Viper School Gear: If you only grabbed the Viper Silver Sword, loot the Viper Steel Sword diagram from the bandit ruins south of White Orchard (above the Mill/Woesong) just to clear the quest cleanly for XP.",
  " Treasure Hunt: Dirty Funds: NW bandit camp note → northern camp chest.",
  " Treasure Hunt: Deserter Gold: Shack NE of the Mill → drop through loose floorboards → break cellar door with Aard → loot chest.",
  " Treasure Hunt: Temerian Valuables: Bridge SW of White Orchard Cemetery → loot body for key → open submerged chest in river (do this before or alongside Deserter Gold so the Mill cellar doesn't bug!).",
  "0D. Merchants, Gwent & ? Map Sweep",
  " Bram (by Woesong Bridge): Buy any remaining Northern Realms Gwent cards (Remastered note: Bram carries Elsa's card stock; if 1 Decoy isn't listed here, buy it from the Crow's Perch Quartermaster in Velen).",
  " Tomira (Herbalist, west of village): Check her shop for any unlearned Basic alchemy formulas (including Ogroid Oil / Relict Oil) and stock up on cheap Arenaria, Celandine, and Dog Tallow.",
  " Clear all remaining ? markers: 6 Bandit Camps, 5 Guarded Treasures, 3 Hidden Treasures, 3 Monster Nests (blow up with Samum/Grapeshot, then loot the rubble!), 2 Abandoned Sites, 1 Smuggler's Cache, and 1 Spoils of War. Great odds of rolling your last 2 missing Basic oil recipes (Ogroid Oil / Relict Oil) and picking up extra gold/alchemy parts!",
  " ⚠️ Leave the cows alone in White Orchard village—repeatedly killing and meditating to respawn them spawns a Level 27 Chort (Bovine Defense Force)!",
  " (Optional mini-note) Gwent Check: Make sure you already have Zoltan Chivay (won from Aldert Geert at the inn; if missed, it's lootable beneath Hanged Man's Tree in Velen).",
  "Phase 1: Right Now in Velen (Levels 5–11)",
  "You have already finished Hunting a Witch, Wandering in the Dark, Magic Lamp, and A Princess in Distress. Follow this exact order next:",
  "1A. Do Immediately (Before Finishing Keira's Questline)",
  " ⚠️ Lynch Mob (Level 7, Hangman's Alley): Fast-travel to Hangman's Alley and handle the confrontation with the Nilfgaardian deserter BEFORE completing A Favor for a Friend (advancing Keira's quests auto-completes this scene off-screen).",
  " An Invitation from Keira Metz (Level 6): Talk to Keira after Magic Lamp.",
  " ⚠️ A Towerful of Mice (Level 6, Fyke Isle): Complete the cursed tower quest (fails at The Isle of Mists). Loot all chests on Fyke Isle for missing Basic oils (Ogroid/Relict).",
  " ⚠️ Forefathers' Eve (Level 7, The Pellar — Fyke Isle): When Witch Hunters interrupt the ritual, side with The Pellar. Walking away permanently locks his alchemy shop!",
  " ⚠️ A Favor for a Friend (Level 6, Keira Metz): Only finish this after completing Lynch Mob above (fails at The Isle of Mists).",
  " ⚠️ For the Advancement of Learning (Level 8, Fyke Isle): Starts right after A Favor for a Friend. Choose the dialogue options to send Keira Metz to Kaer Morhen (keeps her alive, unlocks an ally trophy/quest later, and avoids A Final Kindness).",
  "1B. Baron, Crones & Early Velen Main Story",
  " 🃏 Gwent: Velen Players (Crow's Perch & Velen): Beat the Bloody Baron (for Sigismund Dijkstra), Boatbuilder (Oreton), Haddy (Midcopse), and Old Sage (Benek) before finishing Family Matters (backup: if missed, loot Dijkstra from his study desk).",
  " Ladies of the Wood (Level 6, Crookback Bog): Pick up the Contract: Swamp Thing notice from Downwarren's notice board before finishing The Whispering Hillock (in case you free the spirit).",
  " The Whispering Hillock (Level 5, Crookback Bog): Drop a manual save before your final decision (Free vs. Kill/Trick)—grab the Werewolf outside with Cursed Oil + Igni.",
  " Family Matters (Level 6 — Wrap-Up): Return to Crow's Perch and tell the Baron what you learned about Anna.",
  " ⚠️ Ciri's Room (Level 5, Crow's Perch): Talk to Gretka / finish this short follow-up before moving on (fails at The Isle of Mists).",
  " ⚠️ Return to Crookback Bog (Level 9, Downwarren): Resolves the Baron/Anna/Crones storyline (fails at The Isle of Mists).",
  "1C. Easily Missed Velen Side Quests & Gear/Build Stops",
  " ⚠️ Ghosts of the Past (Level 6, Reardon Manor): Only spawns if you told Voorhis you spared Letho in Vizima. If you trigger Hazardous Goods on the road, finish it before advancing Ghosts of the Past (fails at The Isle of Mists).",
  " ⚠️ Thou Shalt Not Pass (Border Post): Walk up to the Pontar Border Post guard and start this quest BEFORE turning in Fake Papers—finishing Fake Papers first permanently erases Thou Shalt Not Pass!",
  " Fake Papers (Level 9, South of Border Post): Finish only after starting Thou Shalt Not Pass.",
  " Bitter Harvest (Level 9, SE of Border Post): Keep Albin's brother alive from Ghouls for a steep pass discount.",
  " Contract: The Shrieker (Level 8, Crow's Perch Board): Top Build Priority! Use Draconid Oil—guarantees a Blue Cockatrice Mutagen + Cockatrice Stomach.",
  " Wild at Heart (Level 7, Blackbough): Werewolf fight (Cursed Oil + Igni/Firestream).",
  " Fools' Gold (Level 6, Lurtch), A Dog's Life (Level 5, Drudge), A Greedy God (Level 7, Wastrel Manor) — loot cellar chest for Superior Hybrid Oil later!",
  " Last Rites (Level 9, Blackbough), Funeral Pyres (Level 3, Mulbrydale), Death By Fire (Level 10, west of Codgers' Quarry) — unmarked roadside rescue!, Defender of the Faith (Level 10) — three shrines across Velen.",
  " Contract: The Merry Widow (Level 10, Lindenvale) → Witcher Wannabe (Level 10, Lindenvale).",
  " Love's Cruel Snares (Level 10, clear abandoned site north of Condyle).",
  " Races: Crow's Perch & Fists of Fury: Velen (Level 11).",
  " 🛡️ Level 11 Gear Stop — Scavenger Hunt: Griffin School Gear: Gather all 6 diagrams (Hindhold, Dragonslayer's Grotto — grab Ekimmara Hide!, Lornruk), then craft at Fergus Graem (Crow's Perch) & Oxenfurt Blacksmith.",
  " Level 15 Bonus Stop — In the Eternal Fire's Shadow (Devil's Pit): Unlocks Forgotten Wolven Gear diagrams (optional Medium set with late-game Aard + Yrden synergy).",
  "Phase 2: Novigrad & Oxenfurt (Levels 10–16)",
  "Focus on Novigrad's urban mysteries, Gwent tournaments, and keeping all missable Triss/Dijkstra/Zoltan quests intact.",
  "2A. Opening Novigrad Main Story & Strict Side Quests",
  " ⚠️ A Walk on the Waterfront (Unmarked, Novigrad Docks): If you hear an altercation near the docks, stop and react immediately—walking past loses it permanently.",
  " Pyres of Novigrad (Level 10) → Novigrad Dreaming (Level 7) (letting Sarah stay unlocks Haunted House right afterward).",
  " Broken Flowers (Level 11): Accept Rosa var Attre's offer for sword lessons to unlock Fencing Lessons (Level 12).",
  " ⚠️ Get Junior (Level 12) — STRICT TRAP INSIDE:",
  " Immediately after leaving the bathhouse meeting with Dijkstra and Cleaver, go talk to Cleaver to start Gangs of Novigrad (Level 9).",
  " Complete both raid locations (Casino and Arena) with Cleaver's dwarves before meeting Roche's contact—otherwise Gangs of Novigrad auto-fails! (Look for Honor Among Thieves inside the casino.)",
  " Count Reuven's Treasure (Level 12) → A Favor for Radovid (Level 9) → Redania's Most Wanted (Level 12).",
  " The Play's the Thing (Level 11) → A Poet Under Pressure (Level 13).",
  "2B. Novigrad Missable Side Quests & Gwent Cutoffs",
  "🛑 DO NOT START Following the Thread (Lambert) YET!\nStarting Following the Thread in Novigrad auto-fails Flesh for Sale in Skellige! Wait until Phase 3 after you finish Flesh for Sale in Skellige, then come back to finish Lambert's quest before Ugly Baby.",
  " 🃏 Gwent: Playing Innkeeps: Beat Stjepan (Alchemy Inn, Oxenfurt) and ⚠️ Olivier (Kingfisher Inn, Novigrad) BEFORE starting Now or Never!",
  " ⚠️ A Dangerous Game (Zoltan):",
  " Loot the Green Statuette inside the shop during this quest (needed for The Soldier Statuette!).",
  " At the end, choose \"Keep the cards\" (3 unique Gwent cards: John Natalis, Fringilla Vigo, Isengrim).",
  " ⚠️ The Nobleman Statuette (buy the Jade Statuette from the merchant in Gildorf) & ⚠️ The Soldier Statuette (from A Dangerous Game): Bring both to Triss BEFORE Now or Never (also possible later if romancing/in Act III, but turning in early is 100% safe).",
  " ⚠️ A Matter of Life and Death (Triss): Drop a manual save before entering the garden masquerade Gwent tournament—you have one shot to win all 3 matches (Dandelion, Milva, Vampire: Bruxa).",
  " ⚠️ Now or Never (Triss): Check that you beat Olivier and completed Witch Hunter Raids (if active) beforehand. At the end, accept Dijkstra's offer to unlock A Deadly Plot! (Fails at The Isle of Mists.)",
  " ⚠️ A Deadly Plot (Level 14 — Dijkstra/Roche): Required to unlock Thaler (Geralt Gwent card!) and Reason of State in Act III (fails at The Isle of Mists).",
  " ⚠️ An Eye for an Eye (Level 12 — Roche): Save Ves (fails at The Isle of Mists).",
  " ⚠️ Cabaret (Level 14) → Carnal Sins (Level 16 — Dandelion): Question Nathaniel carefully instead of attacking immediately so you track down the real killer (both fail at The Isle of Mists).",
  " ⚠️ Fencing Lessons (Level 12 — Rosa var Attre): (fails at The Isle of Mists).",
  " 🃏 Gwent: Big City Players: Beat Vimme Vivaldi → Marquise Serenity → Dijkstra (before Battle of Kaer Morhen) → Scoia'tael Merchant.",
  " 🃏 Gwent: High Stakes (Level 26 — Passiflora): Return later when your Northern Realms deck is stacked (1,000 Crown fee). Manual save before entering—losing forfeits 4 Leader cards permanently!",
  " Extra Novigrad Side Quests (Non-Missable but Great): Warehouse of Woe, The Dwarven Document Dilemma, Empty Coop, A Feast for Crows, Novigrad, Closed City (I & II), Out on Your Arse!, Fists of Fury: Novigrad, Races: Memorial Derby, plus check the Herbalist's Hut NE of Oxenfurt & Hierarch Square Herbalist for Ogroid Oil / Relict Oil / Enhanced oils!",
  "Phase 3: Skellige Isles (Levels 14–19)",
  "Skellige has two huge cutoff walls: King's Gambit and Ugly Baby.",
  "3A. Arrival & Lugos Chain (Do BEFORE King's Gambit!)",
  " Destination: Skellige (Level 16) → The King is Dead – Long Live the King (Level 16).",
  " Shop Stop First — Jonna (Rannvaig, western Ard Skellig): Buy Ogroid Oil and Relict Oil (if still missing) BEFORE finishing her side quest The Nithing! Also buy Thaler Gwent card from the Arinbjorn Innkeep.",
  " ⚠️ Flesh for Sale (Level 12, SW coast of Faroe): Complete this BEFORE starting Following the Thread (Lambert)!",
  " ⚠️ Contract: The Phantom of Eldberg (Level 17, Arinbjorn): Triggers Stranger in a Strange Land immediately after (must finish before King's Gambit). (Bonus: drops Ekimmara Hide!)",
  " ⚠️ Stranger in a Strange Land (Level 14) → The Cave of Dreams (Level 14, Blueboy Lugos): Must complete BEFORE finishing King's Gambit! (Note: An Unpaid Debt triggers later if you escape via Madman Lugos's deal.)",
  " 🃏 Gwent: Skellige Style: Beat Madman Lugos at Kaer Muire early, plus Crach, Sjusta, Ermion, and Gremist (unlock Gremist's shop & Gwent match by doing Practicum in Advanced Alchemy — best mid-game oil vendor in the game!).",
  " Shock Therapy (Gedyneith): Unlocks the Iorveth Gwent Hero card.",
  "3B. Skellige Main Story & Ugly Baby Cutoff",
  " Echoes of the Past (Level 17) → Missing Persons (Level 15) → Nameless (Level 14) → The Calm Before the Storm (Level 14).",
  " ⚠️ The Last Wish (Level 15, Yennefer — Larvik dock): MUST complete BEFORE starting Ugly Baby!",
  " ⚠️ Following the Thread (Level 11, Lambert — Novigrad → Skellige): Now that Flesh for Sale is done, return and finish Lambert's quest BEFORE starting Ugly Baby! (Also beat Lambert for Gwent: Old Pals here or at Kaer Morhen.)",
  " ⚠️ Possession (Level 17, Spikeroog — Cerys): (fails at The Isle of Mists).",
  " ⚠️ The Lord of Undvik (Level 17, Undvik — Hjalmar): (fails at The Isle of Mists).",
  " ⚠️ King's Gambit (Level 18, Kaer Trolde): Only start after Stranger in a Strange Land and The Cave of Dreams are finished! (fails at The Isle of Mists).",
  " ⚠️ Coronation (Level 18): (fails at The Isle of Mists).",
  " Great Optional Skellige Quests: In the Heart of the Woods (Leshen!), The Tower Outta Nowhere, Free Spirit, The Path of Warriors, The Prize of Honor, The Nithing, For Fame and Glory, Master Armorers (Crow's Perch/Undvik — unlocks Yoana master armorer + Reforge/Transmog!), Of Swords and Dumplings (Hattori — Novigrad).",
  "Phase 4: Act II — Kaer Morhen & The Big Cutoff (Levels 19–25)",
  " Ugly Baby (Level 19) → Disturbance → To Bait a Forktail... → The Final Trial → No Place Like Home → Va Fail, Elaine.",
  " ⚠️ Berengar's Blade (Level 27, Kaer Morhen): Pick up the note in the courtyard/tower and finish before The Isle of Mists / The Battle of Kaer Morhen. (Also do Kaer Morhen extras: The Bastion using Keira's Magic Lamp, Greenhouse Effect, Monster Slayer, The Witchers' Forge, Trail of Echoes.)",
  " ⚠️ Brothers in Arms: Velen / Novigrad / Skellige / Nilfgaard (Level 22): Recruit all allies (finish Gwent: Old Pals with Thaler/Roche/Zoltan/Lambert now too!).",
  "🛑 HARD POINT OF NO RETURN: The Isle of Mists (Level 22)",
  "Create a dedicated manual save before sailing in! Double-check that NONE of these remain unfinished:",
  "A Towerful of Mice • A Favor for a Friend • For the Advancement of Learning • Ciri's Room • Return to Crookback Bog • Ghosts of the Past • A Matter of Life and Death • Now or Never • A Deadly Plot • An Eye for an Eye • Redania's Most Wanted • A Dangerous Game • Cabaret • Carnal Sins • Fencing Lessons • Possession • The Lord of Undvik • King's Gambit • Coronation • Berengar's Blade • Brothers in Arms • Gwent: Big City Players / Old Pals / Skellige Style",
  " The Isle of Mists (Level 22) → The Battle of Kaer Morhen (Level 24) → Blood on the Battlefield (Level 20).",
  "Phase 5: Act III — Finale (Levels 26–32)",
  " Bald Mountain (Level 26).",
  " Final Preparations (Level 28):",
  " Blindingly Obvious (Triss) — ⚠️ DO NOT shove Dijkstra aside! Bribe him with info about Emhyr to unlock Reason of State. (Finish any leftover Nobleman/Soldier Statuette quests before ending Final Preparations.)",
  " The Great Escape (Yennefer)",
  " Payback (Ciri)",
  " Through Time and Space (Avallac'h — grab the Place of Power in the desert world!)",
  " A Final Kindness (only if Keira wasn't sent to Kaer Morhen)",
  " ⚠️ Reason of State (Level 30, Novigrad Docks): Complete BEFORE starting On Thin Ice! (Make sure Playing Thaler / Contract: Devil by the Well are also wrapped up before On Thin Ice.)",
  " Battle Preparations → The Sunstone → Veni Vidi Vigo → Child of the Elder Blood → Skjall's Grave.",
  " On Thin Ice (Level 30) → Tedd Deireadh, The Final Age → Something Ends, Something Begins.",
  "Phase 6: Expansions (Recommended After Main Story — Levels 32–50)\n6A. Hearts of Stone (NE Velen/Oxenfurt — Level 32+)",
  " Evil's Soft First Touches → Dead Man's Party:",
  " 🃏 Loot the Cow Gwent card in the upper barn loft in Brunwich.",
  " ⚠️ A Midnight Clear: Complete before leaving the wedding party area.",
  " Open Sesame!:",
  " Speak to everyone at the auction: Guess the Van Rogh painting (Portrait of a Merchant) to unlock Avid Collector.",
  " Buy the Viper School armor diagrams from Countess Mignole!",
  " Buy all 3 auction items — dismantle Count Romilly's Figurine to unlock A Dark Legacy.",
  " Play Shani (Toad Prince) & Olgierd (Olgierd von Everec) for their Gwent cards before finishing HoS!",
  " Scenes From a Marriage → Whatsoever a Man Soweth... (Tip: loot the Venomous Viper Silver Sword in the final dream realm!)",
  "6B. Blood & Wine (Toussaint — Level 34+)",
  " First Priority for Your Instant-Kill Sign Build — Turn and Face the Strange: Unlocks Mutations → immediately rush Piercing Cold (turns Aard into a true freeze + instant-kill blast!) and upgrade Corvo Bianco's alchemy lab to convert spare Red/Green mutagens into Blue Mutagens.",
  " 🃏 Gwent: To Everything – Turn, Turn, Tournament! & Gwent: Never Fear, Skellige's Here: Collect the full Skellige deck before entering the endgame.",
  " ⚠️ The Warble of a Smitten Knight: MUST complete BEFORE starting Capture the Castle!",
  " ⚠️ Amidst the Mill's Grist: Trigger & complete at Count de la Croix's Mill right after La Cage au Fou and BEFORE starting Where Children Toil, Toys Waste Away.",
  " Capture the Castle → The Night of Long Fangs → Endgame Choice:",
  " ⚠️ Duck, Duck, Goosed! (Only available inside the Land of a Thousand Fables!)",
  " Craft Grandmaster Griffin or Forgotten Wolven Gear at Lazare Lafargue in Beauclair (your Aard + Yrden endgame spike!).",
  " Post-Ending Epilogue: Be It Ever So Humble... (a special guest arrives at Corvo Bianco based on your main-story choices)."
];
