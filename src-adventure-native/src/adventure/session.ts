/**
 * Pure game-session layer for the Adventure screen: every function takes a Session and returns a new one.
 * The React UI only renders a Session and calls these functions, so the whole flow is testable without a browser.
 */
import { cardDefinitionsV1 } from '../data/cardCatalogue.ts';
import { STARTER_DECK_IDS } from '../data/starterDeck.ts';
import { endPlayerTurn, getCurrentEnemyIntent, playCard } from '../engine/combat/battleEngine.ts';
import type { CardDefinitionV1, EnemyDefinitionV1 } from '../types/cardEffects.ts';
import type { BattleState } from '../types/combat.ts';
import { finishNodeBattle, isCombatNode, startNodeBattle } from './combat.ts';
import { availableNodeIds, enterNode, completeNode, resolveNonCombatNode, startRun } from './run.ts';
import { validateBattleDeck } from '../engine/combat/validateCombatData.ts';
import type { RunState } from './types.ts';
import { ADVENTURE_ACTS } from './config.ts';
import { generateWorld } from './worldGenerator.ts';
import { COMBO_RECIPES } from '../engine/combat/comboCatalogue.ts';

export type Session =
  | { kind: 'map'; run: RunState }
  | { kind: 'battle'; run: RunState; battle: BattleState; enemy: EnemyDefinitionV1; log: string[]; tacticUsed?: boolean }
  | { kind: 'node'; run: RunState }
  | { kind: 'over'; run: RunState };

const cardOf = (id: string): CardDefinitionV1 => cardDefinitionsV1.find((card) => card.id === id) as CardDefinitionV1;

/** Start with the selected deck, using only copies actually owned. */
export function newSession(seed: number, ownedQuantities: Readonly<Record<string, number>> = {}, deck: readonly string[] = STARTER_DECK_IDS): Session {
  return { kind: 'map', run: startRun({ seed, deck, owned: ownedQuantities, cards: cardDefinitionsV1 }) };
}

export function reachableNodes(session: Session): string[] {
  return session.kind === 'map' ? availableNodeIds(session.run) : [];
}

export function chooseNode(session: Session, nodeId: string): Session {
  if (session.kind !== 'map') throw new Error('Choose a node from the map.');
  const run = enterNode(session.run, nodeId);
  if (run.map.nodes[nodeId].type === 'empty') return { kind: 'map', run: resolveNonCombatNode(run) };
  if (!isCombatNode(run.map.nodes[nodeId])) return { kind: 'node', run };
  const { battle, enemy } = startNodeBattle(run);
  return { kind: 'battle', run, battle, enemy, log: [`${enemy.name} appears!`] };
}

const keep = (log: string[], ...lines: string[]): string[] => [...log, ...lines].slice(-8);

export interface PlayOutcome {
  session: Session;
  /** Shown to the player when the card could not be played. */
  message?: string;
}

/**
 * Asks the engine itself whether a card could be played right now, using a dry run on a copy of the state
 * (playCard is pure), so the UI never guesses rules such as Energy, HP costs or the card cap.
 */
export function canPlay(session: Session, cardId: string): { ok: boolean; reason?: string } {
  if (session.kind !== 'battle') return { ok: false, reason: 'No battle in progress.' };
  if (session.battle.result) return { ok: false, reason: 'The battle is over.' };
  if (session.battle.playerActionSkipped) return { ok: false, reason: 'You are Stunned this turn.' };
  const attempt = playCard(session.battle, cardId, cardDefinitionsV1);
  return attempt.played ? { ok: true } : { ok: false, reason: attempt.reason ?? 'That card cannot be played now.' };
}

export function playHandCard(session: Session, cardId: string): PlayOutcome {
  if (session.kind !== 'battle') throw new Error('There is no battle in progress.');
  const { battle, enemy, run } = session;
  const result = playCard(battle, cardId, cardDefinitionsV1);
  if (!result.played) return { session, message: result.reason ?? 'That card cannot be played now.' };
  const after = result.state;
  const lines = [`You play ${cardOf(cardId).name}.`];
  if (result.cancelledByFreeze) lines.push('Frozen! The attack is cancelled.');
  else {
    if (after.lastCombo && after.lastCombo.id !== battle.lastCombo?.id) {
      const recipe = COMBO_RECIPES.find(combo => combo.id === after.lastCombo?.id);
      if (recipe) lines.push(`Combo! ${recipe.name}: +${recipe.bonusDamage} bonus damage.`);
    }
    if (after.enemy.hp < battle.enemy.hp) lines.push(`${enemy.name} loses ${battle.enemy.hp - after.enemy.hp} HP.`);
    if (after.player.block > battle.player.block) lines.push(`You gain ${after.player.block - battle.player.block} Block.`);
    if (after.player.hp > battle.player.hp) lines.push(`You heal ${after.player.hp - battle.player.hp} HP.`);
    if (after.player.hp < battle.player.hp) lines.push(`You lose ${battle.player.hp - after.player.hp} HP.`);
    const mini = after.lastMinigame;
    // playCard clears the previous result before resolving this card.
    if (mini) {
      lines.push(mini.kind === 'dice'
        ? 'Dice roll: ' + mini.rolls.join(' + ') + ' = ' + mini.total + '.'
        : 'Coin flip: ' + mini.face + '.');
    }
  }
  return { session: { ...session, run, enemy, battle: after, log: keep(session.log, ...lines) } };
}

