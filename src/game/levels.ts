import { GAME_CONFIG, GAME_LEVELS, LevelConfig } from '../config/gameConfig';
import { GameMode } from './types';

export function getLevelById(levelId: number): LevelConfig {
  return GAME_LEVELS.find((l) => l.id === levelId) || GAME_LEVELS[0];
}

export function getEffectiveLevelDuration(level: LevelConfig, mode: GameMode): number {
  if (mode === 'demo') {
    return GAME_CONFIG.exhibitionDemoDurationSeconds;
  }
  return level.durationSeconds;
}

export function checkNextLevelUnlock(
  levelId: number,
  mode: GameMode,
  classificationAccuracy: number,
  remainingLives: number
): boolean {
  if (mode === 'practice') return false;
  if (levelId >= GAME_LEVELS.length) return false;
  return (
    classificationAccuracy >= GAME_CONFIG.unlockAccuracyThreshold &&
    remainingLives >= 1
  );
}
