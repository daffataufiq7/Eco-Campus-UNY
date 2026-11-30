import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WasteCategoryId } from '../../config/siteConfig';
import { CategorySelector } from './CategorySelector';

interface GameControlsProps {
  availableCategories: WasteCategoryId[];
  selectedCategory: WasteCategoryId;
  onSelectCategory: (cat: WasteCategoryId) => void;
  onMoveButtonState: (dir: 'left' | 'right', active: boolean) => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  availableCategories,
  selectedCategory,
  onSelectCategory,
  onMoveButtonState,
}) => {
  return (
    <div
      className="bg-white rounded-3xl p-3.5 sm:p-4 border border-emerald-900/15 shadow-eco-card space-y-3 select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Category Selection Buttons */}
      <CategorySelector
        availableCategories={availableCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />

      {/* Touch / Mobile & Click Movement Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            onMoveButtonState('left', true);
          }}
          onPointerUp={() => onMoveButtonState('left', false)}
          onPointerLeave={() => onMoveButtonState('left', false)}
          onPointerCancel={() => onMoveButtonState('left', false)}
          className="py-3 sm:py-3.5 px-4 rounded-2xl bg-eco-soft hover:bg-eco-leaf/25 active:bg-eco-forest active:text-white text-eco-forest font-extrabold text-sm flex items-center justify-center gap-2 border border-eco-leaf/40 transition-colors touch-manipulation"
          aria-label="Geser tempat sampah ke kiri"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Geser Kiri (A / ◀)</span>
        </button>

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            onMoveButtonState('right', true);
          }}
          onPointerUp={() => onMoveButtonState('right', false)}
          onPointerLeave={() => onMoveButtonState('right', false)}
          onPointerCancel={() => onMoveButtonState('right', false)}
          className="py-3 sm:py-3.5 px-4 rounded-2xl bg-eco-soft hover:bg-eco-leaf/25 active:bg-eco-forest active:text-white text-eco-forest font-extrabold text-sm flex items-center justify-center gap-2 border border-eco-leaf/40 transition-colors touch-manipulation"
          aria-label="Geser tempat sampah ke kanan"
        >
          <span>Geser Kanan (D / ▶)</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
