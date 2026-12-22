import type {
  CardDefinitionV1,
  CardEffect,
  EnemyDefinitionV1,
  EnemyIntentV1,
  StatusId,
} from '../../types/cardEffects.ts';
import type { RarityType } from '../../types/card.ts';

export const MIN_BATTLE_DECK_SIZE = 1;
export const MAX_BATTLE_DECK_SIZE = 50;
export const RARITY_COPY_LIMITS: Record<RarityType, number> = {
  common: 3,
  rare: 3,
  epic: 2,
  legendary: 1,
  mythic: 1,
};

const STATUS_CAPS: Record<StatusId, number> = {
  burn: 10, poison: 10, freeze: 1, stun: 1, shield: 3,
  regeneration: 10, weak: 2, vulnerable: 2, silence: 2, strength: 10, thorns: 3,
};
const TIMED_STATUSES = new Set<StatusId>(['weak', 'vulnerable', 'silence', 'strength']);
const PLAYER_ONLY_EFFECTS = new Set<CardEffect['kind']>(['draw', 'gain_energy', 'add_power', 'roll_damage', 'coin_flip', 'slayer_damage', 'combo_damage', 'status_damage', 'detonate_poison', 'shield_bash', 'steal_block', 'charge_damage']);

export interface ValidationIssue {
  path: string;
  message: string;
}
export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

function issue(issues: ValidationIssue[], path: string, message: string): void {
  issues.push({ path, message });
}

