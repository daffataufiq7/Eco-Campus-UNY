import React from 'react';
import { Camera, FlipHorizontal } from 'lucide-react';
import { PhotoFilterId, getPhotoFilterById } from '../../utils/photoFilters';
import { CountdownOverlay } from './CountdownOverlay';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CameraPreviewProps {
  attachVideoElement: (el: HTMLVideoElement | null) => void;
  isStreamActive: boolean;
  mirrorEnabled: boolean;
  selectedFilter: PhotoFilterId;
  countdownValue: number | 'CHEESE' | null;
  activeSlotIndex: number;
  isPreparingNext: boolean;
  flashActive: boolean;
  completedCount: number;
}

export const CameraPreview: React.FC<CameraPreviewProps> = ({
  attachVideoElement,
  isStreamActive,
  mirrorEnabled,
  selectedFilter,
  countdownValue,
  activeSlotIndex,
  isPreparingNext,
  flashActive,
  completedCount,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const filterDef = getPhotoFilterById(selectedFilter);

  return (
    <div className="relative w-full aspect-[4/3] bg-slate-900 rounded-3xl overflow-hidden border-2 border-emerald-900/20 shadow-eco-card select-none">
      {/* Top Live Status Bar */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-extrabold">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isStreamActive ? 'bg-eco-lime animate-pulse' : 'bg-amber-400'
            }`}
          />
          <span>Foto {Math.min(3, activeSlotIndex + 1)} dari 3</span>
        </div>

        <div className="flex items-center gap-1.5">
          {mirrorEnabled && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-emerald-100 text-[11px] font-bold">
              <FlipHorizontal className="w-3 h-3" />
              Mirror
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-eco-forest/90 backdrop-blur-md text-white text-[11px] font-extrabold">
            Filter: {filterDef.name}
          </span>
        </div>
      </div>

      {/* Live Video Element */}
      <video
        ref={attachVideoElement}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover transition-transform duration-200"
        style={{
          transform: mirrorEnabled ? 'scaleX(-1)' : 'none',
          filter: filterDef.cssFilter,
        }}
      />

      {/* Subtle Filter Tint Overlay for Live Preview Consistency */}
      {filterDef.tintOverlay && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: filterDef.tintOverlay.color,
            opacity: filterDef.tintOverlay.opacity,
            mixBlendMode: filterDef.tintOverlay
              .blendMode as React.CSSProperties['mixBlendMode'],
          }}
        />
      )}

      {/* Framing Rule-of-Thirds Subtle Guide */}
      <div
        className="absolute inset-5 rounded-2xl border border-white/20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Countdown Overlay */}
      <CountdownOverlay
        countdownValue={countdownValue}
        activeSlotIndex={activeSlotIndex}
        isPreparingNext={isPreparingNext}
      />

      {/* Camera Flash Effect */}
      {flashActive && !prefersReducedMotion && (
        <div
          className="absolute inset-0 z-30 bg-white/85 pointer-events-none transition-opacity duration-200"
          aria-hidden="true"
        />
      )}

      {/* Bottom 3-Slot Progress Pill */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md flex items-center gap-2.5 pointer-events-none">
        {[0, 1, 2].map((idx) => {
          const isDone = idx < completedCount;
          const isCurrent = idx === activeSlotIndex;
          return (
            <div key={idx} className="flex items-center gap-1.5">
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  isDone
                    ? 'bg-eco-lime scale-110'
                    : isCurrent
                    ? 'bg-white ring-2 ring-eco-lime'
                    : 'bg-white/35'
                }`}
              />
              <span className="text-[11px] font-extrabold text-white">
                #{idx + 1}
              </span>
            </div>
          );
        })}
      </div>

      {/* Fallback when stream not active */}
      {!isStreamActive && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-white p-6 text-center">
          <Camera className="w-10 h-10 text-eco-lime mb-2 animate-pulse" />
          <p className="text-sm font-bold">Menyiapkan pratinjau kamera...</p>
        </div>
      )}
    </div>
  );
};
