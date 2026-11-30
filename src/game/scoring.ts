import { GAME_CONFIG } from '../config/gameConfig';

export function getComboMultiplier(comboCount: number): number {
  if (comboCount >= GAME_CONFIG.comboThresholds.tier2.count) {
    return GAME_CONFIG.comboThresholds.tier2.multiplier;
  }
  if (comboCount >= GAME_CONFIG.comboThresholds.tier1.count) {
    return GAME_CONFIG.comboThresholds.tier1.multiplier;
  }
  return 1.0;
}

export function calculateCatchPoints(comboCount: number): number {
  const multiplier = getComboMultiplier(comboCount);
  return Math.max(0, Math.round(GAME_CONFIG.basePoints * multiplier));
}

export function calculateClassificationAccuracy(
  correctCatches: number,
  incorrectCatches: number
): number {
  const totalCaught = correctCatches + incorrectCatches;
  if (totalCaught <= 0) return 0;
  return Math.round((correctCatches / totalCaught) * 100);
}

export function calculateOverallSuccessRate(
  correctCatches: number,
  incorrectCatches: number,
  missedObjects: number
): number {
  const totalResolved = correctCatches + incorrectCatches + missedObjects;
  if (totalResolved <= 0) return 0;
  return Math.round((correctCatches / totalResolved) * 100);
}