function validateEffects(
  effects: readonly CardEffect[],
  path: string,
  issues: ValidationIssue[],
  knownPowerIds: ReadonlySet<string>,
  enemyActor = false,
): void {
  if (!Array.isArray(effects) || effects.length > 8) {
    issue(issues, path, 'Effects must be an array containing no more than 8 entries.');
    return;
  }

  effects.forEach((effect, index) => {
    const at = `${path}[${index}]`;
    if (!effect || typeof effect !== 'object' || !('kind' in effect)) {
      issue(issues, at, 'Effect must have a supported kind.');
      return;
    }
    if (enemyActor && PLAYER_ONLY_EFFECTS.has(effect.kind)) {
      issue(issues, at, `${effect.kind} is not allowed in an enemy intent.`);
    }

    switch (effect.kind) {
      case 'damage':
        if (!['single_enemy', 'all_enemies', 'random_enemy'].includes(effect.target)) issue(issues, at, 'Damage must target an enemy.');
        if (!Number.isInteger(effect.amount) || effect.amount < 1 || effect.amount > 30) issue(issues, at, 'Damage amount must be an integer from 1 to 30.');
        if (!Number.isInteger(effect.hits) || effect.hits < 1 || effect.hits > 5) issue(issues, at, 'Hit count must be an integer from 1 to 5.');
        if (!['attack', 'spell', 'true'].includes(effect.damageType)) issue(issues, at, 'Unsupported damage type.');
        for (const flag of ['scalesWithStrength', 'affectedByWeak', 'affectedByVulnerable'] as const) {
          if (typeof effect[flag] !== 'boolean') issue(issues, at, `Damage modifier flag ${flag} must be an explicit boolean.`);
        }
        if (effect.damageType === 'true' && (effect.scalesWithStrength || effect.affectedByWeak || effect.affectedByVulnerable)) {
          issue(issues, at, 'True damage cannot scale with Strength or be modified by Weak/Vulnerable.');
        }
        break;
      case 'lifesteal':
        if (effect.target !== 'single_enemy' || !Number.isInteger(effect.amount) || effect.amount < 1 || effect.amount > 15) issue(issues, at, 'Invalid lifesteal.');
        break;
      case 'detonate_burn':
        if (effect.target !== 'single_enemy' || !Number.isInteger(effect.multiplier) || effect.multiplier < 1 || effect.multiplier > 3) issue(issues, at, 'Invalid burn detonation.');
        break;
      case 'fortify':
        if (effect.target !== 'self' || !Number.isInteger(effect.amount) || effect.amount < 1 || effect.amount > 15) issue(issues, at, 'Invalid fortify.');
        break;
      case 'roll_damage':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Dice damage must target one enemy.');
        if (!Number.isInteger(effect.diceCount) || effect.diceCount < 1 || effect.diceCount > 4) issue(issues, at, 'Dice count must be from 1 to 4.');
        if (!Number.isInteger(effect.dieSides) || effect.dieSides < 4 || effect.dieSides > 12) issue(issues, at, 'Dice sides must be from 4 to 12.');
        if (!Number.isInteger(effect.baseDamage) || effect.baseDamage < 0 || effect.baseDamage > 20) issue(issues, at, 'Base damage must be from 0 to 20.');
        if (!Number.isInteger(effect.damagePerPoint) || effect.damagePerPoint < 1 || effect.damagePerPoint > 4) issue(issues, at, 'Damage per die point must be from 1 to 4.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported dice damage type.');
        break;
      case 'coin_flip':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Coin flip must target one enemy.');
        for (const value of [effect.headsDamage, effect.tailsDamage]) if (!Number.isInteger(value) || value < 0 || value > 25) issue(issues, at, 'Coin damage must be from 0 to 25.');
        if (!Number.isInteger(effect.selfDamageOnTails) || effect.selfDamageOnTails < 0 || effect.selfDamageOnTails > 10) issue(issues, at, 'Coin backlash must be from 0 to 10.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported coin-flip damage type.');
        break;
      case 'slayer_damage':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Slayer damage must target one enemy.');
        if (!Number.isInteger(effect.baseDamage) || effect.baseDamage < 1 || effect.baseDamage > 25) issue(issues, at, 'Slayer base damage must be from 1 to 25.');
        if (!Number.isInteger(effect.damagePerKill) || effect.damagePerKill < 1 || effect.damagePerKill > 5) issue(issues, at, 'Slayer damage per kill must be from 1 to 5.');
        if (!Number.isInteger(effect.maxBonus) || effect.maxBonus < 0 || effect.maxBonus > 25) issue(issues, at, 'Slayer bonus cap must be from 0 to 25.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported slayer damage type.');
        break;
      case 'combo_damage':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Combo damage must target one enemy.');
        if (!Number.isInteger(effect.baseDamage) || effect.baseDamage < 1 || effect.baseDamage > 20) issue(issues, at, 'Combo base damage must be from 1 to 20.');
        if (!Number.isInteger(effect.damagePerCard) || effect.damagePerCard < 1 || effect.damagePerCard > 5) issue(issues, at, 'Combo damage per card must be from 1 to 5.');
        if (!Number.isInteger(effect.maxBonus) || effect.maxBonus < 0 || effect.maxBonus > 20) issue(issues, at, 'Combo bonus cap must be from 0 to 20.');
        if (!Number.isInteger(effect.hits) || effect.hits < 1 || effect.hits > 4) issue(issues, at, 'Combo hit count must be from 1 to 4.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported combo damage type.');
        break;
      case 'status_damage':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Status damage must target one enemy.');
        if (!Number.isInteger(effect.baseDamage) || effect.baseDamage < 1 || effect.baseDamage > 20) issue(issues, at, 'Status base damage must be from 1 to 20.');
        if (!Number.isInteger(effect.damagePerStack) || effect.damagePerStack < 1 || effect.damagePerStack > 5) issue(issues, at, 'Status damage per stack must be from 1 to 5.');
        if (!Number.isInteger(effect.maxBonus) || effect.maxBonus < 0 || effect.maxBonus > 20) issue(issues, at, 'Status damage cap must be from 0 to 20.');
        if (!['burn', 'poison', 'freeze', 'weak', 'vulnerable'].includes(effect.status)) issue(issues, at, 'Unsupported status for bonus damage.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported status damage type.');
        break;
      case 'detonate_poison':
        if (effect.target !== 'single_enemy' || !Number.isInteger(effect.multiplier) || effect.multiplier < 1 || effect.multiplier > 3) issue(issues, at, 'Invalid poison detonation.');
        break;
      case 'shield_bash':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Shield Bash must target one enemy.');
        if (!Number.isInteger(effect.baseDamage) || effect.baseDamage < 0 || effect.baseDamage > 15) issue(issues, at, 'Shield Bash base damage must be from 0 to 15.');
        if (!Number.isInteger(effect.blockToSpend) || effect.blockToSpend < 1 || effect.blockToSpend > 20) issue(issues, at, 'Shield Bash Block spend must be from 1 to 20.');
        if (!Number.isInteger(effect.damagePerBlock) || effect.damagePerBlock < 1 || effect.damagePerBlock > 3) issue(issues, at, 'Shield Bash multiplier must be from 1 to 3.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported Shield Bash damage type.');
        break;
      case 'steal_block':
        if (effect.target !== 'single_enemy' || !Number.isInteger(effect.amount) || effect.amount < 1 || effect.amount > 20) issue(issues, at, 'Invalid block theft amount.');
        break;
      case 'charge_damage':
        if (effect.target !== 'single_enemy') issue(issues, at, 'Charge damage must target one enemy.');
        if (!Number.isInteger(effect.maxEnergy) || effect.maxEnergy < 1 || effect.maxEnergy > 4) issue(issues, at, 'Energy spend cap must be from 1 to 4.');
        if (!Number.isInteger(effect.damagePerEnergy) || effect.damagePerEnergy < 1 || effect.damagePerEnergy > 8) issue(issues, at, 'Damage per Energy must be from 1 to 8.');
        if (!['attack', 'spell'].includes(effect.damageType)) issue(issues, at, 'Unsupported charge damage type.');
        break;
      case 'lose_hp':
        if (effect.target !== 'self') issue(issues, at, 'HP costs must target self.');
        if (!Number.isInteger(effect.amount) || effect.amount < 1 || effect.amount > 30) issue(issues, at, 'HP loss must be an integer from 1 to 30.');
        if (!Number.isInteger(effect.minRemaining) || effect.minRemaining < 1) issue(issues, at, 'minRemaining must be a positive integer.');
        break;
      case 'gain_block':
      case 'heal':
      case 'draw':
      case 'gain_energy':
        if (effect.target !== 'self') issue(issues, at, `${effect.kind} must target self.`);
        if (!Number.isInteger(effect.amount) || effect.amount < 1 || effect.amount > 30) issue(issues, at, 'Amount must be an integer from 1 to 30.');
        break;
      case 'apply_status':
        if (!['self', 'single_enemy', 'all_enemies', 'random_enemy'].includes(effect.target)) issue(issues, at, 'Unsupported status target.');
        if (!(effect.status in STATUS_CAPS)) issue(issues, at, 'Unknown status ID.');
        if (!Number.isInteger(effect.stacks) || effect.stacks < 1 || effect.stacks > 10) issue(issues, at, 'Status stacks must be an integer from 1 to 10.');
        if (TIMED_STATUSES.has(effect.status)) {
          if (effect.durationTurns !== undefined && (!Number.isInteger(effect.durationTurns) || effect.durationTurns < 1 || effect.durationTurns > 5)) {
            issue(issues, at, 'Timed status duration must be an integer from 1 to 5.');
          }
        } else if (effect.durationTurns !== undefined) {
          issue(issues, at, `${effect.status} does not accept durationTurns.`);
        }
        break;
      case 'cleanse':
        if (effect.target !== 'self') issue(issues, at, 'Cleanse must target self.');
        if (!Number.isInteger(effect.count) || effect.count < 1 || effect.count > 10) issue(issues, at, 'Cleanse count must be an integer from 1 to 10.');
        break;
      case 'add_power':
        if (effect.target !== 'self') issue(issues, at, 'add_power must target self.');
        if (!knownPowerIds.has(effect.powerId)) issue(issues, at, `Unknown Power ID: ${effect.powerId}.`);
        break;
      default:
        issue(issues, at, 'Unknown effect kind.');
    }
  });
}

