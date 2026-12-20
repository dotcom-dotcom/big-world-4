import type { CardEffect, EnemyDefinitionV1, EnemyIntentV1, StatusId } from '../types/cardEffects.ts';

/**
 * PROVISIONAL Act I roster ("Whispering Emberwood"). Drafted by the implementer under Product Owner delegation;
 * names, HP and intent numbers are tuning placeholders measured with `npm run adventure:balance` and are
 * NOT approved design. They only use effects the Battle Engine already supports (single enemy, no enemy Powers).
 */
const hit = (amount: number, hits = 1): CardEffect => ({
  kind: 'damage', target: 'single_enemy', amount, damageType: 'attack', hits,
  scalesWithStrength: true, affectedByWeak: true, affectedByVulnerable: true,
});
const attack = (id: string, label: string, amount: number, hits = 1, extra: CardEffect[] = []): EnemyIntentV1 =>
  ({ id, label: hits > 1 ? `${label} — ${amount} × ${hits}` : `${label} — ${amount}`, kind: 'attack', effects: [hit(amount, hits), ...extra] });
const other = (id: string, label: string, effects: CardEffect[]): EnemyIntentV1 => ({ id, label, kind: 'other', effects });
const block = (amount: number): CardEffect => ({ kind: 'gain_block', target: 'self', amount });
const onPlayer = (status: StatusId, stacks: number, durationTurns?: number): CardEffect =>
  ({ kind: 'apply_status', target: 'single_enemy', status, stacks, ...(durationTurns ? { durationTurns } : {}) });
const onSelf = (status: StatusId, stacks: number): CardEffect => ({ kind: 'apply_status', target: 'self', status, stacks });

export const ACT_I_NORMAL_ENEMIES: EnemyDefinitionV1[] = [
  {
    id: 'emberwood-ember-wisp', name: 'Ember Wisp', maxHp: 28,
    intents: [attack('flame-lash', 'Flame Lash', 8), attack('spark-burst', 'Spark Burst', 4, 2), other('smolder', 'Smolder — Block', [block(6)])],
  },
  {
    id: 'emberwood-thorn-stalker', name: 'Thorn Stalker', maxHp: 34,
    intents: [attack('bramble-claw', 'Bramble Claw', 8), other('rooting-vines', 'Rooting Vines — Weak', [onPlayer('weak', 1, 1)]), attack('thorn-rake', 'Thorn Rake', 5, 2)],
  },
  {
    id: 'emberwood-cinder-imp', name: 'Cinder Imp', maxHp: 30,
    intents: [attack('ash-nip', 'Ash Nip', 5, 1, [onPlayer('burn', 1)]), attack('scorch', 'Scorch', 9), other('ash-cloud', 'Ash Cloud — Block', [block(7)])],
  },
  {
    id: 'emberwood-mosshide-brute', name: 'Mosshide Brute', maxHp: 38,
    intents: [attack('heavy-slam', 'Heavy Slam', 9), other('moss-guard', 'Moss Guard — Block', [block(8)]), attack('shoulder-charge', 'Shoulder Charge', 6)],
  },
];

export const ACT_I_ELITE_ENEMIES: EnemyDefinitionV1[] = [
  {
    id: 'emberwood-warden', name: 'Emberwood Warden', maxHp: 50,
    intents: [
      attack('cleaving-strike', 'Cleaving Strike', 11),
      other('bark-armor', 'Bark Armor — Block', [block(8)]),
      attack('scorching-flurry', 'Scorching Flurry', 3, 3),
      other('smoldering-roar', 'Smoldering Roar — Weak + Burn', [onPlayer('weak', 1, 1), onPlayer('burn', 1)]),
    ],
  },
  {
    id: 'emberwood-hollow-stag', name: 'Hollow Stag', maxHp: 56,
    intents: [
      attack('gore', 'Gore', 10),
      other('hollow-bellow', 'Hollow Bellow — Vulnerable', [onPlayer('vulnerable', 1, 1)]),
      attack('trample', 'Trample', 5, 2),
      other('antler-guard', 'Antler Guard — Block', [block(9)]),
    ],
  },
];

