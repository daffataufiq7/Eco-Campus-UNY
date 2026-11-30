import { WasteCategoryId } from '../config/siteConfig';
import { GameWasteItem } from '../data/gameItems';

export type GameMode = 'normal' | 'practice' | 'demo';

export type GameScreenState = 'lobby' | 'playing' | 'paused' | 'resuming' | 'result';

export interface ActiveFallingObject {
  uid: string;
  item: GameWasteItem;
  x: number; // Center X in logical canvas coordinates
  y: number; // Center Y in logical canvas coordinates
  radius: number;
  speedY: number; // Pixels per second
  rotation: number;
  rotationSpeed: number;
  resolved: boolean;
}

export interface FloatingFeedback {
  id: string;
  text: string;
  subtext?: string;
  x: number;
  y: number;
  color: string;
  alpha: number;
  vy: number;
}

export interface CatchParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

export interface MistakeRecord {
  item: GameWasteItem;
  selectedCategory: WasteCategoryId | 'missed';
  reason: 'wrong_category' | 'missed';
  count: number;
}

export interface GameRoundResult {
  levelId: number;
  levelName: string;
  mode: GameMode;
  score: number;
  highScore: number;
  isNewHighScore: boolean;
  correctCatches: number;
  incorrectCatches: number;
  missedObjects: number;
  classificationAccuracy: number; // correct / (correct + incorrect)
  overallSuccessRate: number; // correct / (correct + incorrect + missed)
  highestCombo: number;
  remainingLives: number;
  completedSuccessfully: boolean;
  unlockedNextLevel: boolean;
  newlyEarnedAchievements: string[];
  mistakes: MistakeRecord[];
}