export function validateCardDefinitions(cards: readonly CardDefinitionV1[], catalogue: readonly CardDefinitionV1[] = cards): ValidationResult {
  const issues: ValidationIssue[] = [];
  const ids = new Set<string>();
  const powerIds = new Set(catalogue.filter((card) => card.cardType === 'power').map((card) => card.id));

  cards.forEach((card, index) => {
    const path = `cards[${index}:${card.id}]`;
    if (!card.id.trim()) issue(issues, path, 'Card ID cannot be empty.');
    if (ids.has(card.id)) issue(issues, path, `Duplicate card ID: ${card.id}.`);
    ids.add(card.id);
    if (!card.name.trim()) issue(issues, path, 'Card name cannot be empty.');
    if (!Number.isInteger(card.energyCost) || card.energyCost < 0 || card.energyCost > 10) issue(issues, path, 'Energy cost must be an integer from 0 to 10.');
    validateEffects(card.effects, `${path}.effects`, issues, powerIds);
    const hasAttackDamage = card.effects.some((effect) =>
      (effect.kind === 'damage' || effect.kind === 'roll_damage' || effect.kind === 'coin_flip' ||
        effect.kind === 'slayer_damage' || effect.kind === 'combo_damage' || effect.kind === 'status_damage' ||
        effect.kind === 'shield_bash') && effect.damageType === 'attack'
    );
    if (card.cardType === 'attack' && !hasAttackDamage) {
      issue(issues, path, 'Attack cards must contain at least one Attack damage effect.');
    }
    const triggers = card.powerTriggers ?? [];
    if (card.cardType === 'power') {
      if (triggers.length > 4) issue(issues, path, 'A Power may define at most 4 triggers.');
      if (card.effects.length === 0 && triggers.length === 0) issue(issues, path, 'A Power needs an entry effect or at least one trigger.');
    } else if (triggers.length > 0) {
      issue(issues, path, 'Only Power cards may define passive triggers.');
    }
    triggers.forEach((trigger, triggerIndex) => {
      const triggerPath = `${path}.powerTriggers[${triggerIndex}]`;
      if (!trigger.event) issue(issues, triggerPath, 'Trigger event is required.');
      if (!trigger.effects.length || trigger.effects.length > 8) issue(issues, triggerPath, 'A trigger must contain 1 to 8 effects.');
      if (trigger.limit.type === 'max_per_turn' && (!Number.isInteger(trigger.limit.max) || trigger.limit.max < 1 || trigger.limit.max > 20)) {
        issue(issues, triggerPath, 'max_per_turn must be an integer from 1 to 20.');
      }
      validateEffects(trigger.effects, `${triggerPath}.effects`, issues, powerIds);
    });
  });

  return { valid: issues.length === 0, issues };
}

