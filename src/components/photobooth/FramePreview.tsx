import React from 'react';
import { CheckCircle2, Camera } from 'lucide-react';
import { PhotoFrameConfig } from '../../data/photoFrames';
import { CapturedPhotoItem } from '../../utils/photoComposition';
import { PhotoFilterId, getPhotoFilterById } from '../../utils/photoFilters';

interface FramePreviewProps {
  frame: PhotoFrameConfig;
  photos: (CapturedPhotoItem | null)[];
  selectedFilter: PhotoFilterId;
  mirrorOutput: boolean;
  activeSlotIndex?: number;
  maxWidthClass?: string;
}

export const FramePreview: React.FC<FramePreviewProps> = ({
  frame,
  photos,
  selectedFilter,
  mirrorOutput,
  activeSlotIndex,
  maxWidthClass = 'max-w-[230px] sm:max-w-[250px]',
}) => {
  const filterDef = getPhotoFilterById(selectedFilter);

  return (
    <div className={`w-full ${maxWidthClass} mx-auto`}>
      <div
        className="relative w-full rounded-2xl overflow-hidden shadow-lg border border-emerald-900/15 bg-[#F8FAF7] select-none"
        style={{
          aspectRatio: `${frame.width} / ${frame.height}`,
        }}
      >
        {/* 3 Photo Slots Positioned by Exact Measured Percentages */}
        {frame.slots.map((slot, idx) => {
          const photo = photos[idx];
          const isCurrent = activeSlotIndex === idx;
          const adj = photo?.adjustment || { offsetX: 0, offsetY: 0, zoom: 1 };

          return (
            <div
              key={idx}
              className={`absolute overflow-hidden flex items-center justify-center transition-all ${
                photo
                  ? 'bg-slate-900'
                  : isCurrent
                  ? 'bg-emerald-50 ring-2 ring-eco-lime'
                  : 'bg-white'
              }`}
              style={{
                left: `${(slot.x / frame.width) * 100}%`,
                top: `${(slot.y / frame.height) * 100}%`,
                width: `${(slot.width / frame.width) * 100}%`,
                height: `${(slot.height / frame.height) * 100}%`,
                borderRadius: `${(slot.borderRadius / frame.width) * 100}%`,
              }}
            >
              {photo ? (
                <img
                  src={photo.dataUrl}
                  alt={`Hasil Foto ${idx + 1}`}
                  className="w-full h-full object-cover"
                  style={{
                    filter: filterDef.cssFilter,
                    transform: `${mirrorOutput ? 'scaleX(-1)' : ''} scale(${
                      adj.zoom
                    }) translate(${adj.offsetX * 15}%, ${adj.offsetY * 15}%)`,
                  }}
                />
              ) : (
                <div className="text-center p-2 text-eco-forest/65">
                  <Camera className="w-5 h-5 mx-auto mb-0.5 opacity-60" />
                  <span className="text-[10px] font-extrabold block">
                    Foto {idx + 1}
                  </span>
                </div>
              )}

              {photo && (
                <div className="absolute top-1.5 right-1.5 z-10 bg-eco-forest/85 text-eco-lime rounded-full p-0.5 shadow">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}

        {/* Transparent EcoCampus Frame Overlay on Top */}
        <img
          src={frame.image}
          alt={frame.name}
          className="relative z-10 w-full h-full object-contain pointer-events-none"
        />
      </div>
    </div>
  );
};
