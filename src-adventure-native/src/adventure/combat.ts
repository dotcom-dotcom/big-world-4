import { cardDefinitionsV1 } from '../data/cardCatalogue.ts';
import { createBattle } from '../engine/combat/battleEngine.ts';
import type { CardDefinitionV1, EnemyDefinitionV1 } from '../types/cardEffects.ts';
import type { BattleState } from '../types/combat.ts';
import { LATE_BOSSES, ACT_I_BOSS, ACT_I_ELITE_ENEMIES, ACT_I_NORMAL_ENEMIES, ACT_II_BOSS, ACT_II_ELITE_ENEMIES, ACT_II_NORMAL_ENEMIES, ACT_III_BOSS, ACT_III_ELITE_ENEMIES, ACT_III_NORMAL_ENEMIES } from './enemies.ts';
import { createRng } from './random.ts';
import { completeNode } from './run.ts';
import type { MapNode, NodeType, RunState } from './types.ts';

const COMBAT_TYPES: ReadonlySet<NodeType> = new Set(['combat', 'elite', 'boss']);

export function isCombatNode(node: MapNode): boolean {
  return COMBAT_TYPES.has(node.type);
}

/** Stable 32-bit mix of the run seed and a node id (FNV-1a), so every node has its own deterministic stream. */
function nodeSeed(seed: number, nodeId: string): number {
  let hash = (2166136261 ^ seed) >>> 0;
  for (const char of nodeId) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0;
  return hash;
}

function pendingCombatNode(run: RunState): MapNode {
  if (run.status !== 'active' || run.pending === null) throw new Error('There is no pending node to fight.');
  const node = run.map.nodes[run.pending];
  if (!isCombatNode(node)) throw new Error(`Node ${node.id} is a ${node.type} node, not a combat node.`);
  return node;
}

/** The enemy for the pending combat node. Pure: same run seed and node always give the same enemy. */
export function encounterFor(run: RunState): EnemyDefinitionV1 {
  const node = pendingCombatNode(run);
  const act = run.actId === 'act-2-frozen-kingdom' ? 2 : run.actId === 'act-3-abyssal-citadel' || /^act-[4-6]-/.test(run.actId) ? 3 : 1;
  if (node.type === 'boss') {
    const late = Number(run.actId.match(/^act-(\d+)/)?.[1] ?? 1);
    if (late >= 4 && late <= 6) return LATE_BOSSES[late - 4];
    const boss = act === 2 ? ACT_II_BOSS : act >= 3 ? ACT_III_BOSS : ACT_I_BOSS;
    const extra = Math.max(0, Number(run.actId.match(/^act-(\d+)/)?.[1] ?? 1) - 3);
    return extra ? { ...boss, maxHp: boss.maxHp + extra * 15 } : boss;
  }
  const pool = act === 2 ? (node.type === 'elite' ? ACT_II_ELITE_ENEMIES : ACT_II_NORMAL_ENEMIES)
    : act === 3 ? (node.type === 'elite' ? ACT_III_ELITE_ENEMIES : ACT_III_NORMAL_ENEMIES)
    : (node.type === 'elite' ? ACT_I_ELITE_ENEMIES : ACT_I_NORMAL_ENEMIES);
  const base = pool[Math.floor(createRng(nodeSeed(run.seed, node.id))() * pool.length)];
  const level = Math.max(0, Number(run.actId.match(/^act-(\d+)/)?.[1] ?? 1) - 1);
  return level ? { ...base, maxHp: base.maxHp + level * 8 } : base;
}

export interface NodeBattle {
  battle: BattleState;
  enemy: EnemyDefinitionV1;
}

/** Starts the engine battle for the pending node with the run deck and the run's current HP. */
export function startNodeBattle(run: RunState, cards: readonly CardDefinitionV1[] = cardDefinitionsV1): NodeBattle {
  const node = pendingCombatNode(run);
  const enemy = encounterFor(run);
  const battle = createBattle({
    playerMaxHp: run.maxHp, enemy, cards, deck: run.runDeck, randomSeed: nodeSeed(run.seed, `${node.id}:battle`) | 0, enemiesDefeated: run.enemiesDefeated ?? 0,
  });
  battle.player.hp = run.hp;
  return { battle, enemy };
}

/** Applies a finished battle to the run: victory carries HP forward, defeat ends the run. */
export function finishNodeBattle(run: RunState, battle: BattleState): RunState {
  pendingCombatNode(run);
  if (battle.result === undefined) throw new Error('The battle is not finished.');
  if (battle.enemyId !== encounterFor(run).id) throw new Error('This battle belongs to a different encounter.');
  return completeNode({ ...run, enemiesDefeated: (run.enemiesDefeated ?? 0) + (battle.result === 'victory' ? 1 : 0) }, { playerHp: battle.result === 'victory' ? battle.player.hp : 0 });
}
