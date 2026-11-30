import React, { useEffect, useRef } from 'react';
import { GAME_CONFIG, LevelConfig } from '../../config/gameConfig';
import { WASTE_CATEGORIES, WasteCategoryId } from '../../config/siteConfig';
import {
  ActiveFallingObject,
  CatchParticle,
  FloatingFeedback,
  GameScreenState,
} from '../../game/types';
import { getCachedImage } from '../../game/engine';

interface GameCanvasProps {
  level: LevelConfig;
  screenState: GameScreenState;
  resumeCountdown: number;
  binXRef: React.MutableRefObject<number>;
  selectedCategoryRef: React.MutableRefObject<WasteCategoryId>;
  fallingObjectsRef: React.MutableRefObject<ActiveFallingObject[]>;
  feedbacksRef: React.MutableRefObject<FloatingFeedback[]>;
  particlesRef: React.MutableRefObject<CatchParticle[]>;
  keyboardStateRef: React.MutableRefObject<{ left: boolean; right: boolean }>;
  onUpdateSimulation: (
    dtSeconds: number,
    keyboardState: { left: boolean; right: boolean }
  ) => void;
  onPointerMoveBin: (logicalX: number) => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  level,
  screenState,
  resumeCountdown,
  binXRef,
  selectedCategoryRef,
  fallingObjectsRef,
  feedbacksRef,
  particlesRef,
  keyboardStateRef,
  onUpdateSimulation,
  onPointerMoveBin,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  // Convert clientX pointer position to logical 960x540 canvas coordinate
  const updateBinFromClientX = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (clientX - rect.left) / rect.width;
    const logicalX = ratio * GAME_CONFIG.logicalWidth;
    onPointerMoveBin(logicalX);
  };

  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp: number | null = null;

    const renderFrame = (timestamp: number) => {
      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
      }
      const dtSeconds = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      // Step game physics only when actively playing
      if (screenState === 'playing') {
        onUpdateSimulation(dtSeconds, keyboardStateRef.current);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawScene(ctx);
        }
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const drawScene = (ctx: CanvasRenderingContext2D) => {
      const W = GAME_CONFIG.logicalWidth;
      const H = GAME_CONFIG.logicalHeight;

      ctx.clearRect(0, 0, W, H);

      // 1. Draw Campus Level Background
      const bgImg = getCachedImage(level.backgroundSvg);
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, W, H);
      } else {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#E0F2FE');
        grad.addColorStop(0.75, '#DCFCE7');
        grad.addColorStop(1, '#35874A');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      // Ground line highlight
      ctx.fillStyle = 'rgba(20, 83, 45, 0.25)';
      ctx.fillRect(0, GAME_CONFIG.groundY, W, 4);

      // 2. Draw Falling Waste Objects
      for (const obj of fallingObjectsRef.current) {
        if (obj.resolved) continue;

        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation);

        const spriteImg = getCachedImage(obj.item.sprite);
        const size = GAME_CONFIG.itemSize;
        if (spriteImg) {
          ctx.drawImage(spriteImg, -size / 2, -size / 2, size, size);
        } else {
          const catMeta = WASTE_CATEGORIES[obj.item.category];
          ctx.fillStyle = catMeta.bgLight;
          ctx.strokeStyle = catMeta.color;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();

        // Draw readable item name label Pill above falling object
        ctx.save();
        ctx.font = '700 12px Inter, system-ui, sans-serif';
        const textWidth = ctx.measureText(obj.item.name).width;
        const pillW = textWidth + 16;
        const pillH = 22;
        const pillX = obj.x - pillW / 2;
        const pillY = obj.y - size / 2 - 26;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.strokeStyle = 'rgba(20, 83, 45, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, 11);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#173B2B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(obj.item.name, obj.x, pillY + pillH / 2);
        ctx.restore();
      }

      // 3. Draw Player Waste Bin
      const activeCat = WASTE_CATEGORIES[selectedCategoryRef.current];
      const binX = binXRef.current;
      const binY = GAME_CONFIG.binY;
      const binW = GAME_CONFIG.binWidth;
      const binH = GAME_CONFIG.binHeight;

      // Subtle shadow under bin
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      ctx.beginPath();
      ctx.ellipse(binX, binY + binH - 4, binW * 0.42, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const binImg = getCachedImage(activeCat.binPath);
      if (binImg) {
        ctx.drawImage(binImg, binX - binW / 2, binY, binW, binH);
      } else {
        ctx.save();
        ctx.fillStyle = activeCat.color;
        ctx.beginPath();
        ctx.roundRect(binX - binW / 2, binY, binW, binH, 12);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(activeCat.badgeText.toUpperCase(), binX, binY + binH / 2);
        ctx.restore();
      }

      // 4. Draw Catch Particles
      for (const p of particlesRef.current) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Draw Floating Score & Educational Feedbacks
      for (const fb of feedbacksRef.current) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, fb.alpha);
        ctx.textAlign = 'center';

        ctx.font = '800 18px "Plus Jakarta Sans", Inter, sans-serif';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.strokeText(fb.text, fb.x, fb.y);
        ctx.fillStyle = fb.color;
        ctx.fillText(fb.text, fb.x, fb.y);

        if (fb.subtext) {
          ctx.font = '700 13px Inter, sans-serif';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 3;
          ctx.strokeText(fb.subtext, fb.x, fb.y + 18);
          ctx.fillStyle = '#173B2B';
          ctx.fillText(fb.subtext, fb.x, fb.y + 18);
        }
        ctx.restore();
      }
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [
    fallingObjectsRef,
    feedbacksRef,
    keyboardStateRef,
    level.backgroundSvg,
    onUpdateSimulation,
    particlesRef,
    screenState,
    selectedCategoryRef,
    binXRef,
  ]);

  return (
    <div className="relative w-full aspect-[16/9] bg-eco-soft rounded-3xl overflow-hidden border-2 border-emerald-900/15 shadow-eco-card select-none">
      <canvas
        ref={canvasRef}
        width={GAME_CONFIG.logicalWidth}
        height={GAME_CONFIG.logicalHeight}
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          updateBinFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (isDraggingRef.current) {
            updateBinFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          isDraggingRef.current = false;
        }}
        onPointerCancel={() => {
          isDraggingRef.current = false;
        }}
        onPointerLeave={() => {
          isDraggingRef.current = false;
        }}
        style={{ touchAction: 'none' }}
        className="w-full h-full block cursor-ew-resize"
        aria-label={`Area permainan Catch the Waste - ${level.name}. Gunakan tombol panah kiri/kanan atau geser untuk menggerakkan tempat sampah, dan tombol angka 1 sampai 4 untuk memilih kategori.`}
      />

      {/* Resume Countdown Overlay */}
      {screenState === 'resuming' && (
        <div
          className="absolute inset-0 z-20 bg-black/45 backdrop-blur-[2px] flex flex-col items-center justify-center text-white"
          aria-live="assertive"
        >
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
            Bersiap Melanjutkan...
          </span>
          <span className="text-6xl sm:text-7xl font-extrabold mt-2 animate-bounce">
            {resumeCountdown}
          </span>
        </div>
      )}
    </div>
  );
};
