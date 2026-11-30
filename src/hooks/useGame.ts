import { useState, useRef, useCallback, useEffect } from 'react';
import { GAME_CONFIG } from '../config/gameConfig';
import { WASTE_CATEGORIES, WasteCategoryId } from '../config/siteConfig';
import {
  ActiveFallingObject,
  CatchParticle,
  FloatingFeedback,
  GameMode,
  GameRoundResult,
  GameScreenState,
  MistakeRecord,
} from '../game/types';
import { getLevelById, getEffectiveLevelDuration, checkNextLevelUnlock } from '../game/levels';
import {
  calculateCatchPoints,
  calculateClassificationAccuracy,
  calculateOverallSuccessRate,
  getComboMultiplier,
} from '../game/scoring';
import { checkBinCollision, checkGroundCollision } from '../game/collision';
import { getNextSpawnIntervalMs, spawnFallingObject } from '../game/spawning';
import { evaluateEarnedAchievements } from '../game/achievements';
import { gameAudio } from '../game/audio';
import { preloadGameImages } from '../game/engine';
import { useGameProgress } from './useLocalStorage';

export interface LiveHUDState {
  score: number;
  remainingSeconds: number;
  lives: number;
  combo: number;
  comboMultiplier: number;
  selectedCategory: WasteCategoryId;
  correctCatches: number;
  incorrectCatches: number;
  missedObjects: number;
  educationalBanner: {
    text: string;
    type: 'info' | 'warning' | 'success';
  } | null;
}

