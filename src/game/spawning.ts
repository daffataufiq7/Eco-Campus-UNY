import { GAME_CONFIG, LevelConfig } from '../config/gameConfig';
import { GAME_ITEMS, GameWasteItem } from '../data/gameItems';
import { ActiveFallingObject } from './types';

export function getLevelEligibleItems(level: LevelConfig): GameWasteItem[] {
  return GAME_ITEMS.filter((item) => level.categories.includes(item.category));
}

export function getNextSpawnIntervalMs(
  level: LevelConfig,
  elapsedProgressRatio: number
): number {
  // Slightly decrease spawn interval as round progresses while keeping it fair
  const difficultyFactor = 1 - Math.min(0.2, elapsedProgressRatio * 0.2);
  const minMs = level.spawnIntervalMinMs * difficultyFactor;
  const maxMs = level.spawnIntervalMaxMs * difficultyFactor;
  return Math.round(minMs + Math.random() * (maxMs - minMs));
}

export function spawnFallingObject(
  level: LevelConfig,
  existingObjects: ActiveFallingObject[],
  elapsedProgressRatio: number,
  uidCounter: number
): ActiveFallingObject | null {
  if (existingObjects.length >= level.maxActiveObjects) {
    return null;
  }

  const pool = getLevelEligibleItems(level);
  if (pool.length === 0) return null;

  const item = pool[Math.floor(Math.random() * pool.length)];

  // Ensure fair horizontal position so no impossible clusters spawn far apart simultaneously
  const marginX = 95;
  const playableWidth = GAME_CONFIG.logicalWidth - marginX * 2;
  let candidateX = marginX + Math.random() * playableWidth;

  // Check highest (most recently spawned) object to constrain horizontal jump distance
  const topObjects = existingObjects.filter((o) => o.y < 180);
  if (topObjects.length > 0) {
    const latest = topObjects[topObjects.length - 1];
    const maxFairDistance = 340;
    const minDistance = 90;
    const delta = candidateX - latest.x;
    if (Math.abs(delta) > maxFairDistance) {
      candidateX =
        latest.x + Math.sign(delta) * (minDistance + Math.random() * (maxFairDistance - minDistance));
    } else if (Math.abs(delta) < minDistance) {
      // Nudge slightly so items don't overlap on the exact same X column
      candidateX = latest.x + (latest.x > GAME_CONFIG.logicalWidth / 2 ? -110 : 110);
    }
    candidateX = Math.max(marginX, Math.min(GAME_CONFIG.logicalWidth - marginX, candidateX));
  }

  const [minMult, maxMult] = level.speedMultiplierRange;
  const randomSpeedMult = minMult + Math.random() * (maxMult - minMult);
  const progressSpeedBoost = 1 + Math.min(0.18, elapsedProgressRatio * 0.18);

  const speedY =
    level.baseFallSpeed * item.speedMultiplier * randomSpeedMult * progressSpeedBoost;

  return {
    uid: `waste-${uidCounter}-${Date.now()}`,
    item,
    x: candidateX,
    y: -36,
    radius: GAME_CONFIG.itemSize / 2,
    speedY,
    rotation: (Math.random() - 0.5) * 0.25,
    rotationSpeed: (Math.random() - 0.5) * 0.8,
    resolved: false,
  };
}
