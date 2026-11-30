import React from 'react';

interface CountdownOverlayProps {
  countdownValue: number | 'CHEESE' | null;
  activeSlotIndex: number;
  isPreparingNext: boolean;
}

export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({
  countdownValue,
  activeSlotIndex,
  isPreparingNext,
}) => {
  if (countdownValue === null && !isPreparingNext) return null;

  return (
    <div
      className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none bg-black/25 backdrop-blur-[1px]"
      aria-live="assertive"
    >
      <div className="px-4 py-1.5 rounded-full bg-eco-forest/90 text-eco-lime text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-md mb-3">
        Foto {activeSlotIndex + 1} dari 3
      </div>

      {isPreparingNext ? (
        <div className="px-6 py-4 rounded-3xl bg-white/95 text-eco-forest font-extrabold text-lg sm:text-2xl shadow-xl">
          Siap untuk Pose Berikutnya...
        </div>
      ) : countdownValue === 'CHEESE' ? (
        <div className="px-8 py-4 rounded-3xl bg-eco-lime text-eco-forest font-extrabold text-4xl sm:text-6xl tracking-tight shadow-2xl animate-bounce">
          Cheese! 📸
        </div>
      ) : (
        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-eco-forest/90 border-4 border-eco-lime text-white font-extrabold text-5xl sm:text-7xl flex items-center justify-center shadow-2xl">
          {countdownValue}
        </div>
      )}
    </div>
  );
};
