import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { useGame } from '../hooks/useGame';
import { useKeyboardControls } from '../hooks/useKeyboardControls';
import { GameLobby } from '../components/game/GameLobby';
import { GameHUD } from '../components/game/GameHUD';
import { GameCanvas } from '../components/game/GameCanvas';
import { GameControls } from '../components/game/GameControls';
import { PauseModal } from '../components/game/PauseModal';
import { GameResult } from '../components/game/GameResult';
import { GameTutorial } from '../components/game/GameTutorial';

export const Game: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const gameContainerRef = useRef<HTMLDivElement | null>(null);

  const {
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
    resumeGameWithCountdown,
    togglePause,
    selectCategory,
    toggleSound,
    updateSimulation,
    setBinXFromPointer,
    setMoveButtonState,
    returnToLobby,
  } = useGame();

  // Check if launched with ?mode=demo from Exhibition Quick Menu
  useEffect(() => {
    const modeParam = searchParams.get('mode');
    if (modeParam === 'demo') {
      setGameMode('demo');
      startRound(1, 'demo');
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setGameMode, setSearchParams, startRound]);

  const keyboardStateRef = useKeyboardControls({
    isActive: screenState === 'playing' || screenState === 'paused',
    availableCategories: currentLevel.categories,
    onSelectCategory: selectCategory,
    onTogglePause: togglePause,
  });

  const handleToggleFullscreen = () => {
    const el = gameContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <PageLayout pageTitle="Catch the Waste — Game Arcade Edukasi">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {screenState === 'lobby' && (
          <GameLobby
            progress={progress}
            selectedLevelId={selectedLevelId}
            gameMode={gameMode}
            onSelectLevel={setSelectedLevelId}
            onSelectMode={setGameMode}
            onStartGame={startRound}
            onOpenTutorial={() => setTutorialOpen(true)}
            onToggleSound={toggleSound}
            onResetProgress={resetProgress}
          />
        )}

        {(screenState === 'playing' ||
          screenState === 'paused' ||
          screenState === 'resuming') && (
          <div
            ref={gameContainerRef}
            className={`space-y-3 ${
              isFullscreen
                ? 'bg-eco-warm p-4 sm:p-6 flex flex-col justify-center overflow-y-auto'
                : ''
            }`}
          >
            <GameHUD
              levelName={currentLevel.name}
              mode={gameMode}
              hud={hud}
              maxLives={currentLevel.startingLives}
              soundEnabled={progress.soundEnabled}
              isFullscreen={isFullscreen}
              onTogglePause={togglePause}
              onToggleSound={toggleSound}
              onToggleFullscreen={handleToggleFullscreen}
            />

            <div className="relative">
              <GameCanvas
                level={currentLevel}
                screenState={screenState}
                resumeCountdown={resumeCountdown}
                binXRef={binXRef}
                selectedCategoryRef={selectedCategoryRef}
                fallingObjectsRef={fallingObjectsRef}
                feedbacksRef={feedbacksRef}
                particlesRef={particlesRef}
                keyboardStateRef={keyboardStateRef}
                onUpdateSimulation={updateSimulation}
                onPointerMoveBin={setBinXFromPointer}
              />

              <PauseModal
                isOpen={screenState === 'paused'}
                soundEnabled={progress.soundEnabled}
                onResume={resumeGameWithCountdown}
                onRestart={() => startRound(selectedLevelId, gameMode)}
                onQuitToLobby={returnToLobby}
                onToggleSound={toggleSound}
              />
            </div>

            <GameControls
              availableCategories={currentLevel.categories}
              selectedCategory={hud.selectedCategory}
              onSelectCategory={selectCategory}
              onMoveButtonState={setMoveButtonState}
            />
          </div>
        )}

        {screenState === 'result' && roundResult && (
          <GameResult
            result={roundResult}
            allEarnedAchievements={progress.achievements}
            onPlayAgain={() => startRound(selectedLevelId, gameMode)}
            onNextLevel={() => {
              const nextId = Math.min(3, selectedLevelId + 1);
              startRound(nextId, gameMode);
            }}
            onBackToLobby={returnToLobby}
          />
        )}
      </div>

      <GameTutorial
        isOpen={tutorialOpen}
        onClose={() => setTutorialOpen(false)}
      />
    </PageLayout>
  );
};
