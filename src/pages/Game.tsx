import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Gamepad2,
  Camera,
  Sparkles,
  ArrowRight,
  Trophy,
  CheckCircle2,
} from 'lucide-react';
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
  const catchWasteSectionRef = useRef<HTMLDivElement | null>(null);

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

  const totalBestScore =
    (progress.highScores[1] || 0) +
    (progress.highScores[2] || 0) +
    (progress.highScores[3] || 0);

  return (
    <PageLayout pageTitle="EcoCampus Interactive Zone — Game & Photo Booth">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* ECOCAMPUS INTERACTIVE ZONE HUB HEADER & TWO ACTIVITY CARDS (Shown when in Lobby) */}
        {screenState === 'lobby' && (
          <section aria-label="EcoCampus Interactive Zone" className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-eco-forest border border-eco-leaf/30 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-eco-secondary" />
                Zona Aktivitas Interaktif Pameran UNY
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-eco-forest tracking-tight">
                EcoCampus Interactive Zone
              </h1>
              <p className="text-base sm:text-lg text-eco-muted leading-relaxed">
                Belajar, bermain, dan abadikan momen hijau bersama EcoCampus.
              </p>
            </div>

            {/* TWO ACTIVITY CARDS: Catch the Waste & EcoCampus Photo Booth */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* CARD 1: Catch the Waste */}
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border-2 border-emerald-900/15 shadow-eco-card hover:shadow-eco-hover transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-13 h-13 p-3 rounded-2xl bg-eco-forest text-eco-lime flex items-center justify-center shadow-sm">
                      <Gamepad2 className="w-7 h-7" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30">
                      <Trophy className="w-3.5 h-3.5 text-amber-500" />
                      Total Rekor: {totalBestScore}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                      Aktivitas 01 • 2D Educational Arcade
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
                      Catch the Waste
                    </h2>
                    <p className="text-sm sm:text-base text-eco-muted mt-2 leading-relaxed">
                      Tangkap sampah yang berjatuhan, pilih kategori yang tepat, dan raih skor terbaikmu.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-eco-forest">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-eco-warm border border-emerald-900/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
                      3 Level Kampus
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-eco-warm border border-emerald-900/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
                      Mode Demo 30 Detik
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-eco-warm border border-emerald-900/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
                      5 Lencana
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => startRound(selectedLevelId, gameMode)}
                    className="flex-1 py-3.5 px-5 rounded-2xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <span>Mainkan Game</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      catchWasteSectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                      })
                    }
                    className="py-3.5 px-4 rounded-2xl bg-eco-soft hover:bg-eco-leaf/25 text-eco-forest font-extrabold text-xs sm:text-sm transition-colors"
                  >
                    Pilih Level &amp; Mode
                  </button>
                </div>
              </div>

              {/* CARD 2: EcoCampus Photo Booth */}
              <div className="bg-gradient-to-br from-eco-soft via-white to-eco-soft rounded-3xl p-6 sm:p-8 border-2 border-eco-leaf/40 shadow-eco-card hover:shadow-eco-hover transition-all flex flex-col justify-between space-y-6 relative overflow-hidden">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-13 h-13 p-3 rounded-2xl bg-eco-secondary text-white flex items-center justify-center shadow-sm">
                      <Camera className="w-7 h-7 text-eco-lime" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-eco-forest text-eco-lime shadow-sm">
                      <Sparkles className="w-3.5 h-3.5" />
                      Fitur Baru Pameran!
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                      Aktivitas 02 • Souvenir Digital Pameran
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
                      EcoCampus Photo Booth
                    </h2>
                    <p className="text-sm sm:text-base text-eco-muted mt-2 leading-relaxed">
                      Abadikan momen bersama teman dengan photo strip eksklusif bertema EcoCampus.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-eco-forest">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-emerald-900/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
                      3 Pose Otomatis
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-emerald-900/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
                      5 Filter Warna
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-emerald-900/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
                      Unduh PNG HD
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/game/photobooth"
                    className="w-full py-3.5 px-5 rounded-2xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <Camera className="w-4 h-4 text-eco-lime" />
                    <span>Mulai Berfoto</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Catch the Waste Full Lobby (Levels, Modes, Achievements) */}
            <div ref={catchWasteSectionRef} className="pt-4 scroll-mt-24">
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
            </div>
          </section>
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