export function endTurn(session: Session): Session {
  if (session.kind !== 'battle') throw new Error('There is no battle in progress.');
  if (session.battle.result) throw new Error('The battle is already over.');
  const { battle, enemy } = session;
  const intent = getCurrentEnemyIntent(battle, enemy);
  const after = endPlayerTurn(battle, enemy, cardDefinitionsV1);
  const lines = [`${enemy.name} uses ${intent.label}.`];
  if (after.player.hp < battle.player.hp) lines.push(`You take ${battle.player.hp - after.player.hp} damage.`);
  if (after.result === 'victory') lines.push(`${enemy.name} is defeated!`);
  if (after.result === 'defeat') lines.push('You have fallen...');
  return { ...session, battle: after, log: keep(session.log, ...lines) };
}

/** After the result overlay: applies the finished battle to the run and returns to the map (or the end screen). */
export function leaveBattle(session: Session): Session {
  if (session.kind !== 'battle') throw new Error('There is no battle in progress.');
  const run = finishNodeBattle(session.run, session.battle);
  return run.status === 'active' ? { kind: 'map', run } : { kind: 'over', run };
}

export function leaveNode(session: Session): Session {
  if (session.kind !== 'node') throw new Error('There is no node to resolve.');
  const run = resolveNonCombatNode(session.run);
  return run.status === 'active' ? { kind: 'map', run } : { kind: 'over', run };
}

/** Rewards are temporary to this run, never added to the permanent collection. */
export function nodeRewardCards(session: Session): CardDefinitionV1[] {
  if (session.kind !== 'node') return [];
  const deck = session.run.runDeck;
  const pool = cardDefinitionsV1.filter(card =>
    validateBattleDeck([...deck, card.id], cardDefinitionsV1).valid);
  if (!pool.length) return [];
  const offset = ((session.run.seed + session.run.visited.length * 7) % pool.length + pool.length) % pool.length;
  return Array.from({ length: Math.min(3, pool.length) }, (_, i) => pool[(offset + i) % pool.length]);
}

export function resolveNodeChoice(session: Session, choice: 'heal' | 'reward' | 'leave', cardId?: string): Session {
  if (session.kind !== 'node') return session;
  const run = session.run;
  const node = run.map.nodes[run.pending as string];
  if (node.type === 'rest') return leaveNode(session);
  let hp = run.hp;
  let deck = [...run.runDeck];
  if (choice === 'heal' && node.type === 'event') hp = Math.min(run.maxHp, hp + 6);
  if (choice === 'reward' && (node.type === 'treasure' || node.type === 'shop' || node.type === 'event')) {
    if (!nodeRewardCards(session).some(card => card.id === cardId)) return session;
    if (node.type === 'shop' && hp <= 3) return session;
    if (node.type === 'shop') hp -= 3;
    deck.push(cardId as string);
  }
  const next = completeNode({ ...run, runDeck: deck }, { playerHp: hp });
  return next.status === 'active' ? { kind: 'map', run: next } : { kind: 'over', run: next };
}

/** Continue after a boss, keeping the run deck and remaining HP. */
export function nextAct(session: Session): Session {
  if (session.kind !== 'over' || session.run.status !== 'victory') return session;
  const run = session.run;
  const index = ADVENTURE_ACTS.findIndex(act => act.id === run.actId);
  const act = index >= 0 ? ADVENTURE_ACTS[index + 1] : undefined;
  if (!act) return session;
  const map = generateWorld(run.seed, act);
  return { kind: 'map', run: { ...run, actId: act.id, map, position: null, pending: null, visited: [], bountyClaimed: false, npcQuest: undefined, courierQuest: undefined, status: 'active' } };
}

