window.LEGENDS_CAMPAIGN_DATA = {
  "game": "LEGENDS",
  "version": "v3-25x4-origin-canon-t288u",
  "generatedFor": "Oyay",
  "difficulties": [
    "easy",
    "normal",
    "hard",
    "nightmare"
  ],
  "tokenRules": {
    "formula": "firstClear = base + step*(number-1); easy 10/1, normal 25/2, hard 50/4, nightmare 100/8; defeat = floor(firstClear*0.15)",
    "missionPayout": "first clear, replay, or the firstClear difference on a higher difficulty, plus per-bonus and no-hero-death",
    "higherDifficultyReplay": "pays the difference in first-clear tokens",
    "defeat": "floor(firstClear*0.15)",
    "campaignCompletionBonus": {
      "easy": 40,
      "normal": 100,
      "hard": 250,
      "nightmare": 600
    }
  },
  "existingHeroEquipmentSystem": {
    "rarities": [
      "uncommon",
      "rare",
      "epic",
      "legendary",
      "pristine"
    ],
    "setBonusPieces": [
      2,
      4,
      6
    ],
    "sets": [
      "Vesper",
      "Cradle",
      "Lattice",
      "Goreheart",
      "Ark",
      "Cinder"
    ],
    "carryIntoRts": true,
    "note": "Campaign hero level, skill ranks, and equipped set pieces are applied to that race's starting hero in campaign and in Dominion."
  },
  "canonLocks": [
    "Do not rename Elena Jackson, General-01, Zarael, or Kruul.",
    "The Ash is the Civic Cradle. It was doors.",
    "Ysolde goes freely and says she was taken.",
    "Kruul hides the Ark. Brakk opens the side tunnel."
  ],
  "crossoverEvents": [
    {
      "id": "ash",
      "name": "The Ash",
      "missions": [
        "H-03",
        "C-02",
        "C-03",
        "B-04"
      ],
      "summary": "Elena burns the Civic Cradle. Vetch doubles the count. The crater is doors."
    },
    {
      "id": "vault",
      "name": "The Vault",
      "missions": [
        "C-16",
        "K-16",
        "K-06"
      ],
      "summary": "Ysolde is the key. General-01 refuses the reset. Zarael arrives late."
    },
    {
      "id": "meridian",
      "name": "Gray Meridian",
      "missions": [
        "H-04",
        "C-04",
        "K-04"
      ],
      "summary": "A ceasefire. Zarael breaks it with fire so a second Ash cannot be called allied."
    }
  ],
  "unlockableHeroes": [
    {
      "id": "hero.hum.mara",
      "race": "humans",
      "name": "Mara Quill",
      "unlockMission": "H-06",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Sergeant who keeps the living standing long enough to count."
    },
    {
      "id": "hero.hum.sol",
      "race": "humans",
      "name": "Sol Vesper",
      "unlockMission": "H-12",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Kind to the seals. Honest about eleven days. Aims the Ash a second time."
    },
    {
      "id": "hero.hum.pike",
      "race": "humans",
      "name": "Pike Ren",
      "unlockMission": "H-18",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Tries to obey the dead and still bring the Ark home."
    },
    {
      "id": "hero.hum.oren",
      "race": "humans",
      "name": "Oren Hale",
      "unlockMission": "H-24",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Walks into the Lattice and is asked to stay."
    },
    {
      "id": "hero.cre.chorus",
      "race": "creators",
      "name": "Chorus-7",
      "unlockMission": "C-06",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Lies about who held the match because the fire was real."
    },
    {
      "id": "hero.cre.sable",
      "race": "creators",
      "name": "Frame Sable",
      "unlockMission": "C-12",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "A worker frame that learned the word door before the word gun."
    },
    {
      "id": "hero.cre.lumen",
      "race": "creators",
      "name": "Unit Lumen",
      "unlockMission": "C-18",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Counts the unarmed and will not round them down."
    },
    {
      "id": "hero.cre.door",
      "race": "creators",
      "name": "Doorwright",
      "unlockMission": "C-24",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "The last frame General-01 meant to be a person."
    },
    {
      "id": "hero.kam.ysolde",
      "race": "kami",
      "name": "Ysolde Venn",
      "unlockMission": "K-06",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Goes freely to be the key, and tells Zarael she was taken."
    },
    {
      "id": "hero.kam.ness",
      "race": "kami",
      "name": "Ness",
      "unlockMission": "K-12",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Lies about the ceasefire because a second Ash cannot be called allied fire."
    },
    {
      "id": "hero.kam.ilen",
      "race": "kami",
      "name": "Seer Ilen",
      "unlockMission": "K-18",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Cuts sentences in half and hates the sound of a finished mouth."
    },
    {
      "id": "hero.kam.lattice",
      "race": "kami",
      "name": "Lattice-Cut",
      "unlockMission": "K-24",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "What is left of a vision that was not allowed to finish."
    },
    {
      "id": "hero.bru.brakk",
      "race": "brugholi",
      "name": "Brakk",
      "unlockMission": "B-06",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Held a dying tunnel. Loyal to the wrong dead."
    },
    {
      "id": "hero.bru.vetch",
      "race": "brugholi",
      "name": "Carrion-Speaker Vetch",
      "unlockMission": "B-12",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Doubled the human count so Kruul would not fly into the Ash."
    },
    {
      "id": "hero.bru.grath",
      "race": "brugholi",
      "name": "Grath",
      "unlockMission": "B-18",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "Large enough to break a wall, and refuses the people behind it."
    },
    {
      "id": "hero.bru.hale",
      "race": "brugholi",
      "name": "Dr. Ivo Hale",
      "unlockMission": "B-24",
      "silhouette": "campaign",
      "ability": "Carries the skill tree and set bonuses built in campaign.",
      "stats": {
        "level": 1
      },
      "role": "The one sleeper who woke up. A medic with a human lullaby stuck in the brood."
    }
  ],
  "equipment": [
    {
      "id": "gear.hum.vesper_1",
      "race": "humans",
      "name": "Vesper Edge",
      "slotRarity": "uncommon",
      "perk": "Vesper set piece. uncommon power.",
      "earnedAt": "H-02",
      "condition": "First clear of H-02."
    },
    {
      "id": "gear.hum.vesper_2",
      "race": "humans",
      "name": "Vesper Guard",
      "slotRarity": "rare",
      "perk": "Vesper set piece. rare power.",
      "earnedAt": "H-06",
      "condition": "First clear of H-06."
    },
    {
      "id": "gear.hum.vesper_3",
      "race": "humans",
      "name": "Vesper Band",
      "slotRarity": "epic",
      "perk": "Vesper set piece. epic power.",
      "earnedAt": "H-10",
      "condition": "First clear of H-10."
    },
    {
      "id": "gear.hum.vesper_4",
      "race": "humans",
      "name": "Vesper Core",
      "slotRarity": "legendary",
      "perk": "Vesper set piece. legendary power.",
      "earnedAt": "H-14",
      "condition": "First clear of H-14."
    },
    {
      "id": "gear.hum.vesper_5",
      "race": "humans",
      "name": "Vesper Crown",
      "slotRarity": "pristine",
      "perk": "Vesper set piece. pristine power.",
      "earnedAt": "H-18",
      "condition": "First clear of H-18."
    },
    {
      "id": "gear.cre.cradle_1",
      "race": "creators",
      "name": "Cradle Edge",
      "slotRarity": "uncommon",
      "perk": "Cradle set piece. uncommon power.",
      "earnedAt": "C-03",
      "condition": "First clear of C-03."
    },
    {
      "id": "gear.cre.cradle_2",
      "race": "creators",
      "name": "Cradle Guard",
      "slotRarity": "rare",
      "perk": "Cradle set piece. rare power.",
      "earnedAt": "C-07",
      "condition": "First clear of C-07."
    },
    {
      "id": "gear.cre.cradle_3",
      "race": "creators",
      "name": "Cradle Band",
      "slotRarity": "epic",
      "perk": "Cradle set piece. epic power.",
      "earnedAt": "C-11",
      "condition": "First clear of C-11."
    },
    {
      "id": "gear.cre.cradle_4",
      "race": "creators",
      "name": "Cradle Core",
      "slotRarity": "legendary",
      "perk": "Cradle set piece. legendary power.",
      "earnedAt": "C-15",
      "condition": "First clear of C-15."
    },
    {
      "id": "gear.cre.cradle_5",
      "race": "creators",
      "name": "Cradle Crown",
      "slotRarity": "pristine",
      "perk": "Cradle set piece. pristine power.",
      "earnedAt": "C-19",
      "condition": "First clear of C-19."
    },
    {
      "id": "gear.kam.lattice_1",
      "race": "kami",
      "name": "Lattice Edge",
      "slotRarity": "uncommon",
      "perk": "Lattice set piece. uncommon power.",
      "earnedAt": "K-04",
      "condition": "First clear of K-04."
    },
    {
      "id": "gear.kam.lattice_2",
      "race": "kami",
      "name": "Lattice Guard",
      "slotRarity": "rare",
      "perk": "Lattice set piece. rare power.",
      "earnedAt": "K-08",
      "condition": "First clear of K-08."
    },
    {
      "id": "gear.kam.lattice_3",
      "race": "kami",
      "name": "Lattice Band",
      "slotRarity": "epic",
      "perk": "Lattice set piece. epic power.",
      "earnedAt": "K-12",
      "condition": "First clear of K-12."
    },
    {
      "id": "gear.kam.lattice_4",
      "race": "kami",
      "name": "Lattice Core",
      "slotRarity": "legendary",
      "perk": "Lattice set piece. legendary power.",
      "earnedAt": "K-16",
      "condition": "First clear of K-16."
    },
    {
      "id": "gear.kam.lattice_5",
      "race": "kami",
      "name": "Lattice Crown",
      "slotRarity": "pristine",
      "perk": "Lattice set piece. pristine power.",
      "earnedAt": "K-20",
      "condition": "First clear of K-20."
    },
    {
      "id": "gear.bru.goreheart_1",
      "race": "brugholi",
      "name": "Goreheart Edge",
      "slotRarity": "uncommon",
      "perk": "Goreheart set piece. uncommon power.",
      "earnedAt": "B-02",
      "condition": "First clear of B-02."
    },
    {
      "id": "gear.bru.goreheart_2",
      "race": "brugholi",
      "name": "Goreheart Guard",
      "slotRarity": "rare",
      "perk": "Goreheart set piece. rare power.",
      "earnedAt": "B-06",
      "condition": "First clear of B-06."
    },
    {
      "id": "gear.bru.goreheart_3",
      "race": "brugholi",
      "name": "Goreheart Band",
      "slotRarity": "epic",
      "perk": "Goreheart set piece. epic power.",
      "earnedAt": "B-10",
      "condition": "First clear of B-10."
    },
    {
      "id": "gear.bru.goreheart_4",
      "race": "brugholi",
      "name": "Goreheart Core",
      "slotRarity": "legendary",
      "perk": "Goreheart set piece. legendary power.",
      "earnedAt": "B-14",
      "condition": "First clear of B-14."
    },
    {
      "id": "gear.bru.goreheart_5",
      "race": "brugholi",
      "name": "Goreheart Crown",
      "slotRarity": "pristine",
      "perk": "Goreheart set piece. pristine power.",
      "earnedAt": "B-18",
      "condition": "First clear of B-18."
    },
    {
      "id": "gear.hum.ark_1",
      "race": "humans",
      "name": "Ark Edge",
      "slotRarity": "uncommon",
      "perk": "Ark set piece. uncommon power.",
      "earnedAt": "H-03",
      "condition": "First clear of H-03."
    },
    {
      "id": "gear.hum.ark_2",
      "race": "humans",
      "name": "Ark Guard",
      "slotRarity": "rare",
      "perk": "Ark set piece. rare power.",
      "earnedAt": "H-07",
      "condition": "First clear of H-07."
    },
    {
      "id": "gear.hum.ark_3",
      "race": "humans",
      "name": "Ark Band",
      "slotRarity": "epic",
      "perk": "Ark set piece. epic power.",
      "earnedAt": "H-11",
      "condition": "First clear of H-11."
    },
    {
      "id": "gear.hum.ark_4",
      "race": "humans",
      "name": "Ark Core",
      "slotRarity": "legendary",
      "perk": "Ark set piece. legendary power.",
      "earnedAt": "H-15",
      "condition": "First clear of H-15."
    },
    {
      "id": "gear.hum.ark_5",
      "race": "humans",
      "name": "Ark Crown",
      "slotRarity": "pristine",
      "perk": "Ark set piece. pristine power.",
      "earnedAt": "H-19",
      "condition": "First clear of H-19."
    },
    {
      "id": "gear.cre.cinder_1",
      "race": "creators",
      "name": "Cinder Edge",
      "slotRarity": "uncommon",
      "perk": "Cinder set piece. uncommon power.",
      "earnedAt": "C-04",
      "condition": "First clear of C-04."
    },
    {
      "id": "gear.cre.cinder_2",
      "race": "creators",
      "name": "Cinder Guard",
      "slotRarity": "rare",
      "perk": "Cinder set piece. rare power.",
      "earnedAt": "C-08",
      "condition": "First clear of C-08."
    },
    {
      "id": "gear.cre.cinder_3",
      "race": "creators",
      "name": "Cinder Band",
      "slotRarity": "epic",
      "perk": "Cinder set piece. epic power.",
      "earnedAt": "C-12",
      "condition": "First clear of C-12."
    },
    {
      "id": "gear.cre.cinder_4",
      "race": "creators",
      "name": "Cinder Core",
      "slotRarity": "legendary",
      "perk": "Cinder set piece. legendary power.",
      "earnedAt": "C-16",
      "condition": "First clear of C-16."
    },
    {
      "id": "gear.cre.cinder_5",
      "race": "creators",
      "name": "Cinder Crown",
      "slotRarity": "pristine",
      "perk": "Cinder set piece. pristine power.",
      "earnedAt": "C-20",
      "condition": "First clear of C-20."
    }
  ],
  "campaigns": [
    {
      "race": "humans",
      "file": "campaign_humans.json",
      "title": "Earth Holds",
      "logline": "Elena Jackson keeps a pad, a list of names, and a gun she will aim too carefully.",
      "missions": [
        {
          "id": "H-01",
          "number": 1,
          "title": "Names on the Pad",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Names on the Pad",
            "text": "From the humans chair. Destroy 5 enemy units."
          },
          "setting": "Earth. Toxic river, ruin pads, a sky the color of old bandages.",
          "featured": "Names on the Pad",
          "objective": "Destroy 5 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Names on the Pad looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 10,
                "replay": 3,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "hard": {
                "firstClear": 50,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "nightmare": {
                "firstClear": 100,
                "replay": 32,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-02",
          "number": 2,
          "title": "The Ramp",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "The Ramp",
            "text": "From the humans chair. Hold for 1:14. Your hero is still standing."
          },
          "setting": "Earth. The service road back toward Vesper's bones.",
          "featured": "The Ramp",
          "objective": "Hold for 1:14. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "The Ramp looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 11,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 54,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 108,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              }
            },
            "equipment": "gear.hum.vesper_1",
            "unlockHero": null
          }
        },
        {
          "id": "H-03",
          "number": 3,
          "title": "Acceptable",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "Acceptable",
            "text": "From the humans chair. Finish a supply. Finish a reactor. Finish a barracks. Gather 1500 minerals."
          },
          "setting": "Qiraji. Qiraji. Red mesas and a target painted on the Civic Cradle.",
          "featured": "Acceptable",
          "objective": "Finish a supply. Finish a reactor. Finish a barracks. Gather 1500 minerals.",
          "bonusObjectives": "(1) Lose no more than 1 workers (2) Do it before 10:00",
          "cutscene_scripts": {
            "pre": [
              "Acceptable looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 12,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 58,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 116,
                "replay": 37,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              }
            },
            "equipment": "gear.hum.ark_1",
            "unlockHero": null
          }
        },
        {
          "id": "H-04",
          "number": 4,
          "title": "Gray Meridian",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "Gray Meridian",
            "text": "From the humans chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. Gray Meridian, a ceasefire that will not survive a vision.",
          "featured": "Gray Meridian",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Gray Meridian looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 13,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 62,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 124,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-05",
          "number": 5,
          "title": "Habitat Haven",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Habitat Haven",
            "text": "From the humans chair. Keep your main building above 60% HP. Hold for 1:30."
          },
          "setting": "Earth. Habitat Haven, the pad that still has a name.",
          "featured": "Habitat Haven",
          "objective": "Keep your main building above 60% HP. Hold for 1:30.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Habitat Haven looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 14,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 66,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 132,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-06",
          "number": 6,
          "title": "Mara's Count",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Mara's Count",
            "text": "From the humans chair. Destroy 10 enemy units."
          },
          "setting": "Qiraji. Qiraji. The crater where doors used to be.",
          "featured": "Mara's Count",
          "objective": "Destroy 10 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Mara's Count looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 15,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 35,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 70,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "nightmare": {
                "firstClear": 140,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              }
            },
            "equipment": "gear.hum.vesper_2",
            "unlockHero": "hero.hum.mara"
          }
        },
        {
          "id": "H-07",
          "number": 7,
          "title": "River Names",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "River Names",
            "text": "From the humans chair. Hold for 1:24. Your hero is still standing."
          },
          "setting": "Mahala. Fog on the river the Lattice drinks.",
          "featured": "River Names",
          "objective": "Hold for 1:24. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "River Names looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 16,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 37,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 74,
                "replay": 24,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 148,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 22
              }
            },
            "equipment": "gear.hum.ark_2",
            "unlockHero": null
          }
        },
        {
          "id": "H-08",
          "number": 8,
          "title": "Cinder's Shadow",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Cinder's Shadow",
            "text": "From the humans chair. Gather 720 minerals. Finish a barracks."
          },
          "setting": "Zygar. The ridge above the buried Ark.",
          "featured": "Cinder's Shadow",
          "objective": "Gather 720 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Cinder's Shadow looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 17,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 39,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 78,
                "replay": 25,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 156,
                "replay": 50,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 23
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-09",
          "number": 9,
          "title": "Sol's Kindness",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Sol's Kindness",
            "text": "From the humans chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. Toxic river, ruin pads, a sky the color of old bandages.",
          "featured": "Sol's Kindness",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Sol's Kindness looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 18,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 41,
                "replay": 13,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 82,
                "replay": 26,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 164,
                "replay": 52,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 24
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-10",
          "number": 10,
          "title": "The Second Aim",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "The Second Aim",
            "text": "From the humans chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Earth. The service road back toward Vesper's bones.",
          "featured": "The Second Aim",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "The Second Aim looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 19,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 43,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 86,
                "replay": 28,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 172,
                "replay": 55,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 25
              }
            },
            "equipment": "gear.hum.vesper_3",
            "unlockHero": null
          }
        },
        {
          "id": "H-11",
          "number": 11,
          "title": "Bay Seven",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Bay Seven",
            "text": "From the humans chair. Destroy 15 enemy units."
          },
          "setting": "Qiraji. Red mesas and a target painted on the Civic Cradle.",
          "featured": "Bay Seven",
          "objective": "Destroy 15 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Bay Seven looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 20,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 45,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 90,
                "replay": 29,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 13
              },
              "nightmare": {
                "firstClear": 180,
                "replay": 58,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 27
              }
            },
            "equipment": "gear.hum.ark_3",
            "unlockHero": null
          }
        },
        {
          "id": "H-12",
          "number": 12,
          "title": "Ren's Eleven",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Ren's Eleven",
            "text": "From the humans chair. Hold for 1:34. Your hero is still standing."
          },
          "setting": "Earth. Gray Meridian, a ceasefire that will not survive a vision.",
          "featured": "Ren's Eleven",
          "objective": "Hold for 1:34. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Ren's Eleven looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 21,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 47,
                "replay": 15,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 94,
                "replay": 30,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 188,
                "replay": 60,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 28
              }
            },
            "equipment": null,
            "unlockHero": "hero.hum.sol"
          }
        },
        {
          "id": "H-13",
          "number": 13,
          "title": "A Shorter War",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "A Shorter War",
            "text": "From the humans chair. Gather 920 minerals. Finish a barracks."
          },
          "setting": "Earth. Habitat Haven, the pad that still has a name.",
          "featured": "A Shorter War",
          "objective": "Gather 920 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "A Shorter War looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 22,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 49,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 98,
                "replay": 31,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 196,
                "replay": 63,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 29
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-14",
          "number": 14,
          "title": "The Manifest",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "The Manifest",
            "text": "From the humans chair. Destroy 3 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Qiraji. The crater where doors used to be.",
          "featured": "The Manifest",
          "objective": "Destroy 3 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "The Manifest looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 23,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 51,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 102,
                "replay": 33,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 204,
                "replay": 65,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 30
              }
            },
            "equipment": "gear.hum.vesper_4",
            "unlockHero": null
          }
        },
        {
          "id": "H-15",
          "number": 15,
          "title": "Doors, Not Guns",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Doors, Not Guns",
            "text": "From the humans chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Mahala. Fog on the river the Lattice drinks.",
          "featured": "Doors, Not Guns",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Doors, Not Guns looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 24,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 53,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 106,
                "replay": 34,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 212,
                "replay": 68,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 31
              }
            },
            "equipment": "gear.hum.ark_4",
            "unlockHero": null
          }
        },
        {
          "id": "H-16",
          "number": 16,
          "title": "Vesper Slide",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "Vesper Slide",
            "text": "From the humans chair. Destroy 20 enemy units."
          },
          "setting": "Zygar. The ridge above the buried Ark.",
          "featured": "Vesper Slide",
          "objective": "Destroy 20 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Vesper Slide looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 55,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 110,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              },
              "nightmare": {
                "firstClear": 220,
                "replay": 70,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 33
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-17",
          "number": 17,
          "title": "The Blank Groove",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "The Blank Groove",
            "text": "From the humans chair. Hold for 1:44. Your hero is still standing."
          },
          "setting": "Earth. Toxic river, ruin pads, a sky the color of old bandages.",
          "featured": "The Blank Groove",
          "objective": "Hold for 1:44. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "The Blank Groove looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 26,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 57,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 114,
                "replay": 36,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 228,
                "replay": 73,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 34
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-18",
          "number": 18,
          "title": "Pike Obeys",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Pike Obeys",
            "text": "From the humans chair. Gather 1120 minerals. Finish a barracks."
          },
          "setting": "Earth. The service road back toward Vesper's bones.",
          "featured": "Pike Obeys",
          "objective": "Gather 1120 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Pike Obeys looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 59,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 118,
                "replay": 38,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 236,
                "replay": 76,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 35
              }
            },
            "equipment": "gear.hum.vesper_5",
            "unlockHero": "hero.hum.pike"
          }
        },
        {
          "id": "H-19",
          "number": 19,
          "title": "Oren Walks In",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Oren Walks In",
            "text": "From the humans chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Qiraji. Red mesas and a target painted on the Civic Cradle.",
          "featured": "Oren Walks In",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Oren Walks In looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 28,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 61,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 122,
                "replay": 39,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 244,
                "replay": 78,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 36
              }
            },
            "equipment": "gear.hum.ark_5",
            "unlockHero": null
          }
        },
        {
          "id": "H-20",
          "number": 20,
          "title": "Hold the Living",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Hold the Living",
            "text": "From the humans chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Earth. Gray Meridian, a ceasefire that will not survive a vision.",
          "featured": "Hold the Living",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Hold the Living looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 63,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 126,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 252,
                "replay": 81,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 37
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-21",
          "number": 21,
          "title": "Ark at the Pad",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Ark at the Pad",
            "text": "From the humans chair. Destroy 25 enemy units."
          },
          "setting": "Earth. Habitat Haven, the pad that still has a name.",
          "featured": "Ark at the Pad",
          "objective": "Destroy 25 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Ark at the Pad looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 30,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 65,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 130,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              },
              "nightmare": {
                "firstClear": 260,
                "replay": 83,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 39
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-22",
          "number": 22,
          "title": "What the Ash Cost",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "What the Ash Cost",
            "text": "From the humans chair. Hold for 1:54. Your hero is still standing."
          },
          "setting": "Qiraji. The crater where doors used to be.",
          "featured": "What the Ash Cost",
          "objective": "Hold for 1:54. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "What the Ash Cost looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 67,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 134,
                "replay": 43,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 268,
                "replay": 86,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 40
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-23",
          "number": 23,
          "title": "Break Your Own Gun",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Break Your Own Gun",
            "text": "From the humans chair. Gather 1320 minerals. Finish a barracks."
          },
          "setting": "Mahala. Fog on the river the Lattice drinks.",
          "featured": "Break Your Own Gun",
          "objective": "Gather 1320 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Break Your Own Gun looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 32,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 69,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 138,
                "replay": 44,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 276,
                "replay": 88,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 41
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "H-24",
          "number": 24,
          "title": "Names That Stay",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Names That Stay",
            "text": "From the humans chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Zygar. The ridge above the buried Ark.",
          "featured": "Names That Stay",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Names That Stay looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 71,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 142,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 284,
                "replay": 91,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 42
              }
            },
            "equipment": null,
            "unlockHero": "hero.hum.oren"
          }
        },
        {
          "id": "H-25",
          "number": 25,
          "title": "We Are Not the Last",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "We Are Not the Last",
            "text": "From the humans chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Earth. Toxic river, ruin pads, a sky the color of old bandages.",
          "featured": "We Are Not the Last",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "We Are Not the Last looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 34,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "normal": {
                "firstClear": 73,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 146,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 292,
                "replay": 93,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 43
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        }
      ]
    },
    {
      "race": "creators",
      "file": "campaign_creators.json",
      "title": "The Cradle Doors",
      "logline": "General-01 was building frames that were not guns. The Ash arrives anyway.",
      "missions": [
        {
          "id": "C-01",
          "number": 1,
          "title": "Raise the Door",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Raise the Door",
            "text": "From the creators chair. Destroy 5 enemy units."
          },
          "setting": "Qiraji. The Civic Cradle, doors half-raised.",
          "featured": "Raise the Door",
          "objective": "Destroy 5 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Raise the Door looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 10,
                "replay": 3,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "hard": {
                "firstClear": 50,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "nightmare": {
                "firstClear": 100,
                "replay": 32,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-02",
          "number": 2,
          "title": "The Crater",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "The Crater",
            "text": "From the creators chair. Hold for 1:14. Your hero is still standing."
          },
          "setting": "Qiraji. The Ash crater, still hot.",
          "featured": "The Crater",
          "objective": "Hold for 1:14. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "The Crater looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 11,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 54,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 108,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-03",
          "number": 3,
          "title": "Frames With Names",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "Frames With Names",
            "text": "From the creators chair. Gather 520 minerals. Finish a barracks."
          },
          "setting": "Earth. A ceasefire heard through a damaged chorus.",
          "featured": "Frames With Names",
          "objective": "Gather 520 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Frames With Names looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 12,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 58,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 116,
                "replay": 37,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              }
            },
            "equipment": "gear.cre.cradle_1",
            "unlockHero": null
          }
        },
        {
          "id": "C-04",
          "number": 4,
          "title": "Chorus Lies",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "Chorus Lies",
            "text": "From the creators chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Mahala. The Vault mouth.",
          "featured": "Chorus Lies",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Chorus Lies looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 13,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 62,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 124,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              }
            },
            "equipment": "gear.cre.cinder_1",
            "unlockHero": null
          }
        },
        {
          "id": "C-05",
          "number": 5,
          "title": "Civic Heat",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Civic Heat",
            "text": "From the creators chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Zygar. A side tunnel that was not on the map.",
          "featured": "Civic Heat",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Civic Heat looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 14,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 66,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 132,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-06",
          "number": 6,
          "title": "Worker Ping",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Worker Ping",
            "text": "From the creators chair. Destroy 10 enemy units."
          },
          "setting": "Earth. The pad, when the Ark finally comes.",
          "featured": "Worker Ping",
          "objective": "Destroy 10 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Worker Ping looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 15,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 35,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 70,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "nightmare": {
                "firstClear": 140,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              }
            },
            "equipment": null,
            "unlockHero": "hero.cre.chorus"
          }
        },
        {
          "id": "C-07",
          "number": 7,
          "title": "Bay of Doors",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Bay of Doors",
            "text": "From the creators chair. Hold for 1:24. Your hero is still standing."
          },
          "setting": "Qiraji. The Civic Cradle, doors half-raised.",
          "featured": "Bay of Doors",
          "objective": "Hold for 1:24. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Bay of Doors looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 16,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 37,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 74,
                "replay": 24,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 148,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 22
              }
            },
            "equipment": "gear.cre.cradle_2",
            "unlockHero": null
          }
        },
        {
          "id": "C-08",
          "number": 8,
          "title": "Unarmed",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Unarmed",
            "text": "From the creators chair. Gather 720 minerals. Finish a barracks."
          },
          "setting": "Qiraji. The Ash crater, still hot.",
          "featured": "Unarmed",
          "objective": "Gather 720 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Unarmed looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 17,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 39,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 78,
                "replay": 25,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 156,
                "replay": 50,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 23
              }
            },
            "equipment": "gear.cre.cinder_2",
            "unlockHero": null
          }
        },
        {
          "id": "C-09",
          "number": 9,
          "title": "The Vault Key",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "The Vault Key",
            "text": "From the creators chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. A ceasefire heard through a damaged chorus.",
          "featured": "The Vault Key",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "The Vault Key looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 18,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 41,
                "replay": 13,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 82,
                "replay": 26,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 164,
                "replay": 52,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 24
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-10",
          "number": 10,
          "title": "Refuse Erasure",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Refuse Erasure",
            "text": "From the creators chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Mahala. The Vault mouth.",
          "featured": "Refuse Erasure",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Refuse Erasure looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 19,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 43,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 86,
                "replay": 28,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 172,
                "replay": 55,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 25
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-11",
          "number": 11,
          "title": "Sable's Line",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Sable's Line",
            "text": "From the creators chair. Destroy 15 enemy units."
          },
          "setting": "Zygar. A side tunnel that was not on the map.",
          "featured": "Sable's Line",
          "objective": "Destroy 15 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Sable's Line looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 20,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 45,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 90,
                "replay": 29,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 13
              },
              "nightmare": {
                "firstClear": 180,
                "replay": 58,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 27
              }
            },
            "equipment": "gear.cre.cradle_3",
            "unlockHero": null
          }
        },
        {
          "id": "C-12",
          "number": 12,
          "title": "Lumen Counts",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Lumen Counts",
            "text": "From the creators chair. Hold for 1:34. Your hero is still standing."
          },
          "setting": "Earth. The pad, when the Ark finally comes.",
          "featured": "Lumen Counts",
          "objective": "Hold for 1:34. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Lumen Counts looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 21,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 47,
                "replay": 15,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 94,
                "replay": 30,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 188,
                "replay": 60,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 28
              }
            },
            "equipment": "gear.cre.cinder_3",
            "unlockHero": "hero.cre.sable"
          }
        },
        {
          "id": "C-13",
          "number": 13,
          "title": "A Frame That Waits",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "A Frame That Waits",
            "text": "From the creators chair. Gather 920 minerals. Finish a barracks."
          },
          "setting": "Qiraji. The Civic Cradle, doors half-raised.",
          "featured": "A Frame That Waits",
          "objective": "Gather 920 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "A Frame That Waits looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 22,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 49,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 98,
                "replay": 31,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 196,
                "replay": 63,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 29
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-14",
          "number": 14,
          "title": "General's No",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "General's No",
            "text": "From the creators chair. Destroy 3 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Qiraji. The Ash crater, still hot.",
          "featured": "General's No",
          "objective": "Destroy 3 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "General's No looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 23,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 51,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 102,
                "replay": 33,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 204,
                "replay": 65,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 30
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-15",
          "number": 15,
          "title": "Cradle Ash",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Cradle Ash",
            "text": "From the creators chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Earth. A ceasefire heard through a damaged chorus.",
          "featured": "Cradle Ash",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Cradle Ash looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 24,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 53,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 106,
                "replay": 34,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 212,
                "replay": 68,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 31
              }
            },
            "equipment": "gear.cre.cradle_4",
            "unlockHero": null
          }
        },
        {
          "id": "C-16",
          "number": 16,
          "title": "Nineteen Days",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "Nineteen Days",
            "text": "From the creators chair. Destroy 20 enemy units."
          },
          "setting": "Mahala. The Vault mouth.",
          "featured": "Nineteen Days",
          "objective": "Destroy 20 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Nineteen Days looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 55,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 110,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              },
              "nightmare": {
                "firstClear": 220,
                "replay": 70,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 33
              }
            },
            "equipment": "gear.cre.cinder_4",
            "unlockHero": null
          }
        },
        {
          "id": "C-17",
          "number": 17,
          "title": "The Honest Seal",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "The Honest Seal",
            "text": "From the creators chair. Hold for 1:44. Your hero is still standing."
          },
          "setting": "Zygar. A side tunnel that was not on the map.",
          "featured": "The Honest Seal",
          "objective": "Hold for 1:44. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "The Honest Seal looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 26,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 57,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 114,
                "replay": 36,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 228,
                "replay": 73,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 34
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-18",
          "number": 18,
          "title": "Doorwright",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Doorwright",
            "text": "From the creators chair. Gather 1120 minerals. Finish a barracks."
          },
          "setting": "Earth. The pad, when the Ark finally comes.",
          "featured": "Doorwright",
          "objective": "Gather 1120 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Doorwright looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 59,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 118,
                "replay": 38,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 236,
                "replay": 76,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 35
              }
            },
            "equipment": null,
            "unlockHero": "hero.cre.lumen"
          }
        },
        {
          "id": "C-19",
          "number": 19,
          "title": "Last Sentence",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Last Sentence",
            "text": "From the creators chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Qiraji. The Civic Cradle, doors half-raised.",
          "featured": "Last Sentence",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Last Sentence looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 28,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 61,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 122,
                "replay": 39,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 244,
                "replay": 78,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 36
              }
            },
            "equipment": "gear.cre.cradle_5",
            "unlockHero": null
          }
        },
        {
          "id": "C-20",
          "number": 20,
          "title": "Not a Gun",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Not a Gun",
            "text": "From the creators chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Qiraji. The Ash crater, still hot.",
          "featured": "Not a Gun",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Not a Gun looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 63,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 126,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 252,
                "replay": 81,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 37
              }
            },
            "equipment": "gear.cre.cinder_5",
            "unlockHero": null
          }
        },
        {
          "id": "C-21",
          "number": 21,
          "title": "Reset Refused",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Reset Refused",
            "text": "From the creators chair. Destroy 25 enemy units."
          },
          "setting": "Earth. A ceasefire heard through a damaged chorus.",
          "featured": "Reset Refused",
          "objective": "Destroy 25 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Reset Refused looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 30,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 65,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 130,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              },
              "nightmare": {
                "firstClear": 260,
                "replay": 83,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 39
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-22",
          "number": 22,
          "title": "Garden Sentence",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Garden Sentence",
            "text": "From the creators chair. Hold for 1:54. Your hero is still standing."
          },
          "setting": "Mahala. The Vault mouth.",
          "featured": "Garden Sentence",
          "objective": "Hold for 1:54. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Garden Sentence looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 67,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 134,
                "replay": 43,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 268,
                "replay": 86,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 40
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-23",
          "number": 23,
          "title": "Stand in the Crater",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Stand in the Crater",
            "text": "From the creators chair. Gather 1320 minerals. Finish a barracks."
          },
          "setting": "Zygar. A side tunnel that was not on the map.",
          "featured": "Stand in the Crater",
          "objective": "Gather 1320 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Stand in the Crater looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 32,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 69,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 138,
                "replay": 44,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 276,
                "replay": 88,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 41
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "C-24",
          "number": 24,
          "title": "Names on Frames",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Names on Frames",
            "text": "From the creators chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. The pad, when the Ark finally comes.",
          "featured": "Names on Frames",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Names on Frames looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 71,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 142,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 284,
                "replay": 91,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 42
              }
            },
            "equipment": null,
            "unlockHero": "hero.cre.door"
          }
        },
        {
          "id": "C-25",
          "number": 25,
          "title": "The Door Stays",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "The Door Stays",
            "text": "From the creators chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Qiraji. The Civic Cradle, doors half-raised.",
          "featured": "The Door Stays",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "The Door Stays looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 34,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "normal": {
                "firstClear": 73,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 146,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 292,
                "replay": 93,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 43
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        }
      ]
    },
    {
      "race": "kami",
      "file": "campaign_kami.json",
      "title": "Cut the Sentence",
      "logline": "Zarael spends a life cutting the Lattice in half before it can finish a mouth.",
      "missions": [
        {
          "id": "K-01",
          "number": 1,
          "title": "Cut Short",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Cut Short",
            "text": "From the kami chair. Destroy 5 enemy units."
          },
          "setting": "Mahala. A vision cut before the second sentence.",
          "featured": "Cut Short",
          "objective": "Destroy 5 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Cut Short looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 10,
                "replay": 3,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "hard": {
                "firstClear": 50,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "nightmare": {
                "firstClear": 100,
                "replay": 32,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-02",
          "number": 2,
          "title": "Half a Vision",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Half a Vision",
            "text": "From the kami chair. Hold for 1:14. Your hero is still standing."
          },
          "setting": "Mahala. Fog rivers and glowing stone.",
          "featured": "Half a Vision",
          "objective": "Hold for 1:14. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Half a Vision looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 11,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 54,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 108,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-03",
          "number": 3,
          "title": "The Lattice Breathes",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "The Lattice Breathes",
            "text": "From the kami chair. Gather 520 minerals. Finish a barracks."
          },
          "setting": "Earth. Gray Meridian under psychic fire.",
          "featured": "The Lattice Breathes",
          "objective": "Gather 520 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "The Lattice Breathes looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 12,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 58,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 116,
                "replay": 37,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-04",
          "number": 4,
          "title": "Gray Fire",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "Gray Fire",
            "text": "From the kami chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Qiraji. The Vault, where Ysolde is the key.",
          "featured": "Gray Fire",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Gray Fire looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 13,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 62,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 124,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              }
            },
            "equipment": "gear.kam.lattice_1",
            "unlockHero": null
          }
        },
        {
          "id": "K-05",
          "number": 5,
          "title": "Ysolde Goes Freely",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Ysolde Goes Freely",
            "text": "From the kami chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Zygar. A lullaby that is not a Kami word.",
          "featured": "Ysolde Goes Freely",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Ysolde Goes Freely looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 14,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 66,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 132,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-06",
          "number": 6,
          "title": "She Said Taken",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "She Said Taken",
            "text": "From the kami chair. Destroy 10 enemy units."
          },
          "setting": "Earth. The Lattice asking Oren to stay.",
          "featured": "She Said Taken",
          "objective": "Destroy 10 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "She Said Taken looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 15,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 35,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 70,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "nightmare": {
                "firstClear": 140,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              }
            },
            "equipment": null,
            "unlockHero": "hero.kam.ysolde"
          }
        },
        {
          "id": "K-07",
          "number": 7,
          "title": "Ness and the Match",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Ness and the Match",
            "text": "From the kami chair. Hold for 1:24. Your hero is still standing."
          },
          "setting": "Mahala. A vision cut before the second sentence.",
          "featured": "Ness and the Match",
          "objective": "Hold for 1:24. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Ness and the Match looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 16,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 37,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 74,
                "replay": 24,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 148,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 22
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-08",
          "number": 8,
          "title": "Second Ash",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Second Ash",
            "text": "From the kami chair. Gather 720 minerals. Finish a barracks."
          },
          "setting": "Mahala. Fog rivers and glowing stone.",
          "featured": "Second Ash",
          "objective": "Gather 720 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Second Ash looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 17,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 39,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 78,
                "replay": 25,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 156,
                "replay": 50,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 23
              }
            },
            "equipment": "gear.kam.lattice_2",
            "unlockHero": null
          }
        },
        {
          "id": "K-09",
          "number": 9,
          "title": "A Sentence in Half",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "A Sentence in Half",
            "text": "From the kami chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. Gray Meridian under psychic fire.",
          "featured": "A Sentence in Half",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "A Sentence in Half looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 18,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 41,
                "replay": 13,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 82,
                "replay": 26,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 164,
                "replay": 52,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 24
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-10",
          "number": 10,
          "title": "Mouths in the Room",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Mouths in the Room",
            "text": "From the kami chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Qiraji. The Vault, where Ysolde is the key.",
          "featured": "Mouths in the Room",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Mouths in the Room looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 19,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 43,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 86,
                "replay": 28,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 172,
                "replay": 55,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 25
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-11",
          "number": 11,
          "title": "Ilen's Cut",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Ilen's Cut",
            "text": "From the kami chair. Destroy 15 enemy units."
          },
          "setting": "Zygar. A lullaby that is not a Kami word.",
          "featured": "Ilen's Cut",
          "objective": "Destroy 15 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Ilen's Cut looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 20,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 45,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 90,
                "replay": 29,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 13
              },
              "nightmare": {
                "firstClear": 180,
                "replay": 58,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 27
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-12",
          "number": 12,
          "title": "Fog River",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Fog River",
            "text": "From the kami chair. Hold for 1:34. Your hero is still standing."
          },
          "setting": "Earth. The Lattice asking Oren to stay.",
          "featured": "Fog River",
          "objective": "Hold for 1:34. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Fog River looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 21,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 47,
                "replay": 15,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 94,
                "replay": 30,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 188,
                "replay": 60,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 28
              }
            },
            "equipment": "gear.kam.lattice_3",
            "unlockHero": "hero.kam.ness"
          }
        },
        {
          "id": "K-13",
          "number": 13,
          "title": "Do Not Finish It",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Do Not Finish It",
            "text": "From the kami chair. Gather 920 minerals. Finish a barracks."
          },
          "setting": "Mahala. A vision cut before the second sentence.",
          "featured": "Do Not Finish It",
          "objective": "Gather 920 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Do Not Finish It looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 22,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 49,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 98,
                "replay": 31,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 196,
                "replay": 63,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 29
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-14",
          "number": 14,
          "title": "The Key's Silence",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "The Key's Silence",
            "text": "From the kami chair. Destroy 3 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Mahala. Fog rivers and glowing stone.",
          "featured": "The Key's Silence",
          "objective": "Destroy 3 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "The Key's Silence looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 23,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 51,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 102,
                "replay": 33,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 204,
                "replay": 65,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 30
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-15",
          "number": 15,
          "title": "Late to the Vault",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Late to the Vault",
            "text": "From the kami chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Earth. Gray Meridian under psychic fire.",
          "featured": "Late to the Vault",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Late to the Vault looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 24,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 53,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 106,
                "replay": 34,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 212,
                "replay": 68,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 31
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-16",
          "number": 16,
          "title": "Love, Interrupted",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "Love, Interrupted",
            "text": "From the kami chair. Destroy 20 enemy units."
          },
          "setting": "Qiraji. The Vault, where Ysolde is the key.",
          "featured": "Love, Interrupted",
          "objective": "Destroy 20 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Love, Interrupted looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 55,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 110,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              },
              "nightmare": {
                "firstClear": 220,
                "replay": 70,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 33
              }
            },
            "equipment": "gear.kam.lattice_4",
            "unlockHero": null
          }
        },
        {
          "id": "K-17",
          "number": 17,
          "title": "Psychic Fire",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "Psychic Fire",
            "text": "From the kami chair. Hold for 1:44. Your hero is still standing."
          },
          "setting": "Zygar. A lullaby that is not a Kami word.",
          "featured": "Psychic Fire",
          "objective": "Hold for 1:44. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Psychic Fire looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 26,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 57,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 114,
                "replay": 36,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 228,
                "replay": 73,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 34
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-18",
          "number": 18,
          "title": "Ceasefire Ash",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Ceasefire Ash",
            "text": "From the kami chair. Gather 1120 minerals. Finish a barracks."
          },
          "setting": "Earth. The Lattice asking Oren to stay.",
          "featured": "Ceasefire Ash",
          "objective": "Gather 1120 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Ceasefire Ash looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 59,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 118,
                "replay": 38,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 236,
                "replay": 76,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 35
              }
            },
            "equipment": null,
            "unlockHero": "hero.kam.ilen"
          }
        },
        {
          "id": "K-19",
          "number": 19,
          "title": "Oren Is Asked",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Oren Is Asked",
            "text": "From the kami chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Mahala. A vision cut before the second sentence.",
          "featured": "Oren Is Asked",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Oren Is Asked looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 28,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 61,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 122,
                "replay": 39,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 244,
                "replay": 78,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 36
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-20",
          "number": 20,
          "title": "Stay or Cut",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "Stay or Cut",
            "text": "From the kami chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Mahala. Fog rivers and glowing stone.",
          "featured": "Stay or Cut",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Stay or Cut looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 63,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 126,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 252,
                "replay": 81,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 37
              }
            },
            "equipment": "gear.kam.lattice_5",
            "unlockHero": null
          }
        },
        {
          "id": "K-21",
          "number": 21,
          "title": "Every Mouth",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Every Mouth",
            "text": "From the kami chair. Destroy 25 enemy units."
          },
          "setting": "Earth. Gray Meridian under psychic fire.",
          "featured": "Every Mouth",
          "objective": "Destroy 25 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Every Mouth looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 30,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 65,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 130,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              },
              "nightmare": {
                "firstClear": 260,
                "replay": 83,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 39
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-22",
          "number": 22,
          "title": "The Unfinished",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "The Unfinished",
            "text": "From the kami chair. Hold for 1:54. Your hero is still standing."
          },
          "setting": "Qiraji. The Vault, where Ysolde is the key.",
          "featured": "The Unfinished",
          "objective": "Hold for 1:54. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "The Unfinished looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 67,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 134,
                "replay": 43,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 268,
                "replay": 86,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 40
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-23",
          "number": 23,
          "title": "Zarael Arrives",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Zarael Arrives",
            "text": "From the kami chair. Gather 1320 minerals. Finish a barracks."
          },
          "setting": "Zygar. A lullaby that is not a Kami word.",
          "featured": "Zarael Arrives",
          "objective": "Gather 1320 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Zarael Arrives looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 32,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 69,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 138,
                "replay": 44,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 276,
                "replay": 88,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 41
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "K-24",
          "number": 24,
          "title": "Cut Again",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Cut Again",
            "text": "From the kami chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. The Lattice asking Oren to stay.",
          "featured": "Cut Again",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Cut Again looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 71,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 142,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 284,
                "replay": 91,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 42
              }
            },
            "equipment": null,
            "unlockHero": "hero.kam.lattice"
          }
        },
        {
          "id": "K-25",
          "number": 25,
          "title": "The Lattice Closes",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "The Lattice Closes",
            "text": "From the kami chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Mahala. A vision cut before the second sentence.",
          "featured": "The Lattice Closes",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "The Lattice Closes looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 34,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "normal": {
                "firstClear": 73,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 146,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 292,
                "replay": 93,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 43
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        }
      ]
    },
    {
      "race": "brugholi",
      "file": "campaign_brugholi.json",
      "title": "Learn to Wait",
      "logline": "Kruul hides the Ark and the word wait. The brood is hungry for both.",
      "missions": [
        {
          "id": "B-01",
          "number": 1,
          "title": "Learn Wait",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Learn Wait",
            "text": "From the brugholi chair. Destroy 5 enemy units."
          },
          "setting": "Zygar. Black glass, a buried cryo-ship, the word wait.",
          "featured": "Learn Wait",
          "objective": "Destroy 5 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Learn Wait looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 10,
                "replay": 3,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "hard": {
                "firstClear": 50,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "nightmare": {
                "firstClear": 100,
                "replay": 32,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-02",
          "number": 2,
          "title": "Bury the Ark",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "Bury the Ark",
            "text": "From the brugholi chair. Hold for 1:14. Your hero is still standing."
          },
          "setting": "Zygar. Half a warren and the wrong dead.",
          "featured": "Bury the Ark",
          "objective": "Hold for 1:14. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Bury the Ark looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 11,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 54,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 108,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              }
            },
            "equipment": "gear.bru.goreheart_1",
            "unlockHero": null
          }
        },
        {
          "id": "B-03",
          "number": 3,
          "title": "Half a Warren",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "Half a Warren",
            "text": "From the brugholi chair. Gather 520 minerals. Finish a barracks."
          },
          "setting": "Qiraji. A sky bright enough to be a second sun.",
          "featured": "Half a Warren",
          "objective": "Gather 520 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Half a Warren looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 12,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 58,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "nightmare": {
                "firstClear": 116,
                "replay": 37,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-04",
          "number": 4,
          "title": "More Than They Are",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": "ash",
          "lore_unlock": {
            "title": "More Than They Are",
            "text": "From the brugholi chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. The pad, seen from a height Vetch does not trust.",
          "featured": "More Than They Are",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "More Than They Are looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 13,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 1
              },
              "normal": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 62,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 124,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-05",
          "number": 5,
          "title": "The Side Tunnel",
          "act": 1,
          "actLabel": "The Opening",
          "crossover": null,
          "lore_unlock": {
            "title": "The Side Tunnel",
            "text": "From the brugholi chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Mahala. A sentence the brood was never meant to finish.",
          "featured": "The Side Tunnel",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "The Side Tunnel looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 14,
                "replay": 4,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "hard": {
                "firstClear": 66,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "nightmare": {
                "firstClear": 132,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-06",
          "number": 6,
          "title": "Enough",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Enough",
            "text": "From the brugholi chair. Destroy 10 enemy units."
          },
          "setting": "Earth. The Ark's door, and Grath not going in.",
          "featured": "Enough",
          "objective": "Destroy 10 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Enough looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 15,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 35,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 70,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "nightmare": {
                "firstClear": 140,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              }
            },
            "equipment": "gear.bru.goreheart_2",
            "unlockHero": "hero.bru.brakk"
          }
        },
        {
          "id": "B-07",
          "number": 7,
          "title": "Brakk's Dead",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Brakk's Dead",
            "text": "From the brugholi chair. Hold for 1:24. Your hero is still standing."
          },
          "setting": "Zygar. Black glass, a buried cryo-ship, the word wait.",
          "featured": "Brakk's Dead",
          "objective": "Hold for 1:24. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Brakk's Dead looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 16,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 37,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 74,
                "replay": 24,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 148,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 22
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-08",
          "number": 8,
          "title": "Vetch Shakes",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Vetch Shakes",
            "text": "From the brugholi chair. Gather 720 minerals. Finish a barracks."
          },
          "setting": "Zygar. Half a warren and the wrong dead.",
          "featured": "Vetch Shakes",
          "objective": "Gather 720 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Vetch Shakes looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 17,
                "replay": 5,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 39,
                "replay": 12,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "hard": {
                "firstClear": 78,
                "replay": 25,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 11
              },
              "nightmare": {
                "firstClear": 156,
                "replay": 50,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 23
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-09",
          "number": 9,
          "title": "A Doubled Count",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "A Doubled Count",
            "text": "From the brugholi chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Qiraji. A sky bright enough to be a second sun.",
          "featured": "A Doubled Count",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "A Doubled Count looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 18,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 41,
                "replay": 13,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 82,
                "replay": 26,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 164,
                "replay": 52,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 24
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-10",
          "number": 10,
          "title": "Grath's Lullaby",
          "act": 2,
          "actLabel": "The Ash",
          "crossover": null,
          "lore_unlock": {
            "title": "Grath's Lullaby",
            "text": "From the brugholi chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Earth. The pad, seen from a height Vetch does not trust.",
          "featured": "Grath's Lullaby",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Grath's Lullaby looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 19,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 2
              },
              "normal": {
                "firstClear": 43,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 86,
                "replay": 28,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 12
              },
              "nightmare": {
                "firstClear": 172,
                "replay": 55,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 25
              }
            },
            "equipment": "gear.bru.goreheart_3",
            "unlockHero": null
          }
        },
        {
          "id": "B-11",
          "number": 11,
          "title": "Do Not Dig",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Do Not Dig",
            "text": "From the brugholi chair. Destroy 15 enemy units."
          },
          "setting": "Mahala. A sentence the brood was never meant to finish.",
          "featured": "Do Not Dig",
          "objective": "Destroy 15 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Do Not Dig looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 20,
                "replay": 6,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 45,
                "replay": 14,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 6
              },
              "hard": {
                "firstClear": 90,
                "replay": 29,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 13
              },
              "nightmare": {
                "firstClear": 180,
                "replay": 58,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 27
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-12",
          "number": 12,
          "title": "The Metal Box",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "The Metal Box",
            "text": "From the brugholi chair. Hold for 1:34. Your hero is still standing."
          },
          "setting": "Earth. The Ark's door, and Grath not going in.",
          "featured": "The Metal Box",
          "objective": "Hold for 1:34. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "The Metal Box looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 21,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 47,
                "replay": 15,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 94,
                "replay": 30,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 188,
                "replay": 60,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 28
              }
            },
            "equipment": null,
            "unlockHero": "hero.bru.vetch"
          }
        },
        {
          "id": "B-13",
          "number": 13,
          "title": "Eat, Then Talk",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Eat, Then Talk",
            "text": "From the brugholi chair. Gather 920 minerals. Finish a barracks."
          },
          "setting": "Zygar. Black glass, a buried cryo-ship, the word wait.",
          "featured": "Eat, Then Talk",
          "objective": "Gather 920 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Eat, Then Talk looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 22,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 49,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 98,
                "replay": 31,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 14
              },
              "nightmare": {
                "firstClear": 196,
                "replay": 63,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 29
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-14",
          "number": 14,
          "title": "Sky Too Bright",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Sky Too Bright",
            "text": "From the brugholi chair. Destroy 3 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Zygar. Half a warren and the wrong dead.",
          "featured": "Sky Too Bright",
          "objective": "Destroy 3 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "Sky Too Bright looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 23,
                "replay": 7,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 51,
                "replay": 16,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 102,
                "replay": 33,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 204,
                "replay": 65,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 30
              }
            },
            "equipment": "gear.bru.goreheart_4",
            "unlockHero": null
          }
        },
        {
          "id": "B-15",
          "number": 15,
          "title": "Children's Route",
          "act": 3,
          "actLabel": "The False Sky",
          "crossover": null,
          "lore_unlock": {
            "title": "Children's Route",
            "text": "From the brugholi chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Qiraji. A sky bright enough to be a second sun.",
          "featured": "Children's Route",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "Children's Route looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 24,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 53,
                "replay": 17,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 7
              },
              "hard": {
                "firstClear": 106,
                "replay": 34,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 15
              },
              "nightmare": {
                "firstClear": 212,
                "replay": 68,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 31
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-16",
          "number": 16,
          "title": "Hale Awake",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "Hale Awake",
            "text": "From the brugholi chair. Destroy 20 enemy units."
          },
          "setting": "Earth. The pad, seen from a height Vetch does not trust.",
          "featured": "Hale Awake",
          "objective": "Destroy 20 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Hale Awake looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 25,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 55,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 110,
                "replay": 35,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 16
              },
              "nightmare": {
                "firstClear": 220,
                "replay": 70,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 33
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-17",
          "number": 17,
          "title": "Four Hundred Sleepers",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": "vault",
          "lore_unlock": {
            "title": "Four Hundred Sleepers",
            "text": "From the brugholi chair. Hold for 1:44. Your hero is still standing."
          },
          "setting": "Mahala. A sentence the brood was never meant to finish.",
          "featured": "Four Hundred Sleepers",
          "objective": "Hold for 1:44. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Four Hundred Sleepers looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 26,
                "replay": 8,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 3
              },
              "normal": {
                "firstClear": 57,
                "replay": 18,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 114,
                "replay": 36,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 228,
                "replay": 73,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 34
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-18",
          "number": 18,
          "title": "The Wrong Dead",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "The Wrong Dead",
            "text": "From the brugholi chair. Gather 1120 minerals. Finish a barracks."
          },
          "setting": "Earth. The Ark's door, and Grath not going in.",
          "featured": "The Wrong Dead",
          "objective": "Gather 1120 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "The Wrong Dead looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 27,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 59,
                "replay": 19,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 8
              },
              "hard": {
                "firstClear": 118,
                "replay": 38,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 17
              },
              "nightmare": {
                "firstClear": 236,
                "replay": 76,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 35
              }
            },
            "equipment": "gear.bru.goreheart_5",
            "unlockHero": "hero.bru.grath"
          }
        },
        {
          "id": "B-19",
          "number": 19,
          "title": "A Better Order",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "A Better Order",
            "text": "From the brugholi chair. Destroy 2 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Zygar. Black glass, a buried cryo-ship, the word wait.",
          "featured": "A Better Order",
          "objective": "Destroy 2 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "A Better Order looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 28,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 61,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 122,
                "replay": 39,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 244,
                "replay": 78,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 36
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-20",
          "number": 20,
          "title": "The Door Unbroken",
          "act": 4,
          "actLabel": "The Vault",
          "crossover": null,
          "lore_unlock": {
            "title": "The Door Unbroken",
            "text": "From the brugholi chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Zygar. Half a warren and the wrong dead.",
          "featured": "The Door Unbroken",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "The Door Unbroken looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 29,
                "replay": 9,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 63,
                "replay": 20,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 126,
                "replay": 40,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 18
              },
              "nightmare": {
                "firstClear": 252,
                "replay": 81,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 37
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-21",
          "number": 21,
          "title": "Ark to Earth",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Ark to Earth",
            "text": "From the brugholi chair. Destroy 25 enemy units."
          },
          "setting": "Qiraji. A sky bright enough to be a second sun.",
          "featured": "Ark to Earth",
          "objective": "Destroy 25 enemy units.",
          "bonusObjectives": "(1) Lose no more than 2 workers (2) Do it before 8:00",
          "cutscene_scripts": {
            "pre": [
              "Ark to Earth looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 30,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 65,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 9
              },
              "hard": {
                "firstClear": 130,
                "replay": 42,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 19
              },
              "nightmare": {
                "firstClear": 260,
                "replay": 83,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 39
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-22",
          "number": 22,
          "title": "Wait, Again",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Wait, Again",
            "text": "From the brugholi chair. Hold for 1:54. Your hero is still standing."
          },
          "setting": "Earth. The pad, seen from a height Vetch does not trust.",
          "featured": "Wait, Again",
          "objective": "Hold for 1:54. Your hero is still standing.",
          "bonusObjectives": "(1) Destroy 2 enemy buildings (2) Keep your main building above 80% HP",
          "cutscene_scripts": {
            "pre": [
              "Wait, Again looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 31,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 67,
                "replay": 21,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 134,
                "replay": 43,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 268,
                "replay": 86,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 40
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-23",
          "number": 23,
          "title": "Not a Warpath",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "Not a Warpath",
            "text": "From the brugholi chair. Gather 1320 minerals. Finish a barracks."
          },
          "setting": "Mahala. A sentence the brood was never meant to finish.",
          "featured": "Not a Warpath",
          "objective": "Gather 1320 minerals. Finish a barracks.",
          "bonusObjectives": "(1) Finish a supply (2) Lose no more than 0 workers",
          "cutscene_scripts": {
            "pre": [
              "Not a Warpath looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 32,
                "replay": 10,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 69,
                "replay": 22,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 138,
                "replay": 44,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 20
              },
              "nightmare": {
                "firstClear": 276,
                "replay": 88,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 41
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        },
        {
          "id": "B-24",
          "number": 24,
          "title": "The Last Large",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "The Last Large",
            "text": "From the brugholi chair. Destroy 1 enemy buildings. Destroy 5 enemy units."
          },
          "setting": "Earth. The Ark's door, and Grath not going in.",
          "featured": "The Last Large",
          "objective": "Destroy 1 enemy buildings. Destroy 5 enemy units.",
          "bonusObjectives": "(1) Do it before 10:00 (2) Your hero is still standing",
          "cutscene_scripts": {
            "pre": [
              "The Last Large looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 33,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 4
              },
              "normal": {
                "firstClear": 71,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 142,
                "replay": 45,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 284,
                "replay": 91,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 42
              }
            },
            "equipment": null,
            "unlockHero": "hero.bru.hale"
          }
        },
        {
          "id": "B-25",
          "number": 25,
          "title": "The Living Eat",
          "act": 5,
          "actLabel": "The Last Days",
          "crossover": null,
          "lore_unlock": {
            "title": "The Living Eat",
            "text": "From the brugholi chair. Keep your main building above 60% HP. Hold for 2:00."
          },
          "setting": "Zygar. Black glass, a buried cryo-ship, the word wait.",
          "featured": "The Living Eat",
          "objective": "Keep your main building above 60% HP. Hold for 2:00.",
          "bonusObjectives": "(1) Destroy 8 enemy units (2) Gather 500 minerals",
          "cutscene_scripts": {
            "pre": [
              "The Living Eat looks at the map and does not like the quiet.",
              "Commander. This one has a cost."
            ],
            "mid": [
              "The line bends. Nobody calls it a victory yet."
            ],
            "post": [
              "Remember the name. The next mission will spend it."
            ]
          },
          "rewards": {
            "tokens": {
              "easy": {
                "firstClear": 34,
                "replay": 11,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 5
              },
              "normal": {
                "firstClear": 73,
                "replay": 23,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 10
              },
              "hard": {
                "firstClear": 146,
                "replay": 47,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 21
              },
              "nightmare": {
                "firstClear": 292,
                "replay": 93,
                "perBonusObjective": 4,
                "noHeroDeath": 5,
                "defeat": 43
              }
            },
            "equipment": null,
            "unlockHero": null
          }
        }
      ]
    }
  ],
  "canonTimeline": [
    {
      "step": 1,
      "beat": "The openings",
      "missions": [
        "H-01",
        "H-02",
        "C-01",
        "K-01",
        "B-01"
      ]
    },
    {
      "step": 2,
      "beat": "The Ash",
      "missions": [
        "H-03",
        "C-02",
        "C-03"
      ]
    },
    {
      "step": 3,
      "beat": "Gray Meridian",
      "missions": [
        "H-04",
        "C-04",
        "K-04"
      ]
    },
    {
      "step": 4,
      "beat": "The Vault",
      "missions": [
        "C-16",
        "K-06",
        "K-16"
      ]
    },
    {
      "step": 5,
      "beat": "The side tunnel",
      "missions": [
        "H-05",
        "B-05"
      ]
    },
    {
      "step": 6,
      "beat": "The last days",
      "missions": [
        "H-25",
        "C-25",
        "K-25",
        "B-25"
      ]
    }
  ]
};
