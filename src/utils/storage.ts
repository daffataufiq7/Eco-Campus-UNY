import { GAME_CONFIG } from '../config/gameConfig';

export interface StoredGameProgress {
  version: number;
  highScores: Record<number, number>; // levelId -> score
  unlockedLevels: number[];
  achievements: string[];
  totalSessionsPlayed: number;
  bestCombo: number;
  soundEnabled: boolean;
}

export const DEFAULT_GAME_PROGRESS: StoredGameProgress = {
  version: 1,
  highScores: { 1: 0, 2: 0, 3: 0 },
  unlockedLevels: [1],
  achievements: [],
  totalSessionsPlayed: 0,
  bestCombo: 0,
  soundEnabled: true,
};

export function loadGameProgress(): StoredGameProgress {
  try {
    const raw = window.localStorage.getItem(GAME_CONFIG.storageKey);
    if (!raw) return { ...DEFAULT_GAME_PROGRESS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return { ...DEFAULT_GAME_PROGRESS };
    }
    return {
      version: 1,
      highScores: {
        1: Number(parsed.highScores?.[1]) || 0,
        2: Number(parsed.highScores?.[2]) || 0,
        3: Number(parsed.highScores?.[3]) || 0,
      },
      unlockedLevels: Array.isArray(parsed.unlockedLevels)
        ? Array.from(new Set([1, ...parsed.unlockedLevels.map(Number)]))
        : [1],
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements.filter((a: unknown) => typeof a === 'string')
        : [],
      totalSessionsPlayed: Math.max(0, Number(parsed.totalSessionsPlayed) || 0),
      bestCombo: Math.max(0, Number(parsed.bestCombo) || 0),
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return { ...DEFAULT_GAME_PROGRESS };
  }
}

export function saveGameProgress(progress: StoredGameProgress): void {
  try {
    window.localStorage.setItem(GAME_CONFIG.storageKey, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function resetGameProgress(): StoredGameProgress {
  const fresh = { ...DEFAULT_GAME_PROGRESS };
  saveGameProgress(fresh);
  return fresh;
}