/** Adventure-only tactical resource: one choice per encounter, never usable while stunned. */
export function useAdventureTactic(session: Session, choice: 'guard' | 'recover'): Session {
  if (session.kind !== 'battle' || session.tacticUsed || session.battle.result ||
      session.battle.playerActionSkipped || session.battle.phase !== 'player_action') return session;
  const player = session.battle.player;
  if (choice === 'recover' && player.hp >= player.maxHp) return session;
  const next = choice === 'guard'
    ? { ...player, block: player.block + 5 }
    : { ...player, hp: Math.min(player.maxHp, player.hp + 3) };
  return { ...session, tacticUsed: true, battle: { ...session.battle, player: next },
    log: keep(session.log, choice === 'guard' ? 'Tactic: gain 5 Block.' : 'Tactic: recover 3 HP.') };
}

/** Seeded room stories stay stable when the player reopens the screen. */
export function adventureEventStory(session: Session): { title: string; description: string } {
  const stories = [
    { title: 'The abandoned shrine', description: 'A cracked shrine hums with power. Offer blood to claim a card, or rest in its light.' },
    { title: 'The wandering merchant', description: 'A hooded traveler offers a mysterious card in exchange for a little of your strength.' },
    { title: 'The enchanted spring', description: 'A spring glows beneath the roots. Drink to recover, or disturb its magic for a card.' },
    { title: 'The sealed vault', description: 'A forgotten vault responds to your touch. Break the seal at a cost to claim its treasure.' },
  ];
  const index = Math.abs(session.run.seed + session.run.visited.length * 7) % stories.length;
  return stories[index];
}

/** Pay a fixed HP cost for an event reward; never kill the player or change ownership. */
export function claimEventRisk(session: Session, cardId: string): Session {
  if (session.kind !== 'node' || session.run.hp <= 3) return session;
  const node = session.run.map.nodes[session.run.pending as string];
  if (node.type !== 'event') return session;
  const next = resolveNodeChoice(session, 'reward', cardId);
  if (next === session) return session;
  return { ...next, run: { ...next.run, hp: next.run.hp - 3 } };
}

/** Only remove a card when the resulting run deck remains legal. */
function removableCardIndices(deck: readonly string[]): number[] {
  return deck.flatMap((_, index) => {
    const remaining = deck.filter((__, i) => i !== index);
    return validateBattleDeck(remaining, cardDefinitionsV1).valid ? [index] : [];
  });
}

function removeRandomLegalCard(deck: string[], seed: number): void {
  const indices = removableCardIndices(deck);
  if (indices.length) deck.splice(indices[Math.abs(seed) % indices.length], 1);
}

/** Each discovery offers a different trade-off, rather than the same heal/card choice. */
export function discoveryOptions(session: Session): { label: string; action: 'vitality' | 'scout' | 'purge' | 'gamble'; disabled: boolean }[] {
  if (session.kind !== 'node') return [];
  const run = session.run;
  const story = adventureEventStory(session).title;
  if (story === 'The enchanted spring') return [
    { label: 'Drink: recover 6 HP', action: 'vitality', disabled: run.hp >= run.maxHp },
    { label: 'Bathe: gain 3 maximum HP', action: 'scout', disabled: false },
  ];
  if (story === 'The abandoned shrine') return [
    { label: 'Offer 3 HP: gain 5 maximum HP', action: 'vitality', disabled: run.hp <= 3 },
    { label: 'Cleanse: remove one random card from this run', action: 'purge', disabled: removableCardIndices(run.runDeck).length === 0 },
  ];
  if (story === 'The wandering merchant') return [
    { label: 'Trade 3 HP: remove one random card', action: 'purge', disabled: run.hp <= 3 || removableCardIndices(run.runDeck).length === 0 },
    { label: 'Ask for directions: recover 3 HP', action: 'scout', disabled: false },
  ];
  return [
    { label: 'Open the vault: gamble 3 HP for a random card', action: 'gamble', disabled: run.hp <= 3 || nodeRewardCards(session).length === 0 },
    { label: 'Leave the seal intact', action: 'scout', disabled: false },
  ];
}