export function useGame() {
  const { progress, updateProgress, resetProgress } = useGameProgress();

  const [screenState, setScreenState] = useState<GameScreenState>('lobby');
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);
  const [gameMode, setGameMode] = useState<GameMode>('normal');
  const [resumeCountdown, setResumeCountdown] = useState<number>(0);
  const [roundResult, setRoundResult] = useState<GameRoundResult | null>(null);

  const currentLevel = getLevelById(selectedLevelId);

  const [hud, setHud] = useState<LiveHUDState>({
    score: 0,
    remainingSeconds: currentLevel.durationSeconds,
    lives: currentLevel.startingLives,
    combo: 0,
    comboMultiplier: 1.0,
    selectedCategory: 'organic',
    correctCatches: 0,
    incorrectCatches: 0,
    missedObjects: 0,
    educationalBanner: null,
  });

  // Mutable simulation references for 60fps requestAnimationFrame loop
  const binXRef = useRef<number>(GAME_CONFIG.logicalWidth / 2);
  const selectedCategoryRef = useRef<WasteCategoryId>('organic');
  const fallingObjectsRef = useRef<ActiveFallingObject[]>([]);
  const feedbacksRef = useRef<FloatingFeedback[]>([]);
  const particlesRef = useRef<CatchParticle[]>([]);
  const mistakesMapRef = useRef<Map<string, MistakeRecord>>(new Map());

  const scoreRef = useRef<number>(0);
  const livesRef = useRef<number>(5);
  const comboRef = useRef<number>(0);
  const highestComboRef = useRef<number>(0);
  const correctCatchesRef = useRef<number>(0);
  const incorrectCatchesRef = useRef<number>(0);
  const missedObjectsRef = useRef<number>(0);

  const remainingTimeRef = useRef<number>(60);
  const totalDurationRef = useRef<number>(60);
  const nextSpawnTimerMsRef = useRef<number>(600);
  const uidCounterRef = useRef<number>(1);

  const moveButtonStateRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });

  useEffect(() => {
    preloadGameImages();
  }, []);

  useEffect(() => {
    gameAudio.setEnabled(progress.soundEnabled);
  }, [progress.soundEnabled]);

  const toggleSound = useCallback(() => {
    updateProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      gameAudio.setEnabled(nextSound);
      return { ...prev, soundEnabled: nextSound };
    });
  }, [updateProgress]);

  const selectCategory = useCallback(
    (category: WasteCategoryId) => {
      if (!currentLevel.categories.includes(category)) return;
      selectedCategoryRef.current = category;
      setHud((prev) => ({ ...prev, selectedCategory: category }));
    },
    [currentLevel.categories]
  );

  const finishRound = useCallback(
    (completedByTimer: boolean) => {
      const score = scoreRef.current;
      const correctCatches = correctCatchesRef.current;
      const incorrectCatches = incorrectCatchesRef.current;
      const missedObjects = missedObjectsRef.current;
      const highestCombo = highestComboRef.current;
      const remainingLives = livesRef.current;

      const classificationAccuracy = calculateClassificationAccuracy(
        correctCatches,
        incorrectCatches
      );
      const overallSuccessRate = calculateOverallSuccessRate(
        correctCatches,
        incorrectCatches,
        missedObjects
      );

      const completedSuccessfully =
        completedByTimer && (gameMode === 'practice' || remainingLives > 0);

      if (completedSuccessfully) {
        gameAudio.playLevelComplete();
      } else {
        gameAudio.playGameOver();
      }

      const unlockedNextLevel = checkNextLevelUnlock(
        selectedLevelId,
        gameMode,
        classificationAccuracy,
        remainingLives
      );

      const evaluatedAchievements = evaluateEarnedAchievements({
        completedRound: completedSuccessfully,
        correctCatches,
        incorrectCatches,
        missedObjects,
        classificationAccuracy,
        highestCombo,
      });

      const prevHighScore = progress.highScores[selectedLevelId] || 0;
      const isNewHighScore = score > prevHighScore;
      const finalHighScore = Math.max(score, prevHighScore);

      const newlyEarnedAchievements = evaluatedAchievements.filter(
        (a) => !progress.achievements.includes(a)
      );

      updateProgress((prev) => {
        const nextUnlocked = new Set(prev.unlockedLevels);
        if (unlockedNextLevel && selectedLevelId < 3) {
          nextUnlocked.add(selectedLevelId + 1);
        }
        const nextAchievements = Array.from(
          new Set([...prev.achievements, ...evaluatedAchievements])
        );
        return {
          ...prev,
          highScores: {
            ...prev.highScores,
            [selectedLevelId]: Math.max(prev.highScores[selectedLevelId] || 0, score),
          },
          unlockedLevels: Array.from(nextUnlocked),
          achievements: nextAchievements,
          totalSessionsPlayed: prev.totalSessionsPlayed + 1,
          bestCombo: Math.max(prev.bestCombo, highestCombo),
        };
      });

      setRoundResult({
        levelId: selectedLevelId,
        levelName: currentLevel.name,
        mode: gameMode,
        score,
        highScore: finalHighScore,
        isNewHighScore,
        correctCatches,
        incorrectCatches,
        missedObjects,
        classificationAccuracy,
        overallSuccessRate,
        highestCombo,
        remainingLives,
        completedSuccessfully,
        unlockedNextLevel,
        newlyEarnedAchievements,
        mistakes: Array.from(mistakesMapRef.current.values()),
      });

      setScreenState('result');
    },
    [currentLevel.name, gameMode, progress.achievements, progress.highScores, selectedLevelId, updateProgress]
  );

  const startRound = useCallback(
    (levelId: number, mode: GameMode) => {
      const level = getLevelById(levelId);
      const duration = getEffectiveLevelDuration(level, mode);

      setSelectedLevelId(levelId);
      setGameMode(mode);
      setRoundResult(null);

      binXRef.current = GAME_CONFIG.logicalWidth / 2;
      selectedCategoryRef.current = level.categories[0] || 'organic';
      fallingObjectsRef.current = [];
      feedbacksRef.current = [];
      particlesRef.current = [];
      mistakesMapRef.current.clear();

      scoreRef.current = 0;
      livesRef.current = level.startingLives;
      comboRef.current = 0;
      highestComboRef.current = 0;
      correctCatchesRef.current = 0;
      incorrectCatchesRef.current = 0;
      missedObjectsRef.current = 0;

      remainingTimeRef.current = duration;
      totalDurationRef.current = duration;
      nextSpawnTimerMsRef.current = 500;
      uidCounterRef.current = 1;

      setHud({
        score: 0,
        remainingSeconds: duration,
        lives: level.startingLives,
        combo: 0,
        comboMultiplier: 1.0,
        selectedCategory: level.categories[0] || 'organic',
        correctCatches: 0,
        incorrectCatches: 0,
        missedObjects: 0,
        educationalBanner: {
          text: `Pilih kategori sampah yang sesuai sebelum menangkap!`,
          type: 'info',
        },
      });

      setScreenState('playing');
    },
    []
  );

  const pauseGame = useCallback(() => {
    setScreenState((prev) => (prev === 'playing' ? 'paused' : prev));
  }, []);

  const resumeGameWithCountdown = useCallback(() => {
    setResumeCountdown(GAME_CONFIG.resumeCountdownSeconds);
    setScreenState('resuming');
  }, []);

  const togglePause = useCallback(() => {
    if (screenState === 'playing') {
      pauseGame();
    } else if (screenState === 'paused') {
      resumeGameWithCountdown();
    }
  }, [pauseGame, resumeGameWithCountdown, screenState]);

  // Countdown effect when resuming from pause
  useEffect(() => {
    if (screenState !== 'resuming') return;
    if (resumeCountdown <= 0) {
      setScreenState('playing');
      return;
    }
    const timer = window.setTimeout(() => {
      setResumeCountdown((c) => c - 1);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [resumeCountdown, screenState]);

  // Pause automatically when browser tab becomes hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && screenState === 'playing') {
        setScreenState('paused');
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [screenState]);

  // Step simulation by delta time (called by GameCanvas requestAnimationFrame)
  const updateSimulation = useCallback(
    (dtSeconds: number, keyboardState: { left: boolean; right: boolean }) => {
      if (screenState !== 'playing') return;

      const clampedDt = Math.min(dtSeconds, 0.1);
      const level = getLevelById(selectedLevelId);

      // 1. Update timer (except in unlimited practice mode if desired, though we still show timer and in practice mode when timer hits 0 they can finish or keep playing; let's count down and complete round without life pressure)
      remainingTimeRef.current = Math.max(0, remainingTimeRef.current - clampedDt);
      if (remainingTimeRef.current <= 0) {
        finishRound(true);
        return;
      }

      // 2. Horizontal player movement
      const moveLeft = keyboardState.left || moveButtonStateRef.current.left;
      const moveRight = keyboardState.right || moveButtonStateRef.current.right;
      if (moveLeft && !moveRight) {
        binXRef.current -= GAME_CONFIG.binSpeed * clampedDt;
      } else if (moveRight && !moveLeft) {
        binXRef.current += GAME_CONFIG.binSpeed * clampedDt;
      }
      const halfBin = GAME_CONFIG.binWidth / 2 + 12;
      binXRef.current = Math.max(
        halfBin,
        Math.min(GAME_CONFIG.logicalWidth - halfBin, binXRef.current)
      );

      // 3. Spawning objects
      const elapsedRatio =
        1 - remainingTimeRef.current / Math.max(1, totalDurationRef.current);
      nextSpawnTimerMsRef.current -= clampedDt * 1000;
      if (nextSpawnTimerMsRef.current <= 0) {
        const spawned = spawnFallingObject(
          level,
          fallingObjectsRef.current,
          elapsedRatio,
          uidCounterRef.current++
        );
        if (spawned) {
          fallingObjectsRef.current.push(spawned);
        }
        nextSpawnTimerMsRef.current = getNextSpawnIntervalMs(level, elapsedRatio);
      }

      // 4. Update falling objects & detect collisions
      let hudDirty = false;
      let latestBanner: LiveHUDState['educationalBanner'] | undefined = undefined;

      const remainingObjects: ActiveFallingObject[] = [];

      for (const obj of fallingObjectsRef.current) {
        if (obj.resolved) continue;

        obj.y += obj.speedY * clampedDt;
        obj.rotation += obj.rotationSpeed * clampedDt;

        // Check catch collision with player bin
        if (checkBinCollision(obj, binXRef.current)) {
          obj.resolved = true;
          hudDirty = true;

          const activeCat = selectedCategoryRef.current;
          const isCorrect = obj.item.category === activeCat;

          if (isCorrect) {
            comboRef.current += 1;
            if (comboRef.current > highestComboRef.current) {
              highestComboRef.current = comboRef.current;
            }
            correctCatchesRef.current += 1;
            const pointsEarned = calculateCatchPoints(comboRef.current);
            scoreRef.current += pointsEarned;

            const isMilestone =
              comboRef.current === GAME_CONFIG.comboThresholds.tier1.count ||
              comboRef.current === GAME_CONFIG.comboThresholds.tier2.count;

            if (isMilestone) {
              gameAudio.playComboMilestone();
            } else {
              gameAudio.playCorrectCatch(comboRef.current >= 3);
            }

            const catColor = WASTE_CATEGORIES[obj.item.category].color;

            feedbacksRef.current.push({
              id: `fb-${obj.uid}`,
              text: `+${pointsEarned} Tepat Sekali!`,
              subtext:
                comboRef.current >= 3
                  ? `Combo x${getComboMultiplier(comboRef.current)}!`
                  : obj.item.name,
              x: obj.x,
              y: GAME_CONFIG.binY - 12,
              color: '#14532D',
              alpha: 1,
              vy: -55,
            });

            // Spawn celebratory particles
            for (let i = 0; i < 8; i++) {
              const angle = (Math.PI * 2 * i) / 8;
              particlesRef.current.push({
                x: obj.x,
                y: GAME_CONFIG.binY,
                vx: Math.cos(angle) * (70 + Math.random() * 50),
                vy: Math.sin(angle) * (70 + Math.random() * 50) - 30,
                radius: 4 + Math.random() * 3,
                color: catColor,
                alpha: 1,
              });
            }

            latestBanner = {
              text: `Benar! ${obj.item.name} termasuk ${WASTE_CATEGORIES[obj.item.category].name}.`,
              type: 'success',
            };
          } else {
            // Wrong category catch
            comboRef.current = 0;
            incorrectCatchesRef.current += 1;
            if (gameMode !== 'practice') {
              livesRef.current = Math.max(0, livesRef.current - 1);
            }
            gameAudio.playWrongOrMissed();

            const correctCatName = WASTE_CATEGORIES[obj.item.category].shortName;
            feedbacksRef.current.push({
              id: `fb-${obj.uid}`,
              text: 'Kategori Kurang Tepat!',
              subtext: `Seharusnya: ${correctCatName}`,
              x: obj.x,
              y: GAME_CONFIG.binY - 12,
              color: '#C44747',
              alpha: 1,
              vy: -45,
            });

            // Record mistake for result screen
            const existingMistake = mistakesMapRef.current.get(obj.item.id);
            if (existingMistake) {
              existingMistake.count += 1;
            } else {
              mistakesMapRef.current.set(obj.item.id, {
                item: obj.item,
                selectedCategory: activeCat,
                reason: 'wrong_category',
                count: 1,
              });
            }

            latestBanner = {
              text: `Kurang tepat: "${obj.item.name}" seharusnya masuk ke kategori ${WASTE_CATEGORIES[obj.item.category].name}.`,
              type: 'warning',
            };
          }
          continue;
        }

        // Check ground collision (missed object)
        if (checkGroundCollision(obj)) {
          obj.resolved = true;
          hudDirty = true;
          comboRef.current = 0;
          missedObjectsRef.current += 1;
          if (gameMode !== 'practice') {
            livesRef.current = Math.max(0, livesRef.current - 1);
          }
          gameAudio.playWrongOrMissed();

          feedbacksRef.current.push({
            id: `fb-${obj.uid}`,
            text: 'Sampah Terlewat!',
            subtext: `${obj.item.name} (${WASTE_CATEGORIES[obj.item.category].shortName})`,
            x: obj.x,
            y: GAME_CONFIG.groundY - 20,
            color: '#B45309',
            alpha: 1,
            vy: -40,
          });

          const existingMistake = mistakesMapRef.current.get(obj.item.id);
          if (!existingMistake) {
            mistakesMapRef.current.set(obj.item.id, {
              item: obj.item,
              selectedCategory: 'missed',
              reason: 'missed',
              count: 1,
            });
          }

          latestBanner = {
            text: `Sampah terlewat: "${obj.item.name}" (${WASTE_CATEGORIES[obj.item.category].name}).`,
            type: 'warning',
          };
          continue;
        }

        remainingObjects.push(obj);
      }

      fallingObjectsRef.current = remainingObjects;

      // 5. Update floating feedbacks & particles
      feedbacksRef.current = feedbacksRef.current
        .map((fb) => ({
          ...fb,
          y: fb.y + fb.vy * clampedDt,
          alpha: fb.alpha - clampedDt * 0.85,
        }))
        .filter((fb) => fb.alpha > 0.05);

      particlesRef.current = particlesRef.current
        .map((p) => ({
          ...p,
          x: p.x + p.vx * clampedDt,
          y: p.y + p.vy * clampedDt,
          vy: p.vy + 180 * clampedDt,
          alpha: p.alpha - clampedDt * 1.6,
        }))
        .filter((p) => p.alpha > 0.05);

      // 6. Check game over by lives
      if (gameMode !== 'practice' && livesRef.current <= 0) {
        finishRound(false);
        return;
      }

      // 7. Throttled HUD update (whenever score/lives/seconds change)
      const displaySec = Math.ceil(remainingTimeRef.current);
      setHud((prev) => {
        if (
          !hudDirty &&
          prev.remainingSeconds === displaySec &&
          latestBanner === undefined
        ) {
          return prev;
        }
        return {
          score: scoreRef.current,
          remainingSeconds: displaySec,
          lives: livesRef.current,
          combo: comboRef.current,
          comboMultiplier: getComboMultiplier(comboRef.current),
          selectedCategory: selectedCategoryRef.current,
          correctCatches: correctCatchesRef.current,
          incorrectCatches: incorrectCatchesRef.current,
          missedObjects: missedObjectsRef.current,
          educationalBanner:
            latestBanner !== undefined ? latestBanner : prev.educationalBanner,
        };
      });
    },
    [finishRound, gameMode, screenState, selectedLevelId]
  );

  const setBinXFromPointer = useCallback((logicalX: number) => {
    const halfBin = GAME_CONFIG.binWidth / 2 + 12;
    binXRef.current = Math.max(
      halfBin,
      Math.min(GAME_CONFIG.logicalWidth - halfBin, logicalX)
    );
  }, []);

  const setMoveButtonState = useCallback((dir: 'left' | 'right', active: boolean) => {
    moveButtonStateRef.current[dir] = active;
  }, []);

  const returnToLobby = useCallback(() => {
    fallingObjectsRef.current = [];
    setScreenState('lobby');
  }, []);

  return {
    progress,
    resetProgress,
    screenState,
    selectedLevelId,
    setSelectedLevelId,
    currentLevel,
    gameMode,
    setGameMode,
    hud,
    resumeCountdown,
    roundResult,
    binXRef,
    selectedCategoryRef,
    fallingObjectsRef,
    feedbacksRef,
    particlesRef,
    startRound,
    pauseGame,
    resumeGameWithCountdown,
    togglePause,
    selectCategory,
    toggleSound,
    updateSimulation,
    setBinXFromPointer,
    setMoveButtonState,
    returnToLobby,
  };
}
