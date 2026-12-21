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

export const cardDefinitionsV1: CardDefinitionV1[] = [
  {
    "id": "fire-ember-slash",
    "name": "Ember Slash",
    "element": "fire",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 7,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
        "baseDamage": 0,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Deal 7 Attack damage. Apply 1 Burn. Roll 1d4 and deal that much bonus Attack damage.",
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
        "status": "strength",
        "stacks": 1
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "thorns",
        "stacks": 1
      }
    ],
    "effectText": "Gain 7 Block. Gain 1 Strength. Gain 1 Thorns: the next Attack absorbed by your Block retaliates.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 5,
        "damageType": "attack",
        "hits": 2,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 5 Attack damage twice. Apply 1 Burn. Combo: each other card played this turn adds 2 damage to each of 2 hits (up to +6).",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 4,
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
    "effectText": "Deal 4 Spell damage. Apply 2 Burn. Deal bonus Spell damage based on the enemy's Burn stacks (up to +6).",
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
    "effectText": "The first card you play each turn applies 1 Burn to the enemy.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 14,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "burn",
        "stacks": 2
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 7,
        "damagePerKill": 2,
        "maxBonus": 12,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 14 Spell damage. Heal 5 HP. Apply 2 Burn. Deal bonus Spell damage for enemies already defeated this run: +2 each, up to +12.",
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
    "effectText": "Gain 6 Block. Apply 1 Weak. Steal up to 4 enemy Block and add it to your own.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 8,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 8 Attack damage. Apply 1 Weak. Combo: gain +1 damage for each other card played this turn (up to +4).",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 4,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "freeze",
        "stacks": 1
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 3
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
    "effectText": "Deal 4 Spell damage. Apply 1 Freeze. Gain 3 Block. Deal +4 Spell damage while the enemy is Frozen.",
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
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 6
      }
    ],
    "effectText": "Gain 8 Block. Draw 1 card. Cleanse 1 debuff. Steal up to 6 enemy Block and add it to your own.",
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
    "effectText": "At the start of each player turn, gain 4 Block.",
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
    "effectText": "Once per battle, at the start of your turn, gain 1 Shield and cleanse 1 debuff.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 5,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "poison",
        "damagePerStack": 1,
        "maxBonus": 8,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 5 Attack damage. Apply 2 Poison. Heal 2 HP. Deal bonus damage for every Poison stack already on the enemy (up to +8).",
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
    "effectText": "Gain 4 Block. Apply 2 Regeneration to yourself. Gain 1 additional Regeneration. Root lash: spend up to 4 of your Block to deal the same amount as Attack damage.",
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
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 1
      }
    ],
    "effectText": "Apply 3 Poison to the enemy. Apply 1 Weak. Detonate all Poison on the enemy for immediate damage equal to its stacks.",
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
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 1
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 1,
        "status": "poison",
        "damagePerStack": 1,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Heal 6 HP. Cleanse 1 debuff. Gain 1 Regeneration. Bloom burst: deal bonus Spell damage for Poison already on the enemy (up to +6).",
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
    "effectText": "At the start of each player turn, heal 2 HP and gain 1 Regeneration.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 18,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 8,
        "damagePerKill": 2,
        "maxBonus": 10,
        "damageType": "attack"
      }
    ],
    "effectText": "Deal 18 Attack damage. Apply 3 Poison. Gain 5 Block. Damage grows by 2 for every enemy defeated earlier this run (up to +10).",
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
        "amount": 3,
        "damageType": "attack",
        "hits": 2,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 3 Attack damage twice. Draw 1 card. Chain combo: each other card played this turn adds 1 damage to both hits (up to +4).",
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
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "strength",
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
    "effectText": "Gain 4 Block. Draw 1 card. Gain 1 Strength. Discharge 1 unspent Energy for 3 Spell damage.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 10,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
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
        "baseDamage": 0,
        "damagePerPoint": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 10 Spell damage. Apply 1 Vulnerable. Roll 2d4 and add the total as Spell damage.",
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
    "effectText": "At the start of each player turn, draw 1 card and apply 1 Vulnerable.",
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
    "effectText": "At the start of each player turn, request 1 Energy through grantEnergy.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 7,
        "damageType": "attack",
        "hits": 3,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
      {
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 3,
        "dieSides": 4,
        "baseDamage": 1,
        "damagePerPoint": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Deal 7 Attack damage three times. Draw 1 card. Roll 3d4; every point becomes bonus Attack damage.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 6,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 3,
        "damagePerBlock": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Deal 6 Attack damage. Gain 3 Block. Spend up to 3 Block to turn it into extra Attack damage.",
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
    "effectText": "Gain 8 Block. Gain 1 Shield. The wall becomes a battering ram: spend up to 4 Block for damage.",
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
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "fortify",
        "target": "self",
        "amount": 8
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Gain 14 Block. Cleanse 1 debuff. Convert 8 Block into 1 Shield if available. Seize up to 3 Block from the enemy before fortifying.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 8,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 4
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 4,
        "damagePerBlock": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 8 Spell damage. Gain 4 Block. Apply 1 Weak. Convert up to 4 of your Block into Spell damage.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 15,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 5,
        "damagePerKill": 2,
        "maxBonus": 8,
        "damageType": "attack"
      }
    ],
    "effectText": "Deal 15 Attack damage. Gain 5 Block. Quake grows stronger: +2 Attack damage per enemy defeated this run (up to +8).",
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
    "effectText": "At the start of each player turn, gain 6 Block and 1 Shield.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 6,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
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
    "effectText": "Deal 6 Spell damage. Heal 2 HP. Flip a coin: Heads deals 9 Spell damage; Tails deals 3 and costs 1 HP.",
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
        "kind": "gain_block",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "roll_damage",
        "target": "single_enemy",
        "diceCount": 1,
        "dieSides": 4,
        "baseDamage": 0,
        "damagePerPoint": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 5 Block. Cleanse 1 debuff. Heal 2 HP. A flash of light: roll 1d4 for bonus Spell damage.",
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
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 4,
        "damagePerBlock": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 7 Block. Gain 2 Strength for 1 affected turn. Spend up to 4 Block to fire a focused beam for equal Spell damage.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 12,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "status_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "status": "vulnerable",
        "damagePerStack": 2,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 12 Spell damage. Cleanse 1 debuff. Heal 3 HP. Deal bonus Spell damage for each Vulnerable stack on the enemy (up to +6).",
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
    "effectText": "The first time you gain Block each turn, gain 4 additional Block.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 16,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 2
      },
      {
        "kind": "gain_block",
        "target": "self",
        "amount": 8
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 4
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 8,
        "damagePerKill": 2,
        "maxBonus": 10,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 16 Spell damage. Apply 2 Weak. Gain 8 Block. Heal 4 HP. Judgment builds on each enemy defeated this run: +2 damage per kill, up to +10.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 6,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 6 Attack damage. Apply 1 Weak. Gamble: Heads deals 10 Attack damage; Tails deals 4 and costs 1 HP.",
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
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 6,
        "damagePerBlock": 1,
        "damageType": "attack"
      }
    ],
    "effectText": "Lose 2 HP (minimum 1 HP remaining). Gain 10 Block. Apply 1 Weak. Spend up to 6 of the Block you gained to strike back.",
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
      },
      {
        "kind": "draw",
        "target": "self",
        "amount": 2
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      },
      {
        "kind": "coin_flip",
        "target": "single_enemy",
        "headsDamage": 12,
        "tailsDamage": 3,
        "selfDamageOnTails": 2,
        "damageType": "spell"
      }
    ],
    "effectText": "Lose 3 HP (minimum 1 HP remaining). Request 2 Energy. Draw 2 cards. Apply 1 Vulnerable. Blood gamble: Heads deals 12 Spell damage; Tails deals 3 and costs 2 more HP.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 4,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Deal 4 Spell damage. Apply 1 Weak and 2 Poison. Apply 1 Vulnerable. Consume all Poison to inflict twice its stacks as immediate Spell damage.",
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
    "effectText": "At the end of each player turn, heal 2 HP and apply 1 Weak.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 18,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 8,
        "damagePerKill": 2,
        "maxBonus": 10,
        "damageType": "attack"
      }
    ],
    "effectText": "Deal 18 Attack damage. Apply 2 Vulnerable. After the attack, drain up to 5 HP from the enemy and heal for HP actually lost. The Reaper grows with the run: +2 Attack damage per enemy defeated, up to +10.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 5,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 5 Attack damage. Apply 1 Burn. Ignite the gamble: Heads deals 9 Attack damage; Tails deals 4 and costs 1 HP.",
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
      },
      {
        "kind": "charge_damage",
        "target": "single_enemy",
        "maxEnergy": 1,
        "damagePerEnergy": 4,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 9 Block. Gain 1 Strength for 1 affected turn. Spend 1 unspent Energy to launch a 4-damage ember.",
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
    "effectText": "The first time you deal damage each turn, apply 1 Burn and gain 2 Block.",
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
    "effectText": "Deal 18 Spell damage. Apply 3 Burn, then consume all Burn to deal twice its stacks as Spell damage.",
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
    "effectText": "Gain 5 Block. Slip behind the enemy and steal up to 3 Block.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 8,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 8 Attack damage. Apply 1 Weak. Exploit the enemy's Weak: +2 damage per stack, up to +4.",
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
    "effectText": "At the start of each player turn, gain 1 Shield and 2 Block.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 16,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 6
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 8,
        "damagePerKill": 2,
        "maxBonus": 10,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 16 Spell damage. Heal 6 HP. The tide swells with every enemy defeated this run: +2 damage per kill, up to +10.",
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
    "effectText": "Deal 5 Spell damage. Apply 1 Poison. Pollen reacts to Poison: +1 Spell damage per stack, up to +6.",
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
        "kind": "heal",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "regeneration",
        "stacks": 1
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "thorns",
        "stacks": 2
      }
    ],
    "effectText": "Gain 7 Block. Heal 3 HP. Gain 1 Regeneration. Gain 2 Thorns; the next two Attacks absorbed by Block retaliate.",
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
    "effectText": "At the end of each player turn, apply 1 Poison and heal 1 HP.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 14,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 3
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 2
      }
    ],
    "effectText": "Deal 14 Attack damage. Apply 3 Poison. Heal 3 HP. Consume the enemy's Poison and deal twice the consumed stacks as Spell damage.",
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
    "effectText": "Deal 5 Spell damage. Apply 1 Vulnerable. Coin toss: Heads deals 10 Spell damage; Tails deals 3.",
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
      },
      {
        "kind": "charge_damage",
        "target": "single_enemy",
        "maxEnergy": 1,
        "damagePerEnergy": 4,
        "damageType": "spell"
      }
    ],
    "effectText": "Request 1 Energy. Draw 1 card. Discharge 1 unspent Energy for 4 Spell damage.",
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
    "effectText": "At the end of each player turn, apply 1 Weak and draw 1 card.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 6,
        "damageType": "attack",
        "hits": 3,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 6 Attack damage three times. Storm chain: each other card played this turn adds 1 damage to each of 3 hits (up to +5).",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 7,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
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
    "effectText": "Deal 7 Attack damage. Roll 1d6; the falling stone deals bonus Attack damage equal to the roll.",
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
    "effectText": "Gain 12 Block. Turn 8 of your Block into a crushing root strike.",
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
    "effectText": "At the start of each player turn, gain 3 Block and 1 Strength for 1 affected turn.",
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
        "amount": 17,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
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
    "effectText": "Deal 17 Spell damage. Gain 7 Block. Gain 3 additional Block. Convert 8 Block into 1 Shield if available. After fortifying, convert up to 5 remaining Block into Spell damage.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 6,
        "damageType": "attack",
        "hits": 1,
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 6 Attack damage. Heal 2 HP. Fortune's flare: Heads deals 9 Attack damage; Tails deals 2.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 8,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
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
    "effectText": "Deal 8 Spell damage. Apply 1 Weak. Cleanse 1 debuff. Punish Weak enemies: +2 Spell damage per Weak stack, up to +4.",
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
    "effectText": "At the start of each player turn, cleanse 1 debuff and heal 2 HP.",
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
      },
      {
        "kind": "shield_bash",
        "target": "single_enemy",
        "baseDamage": 0,
        "blockToSpend": 6,
        "damagePerBlock": 1,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 12 Block. Gain 1 Shield. Convert up to 6 Block into a radiant Spell strike.",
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
        "kind": "gain_block",
        "target": "self",
        "amount": 6
      },
      {
        "kind": "lifesteal",
        "target": "single_enemy",
        "amount": 3
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 2,
        "damagePerKill": 1,
        "maxBonus": 6,
        "damageType": "spell"
      }
    ],
    "effectText": "Lose 1 HP (minimum 1 HP remaining). Gain 6 Block. After paying the HP cost, drain up to 3 HP from the enemy and heal for HP actually lost. The grave toll deepens: +1 Spell damage per enemy defeated this run, up to +6.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 6,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "poison",
        "stacks": 2
      },
      {
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "weak",
        "stacks": 1
      },
      {
        "kind": "detonate_poison",
        "target": "single_enemy",
        "multiplier": 1
      }
    ],
    "effectText": "Deal 6 Spell damage. Apply 2 Poison. Apply 1 Weak. Consume Poison and inflict immediate damage equal to its stacks.",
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
    "effectText": "At the end of each player turn, gain 3 Block and apply 1 Vulnerable.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 20,
        "damageType": "spell",
        "hits": 1,
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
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
    "effectText": "Deal 20 Spell damage. Lose 2 HP (minimum 1 HP remaining). Apply 2 Weak. Abyss gamble: Heads deals 20 Spell damage; Tails deals 7 and costs 3 HP.",
    "loreText": "The final dusk demands a price from every star."
  }
]  ,...([
  {
    "id": "xmas-0",
    "name": "Snowball Strike",
    "element": "noel",
    "rarity": "common",
    "cardType": "attack",
    "energyCost": 1,
    "effects": [
      {
        "kind": "damage",
        "target": "single_enemy",
        "amount": 4,
        "hits": 1,
        "damageType": "attack",
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 4 Attack damage. Apply 1 Weak. Roll 1d6 for bonus Attack damage; a high roll hits harder.",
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
        "kind": "gain_block",
        "target": "self",
        "amount": 3
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 3
      }
    ],
    "effectText": "Cleanse 1 debuff. Gain 3 Block. Steal up to 3 enemy Block and turn it into protection.",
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
    "effectText": "Gain 5 Block and 2 Thorns. Each Attack hit absorbed by Block retaliates for 2 Spell damage, consuming 1 Thorns.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 5,
        "hits": 1,
        "damageType": "attack",
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 5 Attack damage. Apply 2 Poison. Thorned holly deals +2 damage per Poison stack, up to +6.",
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
        "kind": "apply_status",
        "target": "single_enemy",
        "status": "vulnerable",
        "stacks": 1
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
    "effectText": "Apply 2 Weak and 1 Vulnerable. Carol of chance: Heads deals 9 Spell damage; Tails deals 2 and costs 1 HP.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 3,
        "hits": 2,
        "damageType": "attack",
        "scalesWithStrength": true,
        "affectedByWeak": true,
        "affectedByVulnerable": true
      },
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
    "effectText": "Deal 3 Attack damage twice. Draw 1 card. Jingle combo: every other card played this turn adds 2 damage to both strikes, up to +6.",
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
        "kind": "draw",
        "target": "self",
        "amount": 1
      },
      {
        "kind": "steal_block",
        "target": "single_enemy",
        "amount": 5
      }
    ],
    "effectText": "Gain 1 Shield. Draw 1 card. Steal up to 5 enemy Block and turn it into your Shield.",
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
    "effectText": "Gain 2 Regeneration. The wreath's sharp evergreen needles grant 1 Thorns.",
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
        "kind": "damage",
        "target": "single_enemy",
        "amount": 8,
        "hits": 1,
        "damageType": "spell",
        "scalesWithStrength": false,
        "affectedByWeak": false,
        "affectedByVulnerable": false
      },
      {
        "kind": "cleanse",
        "target": "self",
        "count": 1
      },
      {
        "kind": "slayer_damage",
        "target": "single_enemy",
        "baseDamage": 5,
        "damagePerKill": 2,
        "maxBonus": 8,
        "damageType": "spell"
      }
    ],
    "effectText": "Deal 8 Spell damage. Cleanse 1 debuff. Winter Star gains +2 damage per enemy defeated this run, up to +8.",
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
      },
      {
        "kind": "charge_damage",
        "target": "single_enemy",
        "maxEnergy": 1,
        "damagePerEnergy": 3,
        "damageType": "spell"
      }
    ],
    "effectText": "Gain 5 Block and 1 Energy. Spend 1 unspent Energy to release a 3-damage hearth flare.",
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
    "effectText": "Pay 3 HP (must have at least 4 HP). Drain up to 7 HP from the enemy and heal for HP actually lost. Krampus' wager: Heads deals 16 Spell damage; Tails deals 5 and costs 3 HP.",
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
        "count": 2
      },
      {
        "kind": "heal",
        "target": "self",
        "amount": 5
      },
      {
        "kind": "apply_status",
        "target": "self",
        "status": "shield",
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
    "effectText": "Cleanse 2 debuffs. Heal 5 HP. Gain 1 Shield. Aurora dice: roll 2d4 and add the total plus 1 as Spell damage.",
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
