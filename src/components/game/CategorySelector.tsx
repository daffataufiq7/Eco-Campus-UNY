import React from 'react';
import { WASTE_CATEGORIES, WasteCategoryId } from '../../config/siteConfig';

interface CategorySelectorProps {
  availableCategories: WasteCategoryId[];
  selectedCategory: WasteCategoryId;
  onSelectCategory: (cat: WasteCategoryId) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  availableCategories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div
      role="radiogroup"
      aria-label="Pilih Kategori Tempat Sampah"
      className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3"
    >
      {(['organic', 'recyclable', 'special', 'residual'] as WasteCategoryId[]).map(
        (catId) => {
          const cat = WASTE_CATEGORIES[catId];
          const isEnabled = availableCategories.includes(catId);
          const isSelected = selectedCategory === catId;

          return (
            <button
              key={cat.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!isEnabled}
              onClick={() => isEnabled && onSelectCategory(cat.id)}
              className={`relative px-3 py-2.5 sm:py-3 rounded-2xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-between gap-2 select-none touch-manipulation border-2 ${
                !isEnabled
                  ? 'opacity-35 cursor-not-allowed bg-slate-100 border-slate-200 text-slate-400'
                  : isSelected
                  ? 'text-white shadow-md scale-[1.02]'
                  : 'bg-white hover:opacity-95'
              }`}
              style={
                isEnabled
                  ? {
                      backgroundColor: isSelected ? cat.color : cat.bgLight,
                      borderColor: cat.color,
                      color: isSelected ? '#FFFFFF' : cat.textDark,
                    }
                  : undefined
              }
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-6 h-6 rounded-lg text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-black/25 text-white' : 'bg-white/80'
                  }`}
                >
                  {cat.keyboardKey}
                </span>
                <span className="truncate">{cat.shortName}</span>
              </div>
              {isSelected && (
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
              )}
            </button>
          );
        }
      )}
    </div>
  );
};