export function resolveDiscovery(session: Session, action: 'vitality' | 'scout' | 'purge' | 'gamble'): Session {
  if (session.kind !== 'node') return session;
  const run = session.run;
  if (run.map.nodes[run.pending as string]?.type !== 'event') return session;
  if (!discoveryOptions(session).some(option => option.action === action && !option.disabled)) return session;
  const story = adventureEventStory(session).title;
  let hp = run.hp, maxHp = run.maxHp;
  let deck = [...run.runDeck];
  if (story === 'The enchanted spring') {
    if (action === 'vitality') hp += 6;
    else { maxHp += 3; hp += 3; }
  } else if (story === 'The abandoned shrine') {
    if (action === 'vitality') { hp -= 3; maxHp += 5; hp += 5; }
    else removeRandomLegalCard(deck, run.seed + run.visited.length);
  } else if (story === 'The wandering merchant') {
    if (action === 'purge') { hp -= 3; removeRandomLegalCard(deck, run.seed + run.visited.length); }
    else hp += 3;
  } else if (action === 'gamble') {
    const cards = nodeRewardCards(session);
    if (!cards.length) return session;
    hp -= 3;
    deck.push(cards[Math.abs(run.seed + run.visited.length) % cards.length].id);
  }
  const next = completeNode({ ...run, maxHp, runDeck: deck }, { playerHp: Math.min(maxHp, hp) });
  return next.status === 'active' ? { kind: 'map', run: next } : { kind: 'over', run: next };
}

/** A regional bounty rewards exploration and combat, once per act. */
export function bountyProgress(run: RunState): { fights: number; discoveries: number; ready: boolean } {
  const fights = run.visited.filter(id => ['combat', 'elite'].includes(run.map.nodes[id]?.type)).length;
  const discoveries = run.visited.filter(id => ['event', 'treasure'].includes(run.map.nodes[id]?.type)).length;
  return { fights, discoveries, ready: fights >= 3 && discoveries >= 2 && !run.bountyClaimed };
}
export function claimBounty(session: Session): Session {
  if (session.kind !== 'map' || !bountyProgress(session.run).ready) return session;
  return { ...session, run: { ...session.run, bountyClaimed: true } };
}

/** The ranger's contract counts distinct enemy camps cleared after accepting it. */
export function rangerQuestProgress(run: RunState): { count: number; ready: boolean } {
  const quest = run.npcQuest;
  if (!quest) return { count: 0, ready: false };
  const count = new Set(run.visited.filter(id =>
    !quest.baseline.includes(id) && ['combat', 'elite'].includes(run.map.nodes[id]?.type)
  )).size;
  return { count, ready: quest.status === 'active' && count >= 2 };
}

export function acceptRangerQuest(session: Session): Session {
  if (session.kind !== 'node' || session.run.npcQuest) return session;
  const node = session.run.map.nodes[session.run.pending as string];
  if (node?.type !== 'event') return session;
  const next = leaveNode(session);
  return { ...next, run: { ...next.run, npcQuest: { status: 'active', baseline: [...next.run.visited] } } };
}

export function claimRangerQuest(session: Session): Session {
  if (session.kind !== 'map' || !rangerQuestProgress(session.run).ready) return session;
  const quest = session.run.npcQuest!;
  return { ...session, run: { ...session.run, npcQuest: { ...quest, status: 'claimed' } } };
}

/** Whether a treasure remains reachable on at least one forward route. */
export function hasReachableParcel(run: RunState): boolean {
  const queue = [...availableNodeIds(run)];
  const seen = new Set<string>();
  while (queue.length) {
    const id = queue.pop()!;
    if (seen.has(id)) continue;
    seen.add(id);
    const node = run.map.nodes[id];
    if (!node || run.visited.includes(id)) continue;
    if (node.type === 'treasure') return true;
    queue.push(...node.next);
  }
  return false;
}

/** A roadside courier asks the player to recover a lost parcel from a new cache. */
export function acceptCourierQuest(session: Session): Session {
  if (session.kind !== 'node' || session.run.courierQuest) return session;
  const node = session.run.map.nodes[session.run.pending as string];
  if (node?.type !== 'event') return session;
  const next = leaveNode(session);
  if (!hasReachableParcel(next.run)) return session;
  return { ...next, run: { ...next.run, courierQuest: {
    status: 'active', baseline: [...next.run.visited], origin: node.id,
  } } };
}

export function courierQuestReady(run: RunState): boolean {
  const quest = run.courierQuest;
  return !!quest && quest.status === 'active' && run.visited.some(id =>
    !quest.baseline.includes(id) && run.map.nodes[id]?.type === 'treasure');
}

export function claimCourierQuest(session: Session): Session {
  if (session.kind !== 'map' || !courierQuestReady(session.run)) return session;
  const quest = session.run.courierQuest!;
  // Routes are forward-only: deliver at the current location once the parcel is found.
  return { ...session, run: { ...session.run, courierQuest: { ...quest, status: 'claimed' } } };
}