export const ACT_I_BOSS: EnemyDefinitionV1 = {
  id: 'emberwood-ashen-treant', name: 'The Ashen Treant', maxHp: 56,
  intents: [
    attack('root-lash', 'Root Lash', 8),
    other('ember-breath', 'Ember Breath — Burn', [onPlayer('burn', 2)]),
    other('bark-armor', 'Bark Armor — Shield + Block', [onSelf('shield', 1), block(10)]),
    attack('crushing-branch', 'Crushing Branch', 12),
    other('whispering-curse', 'Whispering Curse — Weak + Vulnerable', [onPlayer('weak', 1, 1), onPlayer('vulnerable', 1, 1)]),
    attack('wildfire', 'Wildfire', 3, 4),
    other('rage-of-ash', 'Rage of Ash — Strength + Block', [onSelf('strength', 1), block(6)]),
  ],
};

export const ACT_I_ENEMIES: readonly EnemyDefinitionV1[] = [...ACT_I_NORMAL_ENEMIES, ...ACT_I_ELITE_ENEMIES, ACT_I_BOSS];

/** Later acts use their own encounter pools and bosses. */
export const ACT_II_NORMAL_ENEMIES: EnemyDefinitionV1[] = [
  { id:'frost-ice-wisp', name:'Ice Wisp', maxHp:38, intents:[attack('ice-shard','Ice Shard',9),other('frost','Frost Veil — Block',[block(9)]),attack('hail','Hail',4,3)] },
  { id:'frost-wolf', name:'Glacier Wolf', maxHp:44, intents:[attack('fang','Frozen Fang',10),other('chill','Chill — Weak',[onPlayer('weak',1,1)]),attack('pounce','Pounce',6,2)] },
];
export const ACT_II_ELITE_ENEMIES: EnemyDefinitionV1[] = [
  { id:'frost-knight', name:'Frost Knight', maxHp:65, intents:[attack('blade','Glacial Blade',13),other('armor','Ice Armor',[block(12)]),attack('flurry','Ice Flurry',5,3)] },
];
export const ACT_II_BOSS: EnemyDefinitionV1 = {
  id:'frost-queen', name:'The Frost Queen', maxHp:78, intents:[attack('shard','Crystal Shard',12),other('freeze','Frozen Crown',[onPlayer('vulnerable',1,1)]),other('ward','Ice Ward',[block(14)]),attack('storm','Blizzard',5,3)]
};
export const ACT_III_NORMAL_ENEMIES: EnemyDefinitionV1[] = [
  { id:'abyss-sentinel', name:'Abyss Sentinel', maxHp:48, intents:[attack('strike','Void Strike',12),other('guard','Void Guard',[block(10)]),attack('sweep','Dark Sweep',6,2)] },
  { id:'abyss-wraith', name:'Dusk Wraith', maxHp:46, intents:[other('curse','Dusk Curse',[onPlayer('weak',1,1)]),attack('claw','Shadow Claw',11),attack('flurry','Shadow Flurry',4,3)] },
];
export const ACT_III_ELITE_ENEMIES: EnemyDefinitionV1[] = [
  { id:'abyss-keeper', name:'Citadel Keeper', maxHp:72, intents:[attack('slam','Void Slam',15),other('armor','Obsidian Armor',[block(15)]),attack('fury','Dark Fury',6,3)] },
];
export const ACT_III_BOSS: EnemyDefinitionV1 = {
  id:'abyss-sovereign', name:'The Abyss Sovereign', maxHp:95, intents:[attack('strike','Abyssal Strike',14),other('curse','Sovereign Curse',[onPlayer('vulnerable',1,1),onPlayer('weak',1,1)]),other('shield','Void Shield',[onSelf('shield',1),block(12)]),attack('storm','Night Storm',6,3)]
};

export const LATE_BOSSES: EnemyDefinitionV1[] = [
  {id:'storm-tempest',name:'The Tempest King',maxHp:110,intents:[attack('thunder','Thunder Strike',16),other('ward','Storm Ward',[block(16)]),attack('storm','Thunderstorm',6,3)]},
  {id:'solar-emperor',name:'The Solar Emperor',maxHp:125,intents:[attack('sun','Solar Flare',18),other('crown','Solar Crown',[onSelf('strength',1)]),attack('rays','Sun Rays',5,4)]},
  {id:'void-tyrant',name:'The Void Tyrant',maxHp:140,intents:[attack('void','Void Cleave',20),other('shield','Void Barrier',[onSelf('shield',1),block(16)]),other('curse','Void Curse',[onPlayer('weak',1,1)]),attack('storm','Eclipse',7,3)]}
];
