import type { CardEffect, CardType, ElementType, OwnedCard, PowerTrigger, RarityType } from '../types/card.ts';

export interface CardDefinitionV1 {
  id: string;
  name: string;
  element: ElementType;
  rarity: RarityType;
  cardType: CardType;
  energyCost: number;
  effects: CardEffect[];
  powerTriggers?: PowerTrigger[];
  effectText: string;
  loreText: string;
}

export const cardDefinitionsV1: CardDefinitionV1[
  {
    "id": "fire-ember-slash",
    "name": "Ember Slash",
    "element": "fire",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      },
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 3,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      }
    ],
    "effectText": "Burn 1. Deal 3 damage.",
    "loreText": "A spark from the first forge still bites."
  },
  {
    "id": "fire-cinder-guard",
    "name": "Cinder Guard",
    "element": "fire",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      }
    ],
    "effectText": "Gain 5 Block. Burn 1.",
    "loreText": "Ash gathers where the flame refuses to die."
  },
  {
    "id": "fire-flame-juggler",
    "name": "Ashen Duelist",
    "element": "fire",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerCard": 1,
        "maxBonus": 4,
        "hits": 2,
        "damageType": "attack"
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      }
    ],
    "effectText": "Burn 1. Combo: strike twice.",
    "loreText": "A practiced blade turns every ember into an opening."
  },
  {
    "id": "fire-scorch-script",
    "name": "Scorching Sigil",
    "element": "fire",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 2
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 1,
        "status": "burn",
        "damagePerStack": 2,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Burn 2. Damage scales with Burn.",
    "loreText": "Runes flare brighter as the air grows thin."
  },
  {
    "id": "fire-inferno-heart",
    "name": "Inferno Heart",
    "element": "fire",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_card_played",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "burn",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "First card each turn: Burn 1.",
    "loreText": "A coal from the first dawn still beats beneath the ash."
  },
  {
    "id": "fire-eternal-phoenix",
    "name": "The Eternal Phoenix",
    "element": "fire",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 2
      },
      {
        "kind": "detonate_burn",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Burn 2. Explode all Burn.",
    "loreText": "Even the final ash remembers how to rise."
  },
  {
    "id": "water-river-parry",
    "name": "River Parry",
    "element": "water",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 4
      }
    ],
    "effectText": "Weaken 1. Steal 4 Block.",
    "loreText": "The river bends rather than breaks against iron."
  },
  {
    "id": "water-riptide-cut",
    "name": "Riptide Cut",
    "element": "water",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 3,
        "damagePerCard": 1,
        "maxBonus": 4,
        "hits": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Combo strike.",
    "loreText": "A sudden current leaves no time to brace."
  },
  {
    "id": "water-frostbind",
    "name": "Frostbind",
    "element": "water",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      },
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 3,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      }
    ],
    "effectText": "Freeze 1. Deal 3 damage.",
    "loreText": "Stillness falls faster than the winter tide."
  },
  {
    "id": "water-tidal-ward",
    "name": "Tidal Ward",
    "element": "water",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 6
      }
    ],
    "effectText": "Weaken 1. Steal 6 Block.",
    "loreText": "The river bends rather than breaks against iron."
  },
  {
    "id": "water-glacier-mirror",
    "name": "Glacier Mirror",
    "element": "water",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "Turn start: Weaken 1.",
    "loreText": "The glacier remembers every blow."
  },
  {
    "id": "water-leviathan-oath",
    "name": "Oath of the Deep",
    "element": "water",
    "rarity": "legendary",
    "cardType": "power",
    "energyCost": 4,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_battle"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "freeze",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "Once per battle: Freeze 1.",
    "loreText": "The deep makes one promise, and never breaks it."
  },
  {
    "id": "nature-thorn-whip",
    "name": "Thorn Whip",
    "element": "nature",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 3,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      }
    ],
    "effectText": "Poison 2. Deal 3 damage.",
    "loreText": "Every thorn carries the forest's quiet warning."
  },
  {
    "id": "nature-sapling-ritual",
    "name": "Sapling Ritual",
    "element": "nature",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 1
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 2
      }
    ],
    "effectText": "Poison 1. Gain Regeneration 2.",
    "loreText": "A small root can split the oldest stone."
  },
  {
    "id": "nature-spore-cloud",
    "name": "Spore Cloud",
    "element": "nature",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 1
      }
    ],
    "effectText": "Poison 3. Detonate Poison.",
    "loreText": "The forest exhales, and the rot begins."
  },
  {
    "id": "nature-elder-bloom",
    "name": "Elder Bloom",
    "element": "nature",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 1
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 5
      }
    ],
    "effectText": "Poison 1. Heal 5 HP.",
    "loreText": "A thousand springs bloom in a single breath."
  },
  {
    "id": "nature-wildheart-cycle",
    "name": "Wildheart Cycle",
    "element": "nature",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "poison",
            "stacks": 1
          },
          {
            "kind": "heal",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "Turn start: Poison 1 and heal 2.",
    "loreText": "Life returns in circles, never in straight lines."
  },
  {
    "id": "nature-worldroot-titan",
    "name": "Worldroot Guardian",
    "element": "nature",
    "rarity": "legendary",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 9,
        "damagePerKill": 1,
        "maxBonus": 6,
        "damageType": "attack"
      }
    ],
    "effectText": "Poison 3. Damage grows with kills.",
    "loreText": "The oldest root remembers the shape of every kingdom."
  },
  {
    "id": "lightning-arc-bolt",
    "name": "Arc Bolt",
    "element": "lightning",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 2,
        "damageType": "attack",
        "hits": 2,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      }
    ],
    "effectText": "Strike twice for 2 damage.",
    "loreText": "A flash divides the dark before thunder speaks."
  },
  {
    "id": "lightning-static-step",
    "name": "Static Step",
    "element": "lightning",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "stun",
        "stacks": 1
      },
      {
        "kind": "charge_damage",
        "target": "single_enemy",
        "maxEnergy": 1,
        "damagePerEnergy": 3,
        "damageType": "spell"
      }
    ],
    "effectText": "Stun 1. Spend 1 Energy to strike.",
    "loreText": "A charged step can turn retreat into momentum."
  },
  {
    "id": "lightning-chain-reaction",
    "name": "Chain Reaction",
    "element": "lightning",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 2,
        "dieSides": 4,
        "baseDamage": 2,
        "damagePerPoint": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Vulnerable 1. Roll 2d4 damage.",
    "loreText": "One spark is all the storm needs."
  },
  {
    "id": "lightning-thunderhead",
    "name": "Thunderhead",
    "element": "lightning",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "vulnerable",
            "stacks": 1
          },
          {
            "kind": "draw",
            "target": "self",
            "amount": 1
          }
        ]
      }
    ],
    "effectText": "Turn start: Vulnerable 1; draw 1.",
    "loreText": "The storm gathers thoughts faster than lightning."
  },
  {
    "id": "lightning-storm-conduit",
    "name": "Storm Conduit",
    "element": "lightning",
    "rarity": "legendary",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_damage_dealt",
        "limit": {
          "type": "once_per_battle"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "stun",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "First hit each battle: Stun 1.",
    "loreText": "A living circuit channels the storm without end."
  },
  {
    "id": "lightning-tempest-sovereign",
    "name": "Tempest Sovereign",
    "element": "lightning",
    "rarity": "mythic",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 3,
        "dieSides": 6,
        "baseDamage": 4,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Roll 3d6 for a heavy strike.",
    "loreText": "The storm takes a crown from the sky itself."
  },
  {
    "id": "earth-flint-bash",
    "name": "Flint Bash",
    "element": "earth",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 4,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      }
    ],
    "effectText": "Gain 3 Block. Deal 4 damage.",
    "loreText": "A simple strike, older than the mountains."
  },
  {
    "id": "earth-stonewall",
    "name": "Stonewall",
    "element": "earth",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 8
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      }
    ],
    "effectText": "Gain 8 Block. Weaken 1.",
    "loreText": "The mountain does not negotiate."
  },
  {
    "id": "earth-granite-bastion",
    "name": "Granite Bastion",
    "element": "earth",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 10
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Gain 10 Block. Steal 3 Block.",
    "loreText": "Stone remembers how to stand."
  },
  {
    "id": "earth-seismic-pulse",
    "name": "Seismic Pulse",
    "element": "earth",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "stun",
        "stacks": 1
      },
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 4,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      }
    ],
    "effectText": "Stun 1. Deal 4 damage.",
    "loreText": "The deep earth answers with a measured tremor."
  },
  {
    "id": "earth-tectonic-slam",
    "name": "Tectonic Slam",
    "element": "earth",
    "rarity": "epic",
    "cardType": "attack",
    "energyCost": 3,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 10,
        "damagePerKill": 1,
        "maxBonus": 6,
        "damageType": "attack"
      }
    ],
    "effectText": "Gain 5 Block. Damage grows with kills.",
    "loreText": "Continents move for a single decisive blow."
  },
  {
    "id": "earth-mountain-king",
    "name": "The Mountain King",
    "element": "earth",
    "rarity": "legendary",
    "cardType": "power",
    "energyCost": 4,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 6
          },
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "Turn start: gain 6 Block; Weaken 1.",
    "loreText": "The throne is carved from the spine of the world."
  },
  {
    "id": "light-dawn-spark",
    "name": "Dawn Spark",
    "element": "light",
    "rarity": "common",
    "cardType": "spell",
    "energyCost": 1,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 3,
        "selfDamageOnTails": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Heal 2. Flip for 9 or 3 damage.",
    "loreText": "The first light needs no witness."
  },
  {
    "id": "light-radiant-cover",
    "name": "Radiant Cover",
    "element": "light",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      }
    ],
    "effectText": "Heal 2 HP. Weaken 1.",
    "loreText": "A quiet radiance drives the shadow back."
  },
  {
    "id": "light-sunfire-aegis",
    "name": "Sunfire Aegis",
    "element": "light",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      }
    ],
    "effectText": "Gain 7 Block. Vulnerable 1.",
    "loreText": "A shield that teaches its bearer to strike."
  },
  {
    "id": "light-purifying-ray",
    "name": "Purifying Ray",
    "element": "light",
    "rarity": "epic",
    "cardType": "spell",
    "energyCost": 3,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      }
    ],
    "effectText": "Heal 3 HP. Vulnerable 1.",
    "loreText": "A clear ray cuts through corruption."
  },
  {
    "id": "light-choir-of-wardens",
    "name": "Choir of Wardens",
    "element": "light",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_block_gained",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "First Block each turn: Weaken 1.",
    "loreText": "Their song turns courage into shelter."
  },
  {
    "id": "light-celestial-edict",
    "name": "Celestial Edict",
    "element": "light",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 10,
        "damagePerKill": 1,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Weaken 2. Damage grows with kills.",
    "loreText": "The heavens speak, and even tyrants lower their gaze."
  },
  {
    "id": "dark-umbral-cut",
    "name": "Umbral Cut",
    "element": "dark",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 10,
        "tailsDamage": 4,
        "selfDamageOnTails": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Flip for attack damage.",
    "loreText": "A blade drawn from the space between heartbeats."
  },
  {
    "id": "dark-blood-price",
    "name": "Blood Price",
    "element": "dark",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 2,
        "minRemaining": 1
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 2
      }
    ],
    "effectText": "Pay 2 HP. Vulnerable 2.",
    "loreText": "Power is never free beneath the veil."
  },
  {
    "id": "dark-shadow-pact",
    "name": "Shadow Pact",
    "element": "dark",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 0,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 3,
        "minRemaining": 1
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      }
    ],
    "effectText": "Pay 3 HP. Weaken 2.",
    "loreText": "The abyss always pays in full, if you pay first."
  },
  {
    "id": "dark-grave-whisper",
    "name": "Grave Whisper",
    "element": "dark",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Poison 2. Detonate Poison x2.",
    "loreText": "The dead know the names of every living fear."
  },
  {
    "id": "dark-void-eater",
    "name": "Void Eater",
    "element": "dark",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          },
          {
            "kind": "heal",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "Turn end: Weaken 1; heal 2.",
    "loreText": "Hunger is the only prayer the void remembers."
  },
  {
    "id": "dark-void-reaper",
    "name": "Void Reaper",
    "element": "dark",
    "rarity": "mythic",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 2
      },
      {
        "kind": "lifesteal",
        "target": "single_enemy",
        "amount": 5
      }
    ],
    "effectText": "Vulnerable 2. Drain up to 5 HP.",
    "loreText": "The last shadow arrives without footsteps."
  },
  {
    "id": "fire-coal-runner",
    "name": "Coal Runner",
    "element": "fire",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 8,
        "tailsDamage": 4,
        "selfDamageOnTails": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Burn 1. Flip for attack damage.",
    "loreText": "A runner carries a coal through the cinder fields."
  },
  {
    "id": "fire-kindling-veil",
    "name": "Kindling Veil",
    "element": "fire",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      }
    ],
    "effectText": "Gain 7 Block. Burn 1.",
    "loreText": "A veil of sparks hides the moment of attack."
  },
  {
    "id": "fire-furnace-heart",
    "name": "Furnace Heart",
    "element": "fire",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_damage_dealt",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "burn",
            "stacks": 1
          },
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "First hit each turn: Burn 1.",
    "loreText": "A deeper furnace turns every strike into heat and shelter."
  },
  {
    "id": "fire-solar-cataclysm",
    "name": "Solar Cataclysm",
    "element": "fire",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 3
      },
      {
        "kind": "detonate_burn",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Burn 3. Detonate all Burn x2.",
    "loreText": "A newborn sun falls upon the battlefield."
  },
  {
    "id": "water-mist-step",
    "name": "Mist Step",
    "element": "water",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Weaken 1. Steal 3 Block.",
    "loreText": "The mist parts only after the danger has passed."
  },
  {
    "id": "water-undertow",
    "name": "Undertow",
    "element": "water",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "weak",
        "damagePerStack": 2,
        "maxBonus": 4,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Strike harder against Weak.",
    "loreText": "The current pulls strength from the strongest foe."
  },
  {
    "id": "water-stillwater-sanctum",
    "name": "Stillwater Sanctum",
    "element": "water",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          },
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "Turn start: Weaken 1; gain 2 Block.",
    "loreText": "Within still water, one blow loses its meaning."
  },
  {
    "id": "water-leviathan-deluge",
    "name": "Leviathan Deluge",
    "element": "water",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      }
    ],
    "effectText": "Heal 5 HP. Freeze 1.",
    "loreText": "The ancient sea rises to reclaim its own."
  },
  {
    "id": "nature-pollen-burst",
    "name": "Pollen Burst",
    "element": "nature",
    "rarity": "common",
    "cardType": "spell",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "poison",
        "damagePerStack": 1,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Poison 1. Damage scales with Poison.",
    "loreText": "A golden cloud hides a thousand tiny seeds."
  },
  {
    "id": "nature-barkskin-remedy",
    "name": "Barkskin Remedy",
    "element": "nature",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 1
      }
    ],
    "effectText": "Gain 7 Block. Poison 1.",
    "loreText": "The old bark mends what the storm has torn."
  },
  {
    "id": "nature-venom-bloom",
    "name": "Venom Bloom",
    "element": "nature",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "poison",
            "stacks": 1
          },
          {
            "kind": "heal",
            "target": "self",
            "amount": 1
          }
        ]
      }
    ],
    "effectText": "Turn end: Poison 1; heal 1.",
    "loreText": "A beautiful flower can carry a patient death."
  },
  {
    "id": "nature-ancient-bloom",
    "name": "Ancient Bloom",
    "element": "nature",
    "rarity": "legendary",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Poison 3. Detonate all Poison x2.",
    "loreText": "The first flower blooms where the final battle ends."
  },
  {
    "id": "lightning-sparkshot",
    "name": "Sparkshot",
    "element": "lightning",
    "rarity": "common",
    "cardType": "spell",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 10,
        "tailsDamage": 3,
        "selfDamageOnTails": 0,
        "damageType": "spell"
      }
    ],
    "effectText": "Vulnerable 1. Flip for spell damage.",
    "loreText": "A spark finds the shortest path to its mark."
  },
  {
    "id": "lightning-overcharge",
    "name": "Overcharge",
    "element": "lightning",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 5,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "gain_energy",
        "target": "self",
        "amount": 1
      }
    ],
    "effectText": "Deal 5 damage. Gain 1 Energy.",
    "loreText": "The body becomes a vessel for one more instant."
  },
  {
    "id": "lightning-livewire",
    "name": "Livewire Engine",
    "element": "lightning",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "vulnerable",
            "stacks": 1
          },
          {
            "kind": "draw",
            "target": "self",
            "amount": 1
          }
        ]
      }
    ],
    "effectText": "Turn end: Vulnerable 1; draw 1.",
    "loreText": "A live current disrupts every hostile movement."
  },
  {
    "id": "lightning-stormbreaker",
    "name": "Stormbreaker",
    "element": "lightning",
    "rarity": "legendary",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerCard": 1,
        "maxBonus": 5,
        "hits": 3,
        "damageType": "attack"
      }
    ],
    "effectText": "Combo: strike three times.",
    "loreText": "Three thunderclaps announce the end of the storm."
  },
  {
    "id": "earth-gravel-crush",
    "name": "Gravel Crush",
    "element": "earth",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 1,
        "dieSides": 6,
        "baseDamage": 2,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Roll 1d6 for extra damage.",
    "loreText": "Even loose stone can break a shield."
  },
  {
    "id": "earth-ironroot-stance",
    "name": "Ironroot Stance",
    "element": "earth",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 12
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 8,
        "damagePerBlock": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Gain 12 Block. Spend Block to strike.",
    "loreText": "Iron roots anchor the bearer against the quake."
  },
  {
    "id": "earth-deep-mountain",
    "name": "Deep Mountain",
    "element": "earth",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 3
          },
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "Turn start: gain 3 Block; Weaken 1.",
    "loreText": "A mountain yields ground only to gather strength."
  },
  {
    "id": "earth-worldbreaker",
    "name": "Worldbreaker",
    "element": "earth",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 15,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 10
      }
    ],
    "effectText": "Deal 15 damage. Gain 10 Block.",
    "loreText": "The fault line opens at the command of kings."
  },
  {
    "id": "light-guiding-flare",
    "name": "Guiding Flare",
    "element": "light",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 2,
        "selfDamageOnTails": 0,
        "damageType": "attack"
      }
    ],
    "effectText": "Heal 2. Flip for attack damage.",
    "loreText": "A lantern-bearer leads the lost through the dark."
  },
  {
    "id": "light-verdict",
    "name": "Verdict of Dawn",
    "element": "light",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "weak",
        "damagePerStack": 2,
        "maxBonus": 4,
        "damageType": "spell"
      }
    ],
    "effectText": "Weaken 1. Damage scales with Weak.",
    "loreText": "The dawn reveals every flaw in the wicked."
  },
  {
    "id": "light-halo-of-mercy",
    "name": "Halo of Mercy",
    "element": "light",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          },
          {
            "kind": "heal",
            "target": "self",
            "amount": 2
          },
          {
            "kind": "cleanse",
            "target": "self",
            "count": 1
          }
        ]
      }
    ],
    "effectText": "Turn start: Weaken 1; heal 2.",
    "loreText": "Mercy returns with every sunrise."
  },
  {
    "id": "light-seraphic-aegis",
    "name": "Seraphic Aegis",
    "element": "light",
    "rarity": "legendary",
    "cardType": "skill",
    "energyCost": 4,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 12
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      }
    ],
    "effectText": "Gain 12 Block. Vulnerable 1.",
    "loreText": "A seraph spreads its wings over the final refuge."
  },
  {
    "id": "dark-grave-offering",
    "name": "Grave Offering",
    "element": "dark",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 1,
        "minRemaining": 1
      },
      {
        "kind": "lifesteal",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Pay 1 HP. Drain up to 3 HP.",
    "loreText": "The grave accepts even the smallest offering."
  },
  {
    "id": "dark-wither",
    "name": "Wither",
    "element": "dark",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 1
      }
    ],
    "effectText": "Poison 2. Detonate all Poison.",
    "loreText": "A whisper drains the color from living things."
  },
  {
    "id": "dark-abyssal-throne",
    "name": "Abyssal Throne",
    "element": "dark",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 3
          },
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "vulnerable",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "Turn end: gain 3 Block; Vulnerable 1.",
    "loreText": "The throne feeds its sovereign from the dark between worlds."
  },
  {
    "id": "dark-nightfall",
    "name": "Nightfall",
    "element": "dark",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 20,
        "tailsDamage": 7,
        "selfDamageOnTails": 3,
        "damageType": "spell"
      }
    ],
    "effectText": "Weaken 2. Flip for a risky strike.",
    "loreText": "The final dusk demands a price from every star."
  },
  {
    "id": "xmas-0",
    "name": "Snowball Strike",
    "element": "noel",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 1,
        "dieSides": 6,
        "baseDamage": 1,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Freeze 1. Roll 1d6 damage.",
    "loreText": "A packed snowball chills the enemy's footing."
  },
  {
    "id": "xmas-1",
    "name": "Festive Lantern",
    "element": "noel",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Weaken 1. Steal 3 Block.",
    "loreText": "A lantern that guides away lingering afflictions."
  },
  {
    "id": "xmas-2",
    "name": "Gingerbread Guard",
    "element": "noel",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      }
    ],
    "effectText": "Gain 5 Block. Vulnerable 1.",
    "loreText": "A warm biscuit shield lends courage."
  },
  {
    "id": "xmas-3",
    "name": "Holly Whip",
    "element": "noel",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 1,
        "status": "poison",
        "damagePerStack": 2,
        "maxBonus": 6,
        "damageType": "attack"
      }
    ],
    "effectText": "Poison 2. Damage scales with Poison.",
    "loreText": "Holly thorns leave a lingering sting."
  },
  {
    "id": "xmas-4",
    "name": "Midnight Carol",
    "element": "noel",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 2,
        "selfDamageOnTails": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Weaken 2. Flip for spell damage.",
    "loreText": "A midnight melody unsettles its listener."
  },
  {
    "id": "xmas-5",
    "name": "Jingle Spark",
    "element": "noel",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerCard": 2,
        "maxBonus": 6,
        "hits": 2,
        "damageType": "attack"
      }
    ],
    "effectText": "Draw 1. Combo: strike twice.",
    "loreText": "Two ringing sparks herald the next move."
  },
  {
    "id": "xmas-6",
    "name": "Frostbound Gift",
    "element": "noel",
    "rarity": "epic",
    "cardType": "skill",
    "energyCost": 3,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 5
      }
    ],
    "effectText": "Freeze 1. Steal 5 Block.",
    "loreText": "An ice-wrapped gift shelters its bearer."
  },
  {
    "id": "xmas-7",
    "name": "Evergreen Wreath",
    "element": "noel",
    "rarity": "epic",
    "cardType": "skill",
    "energyCost": 3,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 1
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 2
      }
    ],
    "effectText": "Poison 1. Gain Regeneration 2.",
    "loreText": "Evergreen branches mend what winter takes."
  },
  {
    "id": "xmas-8",
    "name": "Winter Star",
    "element": "noel",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 3,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "stun",
        "stacks": 1
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 8,
        "damagePerKill": 1,
        "maxBonus": 8,
        "damageType": "spell"
      }
    ],
    "effectText": "Stun 1. Damage grows with kills.",
    "loreText": "The winter star shines through wounds and curses."
  },
  {
    "id": "xmas-9",
    "name": "Yulefire Hearth",
    "element": "noel",
    "rarity": "legendary",
    "cardType": "skill",
    "energyCost": 4,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      }
    ],
    "effectText": "Gain 5 Block. Burn 1.",
    "loreText": "The hearth's fire steels the body and spirit."
  },
  {
    "id": "xmas-10",
    "name": "Krampus' Bargain",
    "element": "noel",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 16,
        "tailsDamage": 5,
        "selfDamageOnTails": 3,
        "damageType": "spell"
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      }
    ],
    "effectText": "Vulnerable 1. Flip for a heavy strike.",
    "loreText": "A dangerous bargain buys power at a price."
  },
  {
    "id": "xmas-11",
    "name": "Aurora of Christmas",
    "element": "noel",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 2,
        "dieSides": 4,
        "baseDamage": 1,
        "damagePerPoint": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Freeze 1. Roll 2d4 damage.",
    "loreText": "The aurora washes the battlefield in restorative light."
  }
] = [
  {
    "id": "fire-ember-slash",
    "name": "Ember Slash",
    "element": "fire",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 1,
        "dieSides": 4,
        "baseDamage": 1,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Burn 1. Roll 1d4 for damage.",
    "loreText": "A spark from the first forge still bites."
  },
  {
    "id": "fire-cinder-guard",
    "name": "Cinder Guard",
    "element": "fire",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "thorns",
        "stacks": 1
      }
    ],
    "effectText": "Gain 7 Block and 1 Thorns.",
    "loreText": "Ash gathers where the flame refuses to die."
  },
  {
    "id": "fire-flame-juggler",
    "name": "Ashen Duelist",
    "element": "fire",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      },
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerCard": 2,
        "maxBonus": 6,
        "hits": 2,
        "damageType": "attack"
      }
    ],
    "effectText": "Burn 1. Combo strengthens both strikes.",
    "loreText": "A practiced blade turns every ember into an opening."
  },
  {
    "id": "fire-scorch-script",
    "name": "Scorching Sigil",
    "element": "fire",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 2
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 1,
        "status": "burn",
        "damagePerStack": 1,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Burn 2. Damage rises with the enemy's Burn.",
    "loreText": "Runes flare brighter as the air grows thin."
  },
  {
    "id": "fire-inferno-heart",
    "name": "Inferno Heart",
    "element": "fire",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_card_played",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "burn",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "Your first card each turn applies Burn 1.",
    "loreText": "A coal from the first dawn still beats beneath the ash."
  },
  {
    "id": "fire-eternal-phoenix",
    "name": "The Eternal Phoenix",
    "element": "fire",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 2
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 12,
        "damagePerKill": 1,
        "maxBonus": 8,
        "damageType": "spell"
      }
    ],
    "effectText": "Burn 2. Damage grows with enemy defeats.",
    "loreText": "Even the final ash remembers how to rise."
  },
  {
    "id": "water-river-parry",
    "name": "River Parry",
    "element": "water",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 6
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 4
      }
    ],
    "effectText": "Gain 6 Block; steal up to 4 enemy Block.",
    "loreText": "The river bends rather than breaks against iron."
  },
  {
    "id": "water-riptide-cut",
    "name": "Riptide Cut",
    "element": "water",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 3,
        "damagePerCard": 1,
        "maxBonus": 4,
        "hits": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Combo adds damage to your strike.",
    "loreText": "A sudden current leaves no time to brace."
  },
  {
    "id": "water-frostbind",
    "name": "Frostbind",
    "element": "water",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "freeze",
        "damagePerStack": 4,
        "maxBonus": 4,
        "damageType": "spell"
      }
    ],
    "effectText": "Freeze 1. Deal bonus damage to frozen foes.",
    "loreText": "Stillness falls faster than the winter tide."
  },
  {
    "id": "water-tidal-ward",
    "name": "Tidal Ward",
    "element": "water",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 8
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 6
      }
    ],
    "effectText": "Gain 8 Block; steal up to 6 enemy Block.",
    "loreText": "The river bends rather than breaks against iron."
  },
  {
    "id": "water-glacier-mirror",
    "name": "Glacier Mirror",
    "element": "water",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 4
          }
        ]
      }
    ],
    "effectText": "At turn start, gain 4 Block.",
    "loreText": "The glacier remembers every blow."
  },
  {
    "id": "water-leviathan-oath",
    "name": "Oath of the Deep",
    "element": "water",
    "rarity": "legendary",
    "cardType": "power",
    "energyCost": 4,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_battle"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "self",
            "status": "shield",
            "stacks": 1
          },
          {
            "kind": "cleanse",
            "target": "self",
            "count": 1
          }
        ]
      }
    ],
    "effectText": "Once per battle: gain Shield and cleanse 1 debuff.",
    "loreText": "The deep makes one promise, and never breaks it."
  },
  {
    "id": "nature-thorn-whip",
    "name": "Thorn Whip",
    "element": "nature",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "poison",
        "damagePerStack": 1,
        "maxBonus": 8,
        "damageType": "attack"
      }
    ],
    "effectText": "Poison 2. Damage rises with the enemy's Poison.",
    "loreText": "Every thorn carries the forest's quiet warning."
  },
  {
    "id": "nature-sapling-ritual",
    "name": "Sapling Ritual",
    "element": "nature",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 4
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 2
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 1
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 4,
        "damagePerBlock": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Gain 4 Block and 3 Regeneration.",
    "loreText": "A small root can split the oldest stone."
  },
  {
    "id": "nature-spore-cloud",
    "name": "Spore Cloud",
    "element": "nature",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 1
      }
    ],
    "effectText": "Poison 3, then detonate all Poison.",
    "loreText": "The forest exhales, and the rot begins."
  },
  {
    "id": "nature-elder-bloom",
    "name": "Elder Bloom",
    "element": "nature",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 6
      },
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      }
    ],
    "effectText": "Heal 6 HP and cleanse 1 debuff.",
    "loreText": "A thousand springs bloom in a single breath."
  },
  {
    "id": "nature-wildheart-cycle",
    "name": "Wildheart Cycle",
    "element": "nature",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "heal",
            "target": "self",
            "amount": 2
          },
          {
            "kind": "apply_status",
            "target": "self",
            "status": "regeneration",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "At turn start, heal 2 and gain Regeneration.",
    "loreText": "Life returns in circles, never in straight lines."
  },
  {
    "id": "nature-worldroot-titan",
    "name": "Worldroot Guardian",
    "element": "nature",
    "rarity": "legendary",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 12,
        "damagePerKill": 1,
        "maxBonus": 8,
        "damageType": "attack"
      }
    ],
    "effectText": "Poison 3. Damage grows with enemy defeats.",
    "loreText": "The oldest root remembers the shape of every kingdom."
  },
  {
    "id": "lightning-arc-bolt",
    "name": "Arc Bolt",
    "element": "lightning",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 1,
        "damagePerCard": 1,
        "maxBonus": 4,
        "hits": 2,
        "damageType": "attack"
      }
    ],
    "effectText": "Draw 1. Combo strengthens two quick hits.",
    "loreText": "A flash divides the dark before thunder speaks."
  },
  {
    "id": "lightning-static-step",
    "name": "Static Step",
    "element": "lightning",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 4
      },
      {
        "kind": "charge_damage",
        "target": "single_enemy",
        "maxEnergy": 1,
        "damagePerEnergy": 3,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 4 Block; spend 1 Energy for damage.",
    "loreText": "A charged step can turn retreat into momentum."
  },
  {
    "id": "lightning-chain-reaction",
    "name": "Chain Reaction",
    "element": "lightning",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 2,
        "dieSides": 4,
        "baseDamage": 3,
        "damagePerPoint": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Apply Vulnerable 1. Roll 2d4 for damage.",
    "loreText": "One spark is all the storm needs."
  },
  {
    "id": "lightning-thunderhead",
    "name": "Thunderhead",
    "element": "lightning",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "draw",
            "target": "self",
            "amount": 1
          },
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "vulnerable",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "At turn start, draw 1 and apply Vulnerable.",
    "loreText": "The storm gathers thoughts faster than lightning."
  },
  {
    "id": "lightning-storm-conduit",
    "name": "Storm Conduit",
    "element": "lightning",
    "rarity": "legendary",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_energy",
            "target": "self",
            "amount": 1
          }
        ]
      }
    ],
    "effectText": "At turn start, gain 1 Energy.",
    "loreText": "A living circuit channels the storm without end."
  },
  {
    "id": "lightning-tempest-sovereign",
    "name": "Tempest Sovereign",
    "element": "lightning",
    "rarity": "mythic",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 3,
        "dieSides": 6,
        "baseDamage": 4,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Draw 1. Roll 3d6 for a heavy strike.",
    "loreText": "The storm takes a crown from the sky itself."
  },
  {
    "id": "earth-flint-bash",
    "name": "Flint Bash",
    "element": "earth",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 3,
        "blockToSpend": 3,
        "damagePerBlock": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Gain 3 Block, then bash with that Block.",
    "loreText": "A simple strike, older than the mountains."
  },
  {
    "id": "earth-stonewall",
    "name": "Stonewall",
    "element": "earth",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 8
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "shield",
        "stacks": 1
      }
    ],
    "effectText": "Gain 8 Block and 1 Shield.",
    "loreText": "The mountain does not negotiate."
  },
  {
    "id": "earth-granite-bastion",
    "name": "Granite Bastion",
    "element": "earth",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 14
      },
      {
        "kind": "fortify",
        "target": "self",
        "amount": 8
      }
    ],
    "effectText": "Gain 14 Block; convert 8 into Shield.",
    "loreText": "Stone remembers how to stand."
  },
  {
    "id": "earth-seismic-pulse",
    "name": "Seismic Pulse",
    "element": "earth",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 4
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 4,
        "blockToSpend": 4,
        "damagePerBlock": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 4 Block; spend Block to strike.",
    "loreText": "The deep earth answers with a measured tremor."
  },
  {
    "id": "earth-tectonic-slam",
    "name": "Tectonic Slam",
    "element": "earth",
    "rarity": "epic",
    "cardType": "attack",
    "energyCost": 3,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 10,
        "damagePerKill": 1,
        "maxBonus": 6,
        "damageType": "attack"
      }
    ],
    "effectText": "Gain 5 Block. Damage grows with enemy defeats.",
    "loreText": "Continents move for a single decisive blow."
  },
  {
    "id": "earth-mountain-king",
    "name": "The Mountain King",
    "element": "earth",
    "rarity": "legendary",
    "cardType": "power",
    "energyCost": 4,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 6
          },
          {
            "kind": "apply_status",
            "target": "self",
            "status": "shield",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "At turn start, gain 6 Block and Shield.",
    "loreText": "The throne is carved from the spine of the world."
  },
  {
    "id": "light-dawn-spark",
    "name": "Dawn Spark",
    "element": "light",
    "rarity": "common",
    "cardType": "spell",
    "energyCost": 1,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 3,
        "selfDamageOnTails": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Heal 2 HP. Flip a coin for damage.",
    "loreText": "The first light needs no witness."
  },
  {
    "id": "light-radiant-cover",
    "name": "Radiant Cover",
    "element": "light",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      }
    ],
    "effectText": "Cleanse 1 debuff and heal 2 HP.",
    "loreText": "A quiet radiance drives the shadow back."
  },
  {
    "id": "light-sunfire-aegis",
    "name": "Sunfire Aegis",
    "element": "light",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "strength",
        "stacks": 2,
        "durationTurns": 1
      }
    ],
    "effectText": "Gain 7 Block and Strength 2 this turn.",
    "loreText": "A shield that teaches its bearer to strike."
  },
  {
    "id": "light-purifying-ray",
    "name": "Purifying Ray",
    "element": "light",
    "rarity": "epic",
    "cardType": "spell",
    "energyCost": 3,
    "effects": [
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 3
      }
    ],
    "effectText": "Cleanse 1 debuff and heal 3 HP.",
    "loreText": "A clear ray cuts through corruption."
  },
  {
    "id": "light-choir-of-wardens",
    "name": "Choir of Wardens",
    "element": "light",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_block_gained",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 4
          }
        ]
      }
    ],
    "effectText": "Your first Block each turn grants 4 more.",
    "loreText": "Their song turns courage into shelter."
  },
  {
    "id": "light-celestial-edict",
    "name": "Celestial Edict",
    "element": "light",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 4
      }
    ],
    "effectText": "Weaken 2 and heal 4 HP.",
    "loreText": "The heavens speak, and even tyrants lower their gaze."
  },
  {
    "id": "dark-umbral-cut",
    "name": "Umbral Cut",
    "element": "dark",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 10,
        "tailsDamage": 4,
        "selfDamageOnTails": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Flip a coin for a risky strike.",
    "loreText": "A blade drawn from the space between heartbeats."
  },
  {
    "id": "dark-blood-price",
    "name": "Blood Price",
    "element": "dark",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 2,
        "minRemaining": 1
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 10
      }
    ],
    "effectText": "Pay 2 HP to gain 10 Block.",
    "loreText": "Power is never free beneath the veil."
  },
  {
    "id": "dark-shadow-pact",
    "name": "Shadow Pact",
    "element": "dark",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 0,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 3,
        "minRemaining": 1
      },
      {
        "kind": "gain_energy",
        "target": "self",
        "amount": 2
      }
    ],
    "effectText": "Pay 3 HP to gain 2 Energy.",
    "loreText": "The abyss always pays in full, if you pay first."
  },
  {
    "id": "dark-grave-whisper",
    "name": "Grave Whisper",
    "element": "dark",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Poison 2, then detonate it.",
    "loreText": "The dead know the names of every living fear."
  },
  {
    "id": "dark-void-eater",
    "name": "Void Eater",
    "element": "dark",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "heal",
            "target": "self",
            "amount": 2
          },
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "At turn end, heal 2 and apply Weak 1.",
    "loreText": "Hunger is the only prayer the void remembers."
  },
  {
    "id": "dark-void-reaper",
    "name": "Void Reaper",
    "element": "dark",
    "rarity": "mythic",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 2
      },
      {
        "kind": "lifesteal",
        "target": "single_enemy",
        "amount": 5
      }
    ],
    "effectText": "Vulnerable 2; drain up to 5 HP.",
    "loreText": "The last shadow arrives without footsteps."
  },
  {
    "id": "fire-coal-runner",
    "name": "Coal Runner",
    "element": "fire",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 4,
        "selfDamageOnTails": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Burn 1. Flip a coin for a strike.",
    "loreText": "A runner carries a coal through the cinder fields."
  },
  {
    "id": "fire-kindling-veil",
    "name": "Kindling Veil",
    "element": "fire",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 9
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "strength",
        "stacks": 1,
        "durationTurns": 1
      }
    ],
    "effectText": "Gain 9 Block and Strength 1 this turn.",
    "loreText": "A veil of sparks hides the moment of attack."
  },
  {
    "id": "fire-furnace-heart",
    "name": "Furnace Heart",
    "element": "fire",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "after_damage_dealt",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "burn",
            "stacks": 1
          },
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "First damage each turn adds Burn 1 and Block 2.",
    "loreText": "A deeper furnace turns every strike into heat and shelter."
  },
  {
    "id": "fire-solar-cataclysm",
    "name": "Solar Cataclysm",
    "element": "fire",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 18,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 3
      },
      {
        "kind": "detonate_burn",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Deal 18 damage, apply Burn 3, then detonate Burn.",
    "loreText": "A newborn sun falls upon the battlefield."
  },
  {
    "id": "water-mist-step",
    "name": "Mist Step",
    "element": "water",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Gain 5 Block; steal up to 3 enemy Block.",
    "loreText": "The mist parts only after the danger has passed."
  },
  {
    "id": "water-undertow",
    "name": "Undertow",
    "element": "water",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "weak",
        "damagePerStack": 2,
        "maxBonus": 4,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Damage rises with the enemy's Weak.",
    "loreText": "The current pulls strength from the strongest foe."
  },
  {
    "id": "water-stillwater-sanctum",
    "name": "Stillwater Sanctum",
    "element": "water",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "self",
            "status": "shield",
            "stacks": 1
          },
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "At turn start, gain Shield and 2 Block.",
    "loreText": "Within still water, one blow loses its meaning."
  },
  {
    "id": "water-leviathan-deluge",
    "name": "Leviathan Deluge",
    "element": "water",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 6
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 12,
        "damagePerKill": 1,
        "maxBonus": 8,
        "damageType": "spell"
      }
    ],
    "effectText": "Heal 6 HP. Damage grows with enemy defeats.",
    "loreText": "The ancient sea rises to reclaim its own."
  },
  {
    "id": "nature-pollen-burst",
    "name": "Pollen Burst",
    "element": "nature",
    "rarity": "common",
    "cardType": "spell",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "poison",
        "damagePerStack": 1,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Poison 1. Damage rises with the enemy's Poison.",
    "loreText": "A golden cloud hides a thousand tiny seeds."
  },
  {
    "id": "nature-barkskin-remedy",
    "name": "Barkskin Remedy",
    "element": "nature",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "thorns",
        "stacks": 2
      }
    ],
    "effectText": "Gain 7 Block and 2 Thorns.",
    "loreText": "The old bark mends what the storm has torn."
  },
  {
    "id": "nature-venom-bloom",
    "name": "Venom Bloom",
    "element": "nature",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "poison",
            "stacks": 1
          },
          {
            "kind": "heal",
            "target": "self",
            "amount": 1
          }
        ]
      }
    ],
    "effectText": "At turn end, apply Poison 1 and heal 1 HP.",
    "loreText": "A beautiful flower can carry a patient death."
  },
  {
    "id": "nature-ancient-bloom",
    "name": "Ancient Bloom",
    "element": "nature",
    "rarity": "legendary",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Poison 3, then detonate it for a burst.",
    "loreText": "The first flower blooms where the final battle ends."
  },
  {
    "id": "lightning-sparkshot",
    "name": "Sparkshot",
    "element": "lightning",
    "rarity": "common",
    "cardType": "spell",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 10,
        "tailsDamage": 3,
        "selfDamageOnTails": 0,
        "damageType": "spell"
      }
    ],
    "effectText": "Apply Vulnerable 1. Flip a coin for damage.",
    "loreText": "A spark finds the shortest path to its mark."
  },
  {
    "id": "lightning-overcharge",
    "name": "Overcharge",
    "element": "lightning",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_energy",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "draw",
        "target": "self",
        "amount": 1
      }
    ],
    "effectText": "Gain 1 Energy and draw 1 card.",
    "loreText": "The body becomes a vessel for one more instant."
  },
  {
    "id": "lightning-livewire",
    "name": "Livewire Engine",
    "element": "lightning",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "weak",
            "stacks": 1
          },
          {
            "kind": "draw",
            "target": "self",
            "amount": 1
          }
        ]
      }
    ],
    "effectText": "At turn end, apply Weak 1 and draw 1.",
    "loreText": "A live current disrupts every hostile movement."
  },
  {
    "id": "lightning-stormbreaker",
    "name": "Stormbreaker",
    "element": "lightning",
    "rarity": "legendary",
    "cardType": "attack",
    "energyCost": 4,
    "effects": [
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerCard": 1,
        "maxBonus": 5,
        "hits": 3,
        "damageType": "attack"
      }
    ],
    "effectText": "Combo strengthens three rapid strikes.",
    "loreText": "Three thunderclaps announce the end of the storm."
  },
  {
    "id": "earth-gravel-crush",
    "name": "Gravel Crush",
    "element": "earth",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 1,
        "dieSides": 6,
        "baseDamage": 2,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Roll 1d6 for extra damage.",
    "loreText": "Even loose stone can break a shield."
  },
  {
    "id": "earth-ironroot-stance",
    "name": "Ironroot Stance",
    "element": "earth",
    "rarity": "rare",
    "cardType": "skill",
    "energyCost": 2,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 12
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 8,
        "damagePerBlock": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Gain 12 Block; spend up to 8 to strike.",
    "loreText": "Iron roots anchor the bearer against the quake."
  },
  {
    "id": "earth-deep-mountain",
    "name": "Deep Mountain",
    "element": "earth",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 3
          },
          {
            "kind": "apply_status",
            "target": "self",
            "status": "strength",
            "stacks": 1,
            "durationTurns": 1
          }
        ]
      }
    ],
    "effectText": "At turn start, gain 3 Block and Strength 1.",
    "loreText": "A mountain yields ground only to gather strength."
  },
  {
    "id": "earth-worldbreaker",
    "name": "Worldbreaker",
    "element": "earth",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 7
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "fortify",
        "target": "self",
        "amount": 8
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 5,
        "damagePerBlock": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 10 Block; convert 8 into Shield.",
    "loreText": "The fault line opens at the command of kings."
  },
  {
    "id": "light-guiding-flare",
    "name": "Guiding Flare",
    "element": "light",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 2,
        "selfDamageOnTails": 0,
        "damageType": "attack"
      }
    ],
    "effectText": "Heal 2 HP. Flip a coin for a strike.",
    "loreText": "A lantern-bearer leads the lost through the dark."
  },
  {
    "id": "light-verdict",
    "name": "Verdict of Dawn",
    "element": "light",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "weak",
        "damagePerStack": 2,
        "maxBonus": 4,
        "damageType": "spell"
      }
    ],
    "effectText": "Weaken 1; strike harder against weakened foes.",
    "loreText": "The dawn reveals every flaw in the wicked."
  },
  {
    "id": "light-halo-of-mercy",
    "name": "Halo of Mercy",
    "element": "light",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_start",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "cleanse",
            "target": "self",
            "count": 1
          },
          {
            "kind": "heal",
            "target": "self",
            "amount": 2
          }
        ]
      }
    ],
    "effectText": "At turn start, cleanse 1 and heal 2 HP.",
    "loreText": "Mercy returns with every sunrise."
  },
  {
    "id": "light-seraphic-aegis",
    "name": "Seraphic Aegis",
    "element": "light",
    "rarity": "legendary",
    "cardType": "skill",
    "energyCost": 4,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 12
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "shield",
        "stacks": 1
      }
    ],
    "effectText": "Gain 12 Block and 1 Shield.",
    "loreText": "A seraph spreads its wings over the final refuge."
  },
  {
    "id": "dark-grave-offering",
    "name": "Grave Offering",
    "element": "dark",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 1,
        "minRemaining": 1
      },
      {
        "kind": "lifesteal",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Pay 1 HP to drain up to 3 HP.",
    "loreText": "The grave accepts even the smallest offering."
  },
  {
    "id": "dark-wither",
    "name": "Wither",
    "element": "dark",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 1
      }
    ],
    "effectText": "Poison 2, then detonate all Poison.",
    "loreText": "A whisper drains the color from living things."
  },
  {
    "id": "dark-abyssal-throne",
    "name": "Abyssal Throne",
    "element": "dark",
    "rarity": "epic",
    "cardType": "power",
    "energyCost": 3,
    "effects": [],
    "powerTriggers": [
      {
        "event": "player_turn_end",
        "limit": {
          "type": "once_per_turn"
        },
        "effects": [
          {
            "kind": "gain_block",
            "target": "self",
            "amount": 3
          },
          {
            "kind": "apply_status",
            "target": "single_enemy",
            "status": "vulnerable",
            "stacks": 1
          }
        ]
      }
    ],
    "effectText": "At turn end, gain 3 Block and apply Vulnerable 1.",
    "loreText": "The throne feeds its sovereign from the dark between worlds."
  },
  {
    "id": "dark-nightfall",
    "name": "Nightfall",
    "element": "dark",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 2,
        "minRemaining": 1
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 20,
        "tailsDamage": 7,
        "selfDamageOnTails": 3,
        "damageType": "spell"
      }
    ],
    "effectText": "Pay 2 HP. Weaken 2 and gamble a strike.",
    "loreText": "The final dusk demands a price from every star."
  }
  ,...([
  {
    "id": "xmas-0",
    "name": "Snowball Strike",
    "element": "noel",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 1,
        "dieSides": 6,
        "baseDamage": 0,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Weaken 1. Roll 1d6 for damage.",
    "loreText": "A packed snowball chills the enemy's footing."
  },
  {
    "id": "xmas-1",
    "name": "Festive Lantern",
    "element": "noel",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Cleanse 1 debuff; steal up to 3 Block.",
    "loreText": "A lantern that guides away lingering afflictions."
  },
  {
    "id": "xmas-2",
    "name": "Gingerbread Guard",
    "element": "noel",
    "rarity": "common",
    "cardType": "skill",
    "energyCost": 1,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "thorns",
        "stacks": 2
      }
    ],
    "effectText": "Gain 5 Block and 2 Thorns.",
    "loreText": "A warm biscuit shield lends courage."
  },
  {
    "id": "xmas-3",
    "name": "Holly Whip",
    "element": "noel",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 1,
        "status": "poison",
        "damagePerStack": 2,
        "maxBonus": 6,
        "damageType": "attack"
      }
    ],
    "effectText": "Poison 2; damage rises with the enemy's Poison.",
    "loreText": "Holly thorns leave a lingering sting."
  },
  {
    "id": "xmas-4",
    "name": "Midnight Carol",
    "element": "noel",
    "rarity": "rare",
    "cardType": "spell",
    "energyCost": 2,
    "effects": [
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 9,
        "tailsDamage": 2,
        "selfDamageOnTails": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Weaken 2. A coin flip decides Spell damage.",
    "loreText": "A midnight melody unsettles its listener."
  },
  {
    "id": "xmas-5",
    "name": "Jingle Spark",
    "element": "noel",
    "rarity": "rare",
    "cardType": "attack",
    "energyCost": 2,
    "effects": [
      {
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "combo_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerCard": 2,
        "maxBonus": 6,
        "hits": 2,
        "damageType": "attack"
      }
    ],
    "effectText": "Draw 1. Combo strengthens two strikes.",
    "loreText": "Two ringing sparks herald the next move."
  },
  {
    "id": "xmas-6",
    "name": "Frostbound Gift",
    "element": "noel",
    "rarity": "epic",
    "cardType": "skill",
    "energyCost": 3,
    "effects": [
      {
        "kind": "apply_status",
        "target": "self",
        "status": "shield",
        "stacks": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 5
      }
    ],
    "effectText": "Gain Shield; steal up to 5 enemy Block.",
    "loreText": "An ice-wrapped gift shelters its bearer."
  },
  {
    "id": "xmas-7",
    "name": "Evergreen Wreath",
    "element": "noel",
    "rarity": "epic",
    "cardType": "skill",
    "energyCost": 3,
    "effects": [
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 2
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "thorns",
        "stacks": 1
      }
    ],
    "effectText": "Gain Regeneration 2 and Thorns 1.",
    "loreText": "Evergreen branches mend what winter takes."
  },
  {
    "id": "xmas-8",
    "name": "Winter Star",
    "element": "noel",
    "rarity": "legendary",
    "cardType": "spell",
    "energyCost": 3,
    "effects": [
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 8,
        "damagePerKill": 1,
        "maxBonus": 8,
        "damageType": "spell"
      }
    ],
    "effectText": "Cleanse 1; damage grows with enemy defeats.",
    "loreText": "The winter star shines through wounds and curses."
  },
  {
    "id": "xmas-9",
    "name": "Yulefire Hearth",
    "element": "noel",
    "rarity": "legendary",
    "cardType": "skill",
    "energyCost": 4,
    "effects": [
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "gain_energy",
        "target": "self",
        "amount": 1
      }
    ],
    "effectText": "Gain 5 Block and 1 Energy.",
    "loreText": "The hearth's fire steels the body and spirit."
  },
  {
    "id": "xmas-10",
    "name": "Krampus' Bargain",
    "element": "noel",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "lose_hp",
        "target": "self",
        "amount": 3,
        "minRemaining": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 16,
        "tailsDamage": 5,
        "selfDamageOnTails": 3,
        "damageType": "spell"
      }
    ],
    "effectText": "Pay 3 HP. Flip a coin for a heavy strike.",
    "loreText": "A dangerous bargain buys power at a price."
  },
  {
    "id": "xmas-11",
    "name": "Aurora of Christmas",
    "element": "noel",
    "rarity": "mythic",
    "cardType": "spell",
    "energyCost": 4,
    "effects": [
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 2,
        "dieSides": 4,
        "baseDamage": 1,
        "damagePerPoint": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Cleanse 1. Roll 2d4 for damage.",
    "loreText": "The aurora washes the battlefield in restorative light."
  }
] satisfies CardDefinitionV1[])
];


