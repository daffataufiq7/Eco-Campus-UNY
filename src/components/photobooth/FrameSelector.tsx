import React from 'react';
import { CheckCircle2, Layout } from 'lucide-react';
import { PHOTO_FRAMES, PhotoFrameConfig } from '../../data/photoFrames';

interface FrameSelectorProps {
  selectedFrameId: string;
  onSelectFrame: (frame: PhotoFrameConfig) => void;
  disabled?: boolean;
  compact?: boolean;
}

export const FrameSelector: React.FC<FrameSelectorProps> = ({
  selectedFrameId,
  onSelectFrame,
  disabled = false,
  compact = false,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-eco-forest uppercase tracking-wider">
          <Layout className="w-3.5 h-3.5 text-eco-secondary" />
          <span>Pilih Template Frame EcoCampus (3 Pilihan)</span>
        </span>
        {!compact && (
          <span className="text-[11px] font-semibold text-eco-muted hidden sm:inline">
            Dapat diganti kapan saja sebelum mengunduh
          </span>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label="Pilih Template Frame Photo Strip"
        className={`grid grid-cols-1 ${
          compact ? 'sm:grid-cols-3 gap-2' : 'sm:grid-cols-3 gap-3'
        }`}
      >
        {PHOTO_FRAMES.map((frame) => {
          const isSelected = frame.id === selectedFrameId;
          return (
            <button
              key={frame.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onSelectFrame(frame)}
              className={`text-left rounded-2xl p-3 border-2 transition-all flex items-center gap-3 ${
                isSelected
                  ? 'bg-eco-soft border-eco-forest shadow-sm ring-2 ring-eco-forest/15'
                  : 'bg-white border-emerald-900/10 hover:border-eco-leaf'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {/* Mini Frame Thumbnail */}
              <div className="w-10 h-24 rounded-lg overflow-hidden bg-eco-warm border border-emerald-900/15 shrink-0 flex items-center justify-center p-0.5">
                <img
                  src={frame.image}
                  alt={frame.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-eco-forest text-eco-lime truncate">
                    {frame.badge}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0" />
                  )}
                </div>
                <h4 className="font-extrabold text-eco-forest text-xs sm:text-sm mt-1 truncate">
                  {frame.name}
                </h4>
                <p className="text-[11px] text-eco-muted mt-0.5 leading-snug line-clamp-2">
                  {frame.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
