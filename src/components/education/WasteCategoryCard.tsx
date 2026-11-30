import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { WasteCategoryMeta } from '../../config/siteConfig';

interface WasteCategoryCardProps {
  category: WasteCategoryMeta;
}

export const WasteCategoryCard: React.FC<WasteCategoryCardProps> = ({ category }) => {
  return (
    <article
      id={`kategori-${category.id}`}
      className="bg-white rounded-3xl overflow-hidden border border-emerald-900/10 shadow-eco-card flex flex-col h-full scroll-mt-24"
    >
      <div
        className="px-6 py-5 min-h-[96px] text-white flex items-center justify-between gap-3"
        style={{ backgroundColor: category.color }}
      >
        <div>
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-black/20 px-2.5 py-0.5 rounded-full whitespace-nowrap">
            Kategori {category.badgeText}
          </span>
          <h3 className="text-xl font-extrabold mt-1 leading-snug">{category.name}</h3>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-white/95 p-2 shrink-0 shadow-sm">
          <img
            src={category.iconPath}
            alt={`Ikon ${category.name}`}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <p className="text-sm sm:text-base text-eco-text/90 leading-relaxed font-medium lg:min-h-[48px]">
            {category.description}
          </p>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-eco-muted mb-2.5">
              Contoh Sampah:
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {category.examples.map((ex) => (
                <li
                  key={ex}
                  className="flex items-start gap-2 text-xs sm:text-sm text-eco-text font-medium"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: category.color }}
                  />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div
            className="p-4 rounded-2xl border text-xs sm:text-sm"
            style={{
              backgroundColor: category.bgLight,
              borderColor: category.borderLight,
              color: category.textDark,
            }}
          >
            <span className="font-extrabold block mb-1">Cara Penanganan:</span>
            <p className="leading-relaxed">{category.handling}</p>
          </div>

          {category.posterNote && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>{category.posterNote}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