/**
 * Stable catalogue identifiers.
 *
 * Treat each card's `id` above as permanent data: save and transmit this value,
 * never the card's display name or its array position. Renaming a card must not
 * change its ID.
 */
export type CardId = string;


const cardIds = cardDefinitionsV1.map((card) => card.id);
if (new Set(cardIds).size !== cardIds.length) {
  throw new Error('Duplicate card IDs detected in cardDefinitionsV1.');
}

/** O(1) lookup of a card definition by its stable ID. */
export const CARD_DEFINITIONS_BY_ID: ReadonlyMap<CardId, CardDefinitionV1> =
  new Map(cardDefinitionsV1.map((card) => [card.id, card]));

/** Resolve a stable card ID; returns undefined for unknown IDs. */
export function getCardDefinitionById(
  cardId: CardId,
): CardDefinitionV1 | undefined {
  return CARD_DEFINITIONS_BY_ID.get(cardId);
}

/** Check untrusted saved/network data before using it as a catalogue ID. */
export function isKnownCardId(value: string): value is CardId {
  return CARD_DEFINITIONS_BY_ID.has(value);
}


/**
 * Runtime collection entries for the 70-card catalogue.
 * Quantities are assigned by the app's current demo ownership map.
 * Legacy numeric stats remain zeroed and are not combat-authoritative.
 */
export const CARD_CATALOGUE: OwnedCard[] = cardDefinitionsV1.map((card) => ({
  card: { ...card, hp: 0, attack: 0, def: 0 },
  quantity: 0,
}));