function validateEnemyIntent(intent: EnemyIntentV1, path: string, issues: ValidationIssue[]): void {
  if (!intent.id.trim()) issue(issues, path, 'Intent ID cannot be empty.');
  if (!intent.label.trim()) issue(issues, path, 'Intent label cannot be empty.');
  if (!Array.isArray(intent.effects) || intent.effects.length === 0) issue(issues, path, 'Intent must contain at least one typed effect.');
  if (!['attack', 'other'].includes(intent.kind)) issue(issues, path, 'Intent kind must be attack or other.');
  validateEffects(intent.effects, `${path}.effects`, issues, new Set(), true);
  if (intent.kind === 'attack' && !intent.effects.some((effect) =>
    effect.kind === 'damage' && effect.damageType === 'attack' && effect.target === 'single_enemy')) {
    issue(issues, path, 'An Attack intent must contain single-enemy Attack damage.');
  }
}

export function validateEnemyDefinitions(enemies: readonly EnemyDefinitionV1[]): ValidationResult {
  const issues: ValidationIssue[] = [];
  const ids = new Set<string>();
  enemies.forEach((enemy, index) => {
    const path = `enemies[${index}:${enemy.id}]`;
    if (!enemy.id.trim()) issue(issues, path, 'Enemy ID cannot be empty.');
    if (ids.has(enemy.id)) issue(issues, path, `Duplicate enemy ID: ${enemy.id}.`);
    ids.add(enemy.id);
    if (!enemy.name.trim()) issue(issues, path, 'Enemy name cannot be empty.');
    if (!Number.isInteger(enemy.maxHp) || enemy.maxHp < 1) issue(issues, path, 'Enemy maxHp must be a positive integer.');
    if (!Array.isArray(enemy.intents) || enemy.intents.length === 0) {
      issue(issues, path, 'Enemy must have at least one intent.');
      return;
    }
    enemy.intents.forEach((intent, intentIndex) => validateEnemyIntent(intent, `${path}.intents[${intentIndex}:${intent.id}]`, issues));
  });
  return { valid: issues.length === 0, issues };
}

export function validateBattleDeck(
  deck: readonly string[],
  cards: readonly CardDefinitionV1[],
): ValidationResult {
  const issues: ValidationIssue[] = [];
  if (deck.length < MIN_BATTLE_DECK_SIZE || deck.length > MAX_BATTLE_DECK_SIZE) {
    issue(issues, 'deck', `Deck must contain ${MIN_BATTLE_DECK_SIZE} to ${MAX_BATTLE_DECK_SIZE} cards.`);
  }
  const byId = new Map(cards.map((card) => [card.id, card]));
  const copies = new Map<string, number>();
  for (const id of deck) {
    const card = byId.get(id);
    if (!card) {
      issue(issues, 'deck', `Unknown card ID: ${id}.`);
      continue;
    }
    const count = (copies.get(id) ?? 0) + 1;
    copies.set(id, count);
    if (count > RARITY_COPY_LIMITS[card.rarity]) {
      issue(issues, 'deck', `${card.name} exceeds its ${card.rarity} copy limit of ${RARITY_COPY_LIMITS[card.rarity]}.`);
    }
  }
  return { valid: issues.length === 0, issues };
}
