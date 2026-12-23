import type { TurnEnergy } from '../../types/combat.ts';

export const BASE_ENERGY = 3;
export const BONUS_ENERGY_CAP = 3;
export const MAX_SPENDABLE_ENERGY = BASE_ENERGY + BONUS_ENERGY_CAP;

export function createTurnEnergy(previousEnergy = 0): TurnEnergy {
  const energy = Math.min(MAX_SPENDABLE_ENERGY, BASE_ENERGY + Math.max(0, previousEnergy));
  return { energy, bonusGranted: energy - BASE_ENERGY };
}

export function grantEnergy(turn: TurnEnergy, requested: number): { turn: TurnEnergy; granted: number } {
  if (!Number.isInteger(requested) || requested <= 0) {
    throw new Error('Energy request must be a positive integer.');
  }
  if (
    !Number.isInteger(turn.energy) || turn.energy < 0 ||
    !Number.isInteger(turn.bonusGranted) ||
    turn.bonusGranted < 0 || turn.bonusGranted > BONUS_ENERGY_CAP ||
    turn.energy > BASE_ENERGY + turn.bonusGranted
  ) {
    throw new Error('Invalid turn Energy state.');
  }

  const granted = Math.min(requested, BONUS_ENERGY_CAP - turn.bonusGranted, MAX_SPENDABLE_ENERGY - turn.energy);
  return {
    turn: { energy: turn.energy + granted, bonusGranted: turn.bonusGranted + granted },
    granted,
  };
}
