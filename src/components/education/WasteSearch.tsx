import React, { useState, useMemo } from 'react';
import { Search, X, Sparkles, Filter } from 'lucide-react';
import { WASTE_ITEMS, SUGGESTED_SEARCH_TERMS } from '../../data/wasteItems';
import { WASTE_CATEGORY_LIST, WasteCategoryId } from '../../config/siteConfig';
import { WasteResultCard } from './WasteResultCard';
import { EmptyState } from '../common/EmptyState';

export const WasteSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<WasteCategoryId | 'all'>('all');

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return WASTE_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const inName = item.name.toLowerCase().includes(normalizedQuery);
      const inAliases = item.aliases.some((a) =>
        a.toLowerCase().includes(normalizedQuery)
      );
      const inDesc = item.description.toLowerCase().includes(normalizedQuery);

      return inName || inAliases || inDesc;
    });
  }, [query, selectedCategory]);

  const handleClear = () => {
    setQuery('');
  };

  return (
    <div id="ecofind" className="scroll-mt-24 space-y-6">
      {/* Search Bar & Filter Panel */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30">
              <Sparkles className="w-3.5 h-3.5 text-eco-secondary" />
              EcoFind — Pencarian Lokal {WASTE_ITEMS.length} Jenis Sampah
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-2">
              Cari Tahu Jenis Sampahmu
            </h3>
            <p className="text-sm text-eco-muted mt-1">
              Ketik nama barang atau pilih filter kategori untuk melihat panduan pemilahan dan penanganannya.
            </p>
          </div>
          <div className="text-xs font-bold text-eco-forest bg-eco-soft px-3.5 py-2 rounded-xl border border-eco-leaf/30 self-start md:self-center">
            Menampilkan {filteredItems.length} dari {WASTE_ITEMS.length} item
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <label htmlFor="ecofind-search-input" className="sr-only">
            Cari jenis sampah
          </label>
          <Search className="w-5 h-5 text-eco-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="ecofind-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Contoh: botol plastik, kulit pisang, baterai..."
            className="w-full pl-12 pr-12 py-3.5 sm:py-4 rounded-2xl border-2 border-emerald-900/15 bg-eco-warm/60 text-eco-text placeholder:text-slate-400 font-medium text-sm sm:text-base focus:outline-none focus:border-eco-forest focus:bg-white transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-xl text-slate-400 hover:text-eco-forest hover:bg-slate-100 transition-colors"
              aria-label="Bersihkan kata kunci pencarian"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Suggested Search Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-eco-muted mr-1">
            Pencarian populer:
          </span>
          {SUGGESTED_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                query.toLowerCase() === term.toLowerCase()
                  ? 'bg-eco-forest text-white shadow-sm'
                  : 'bg-eco-soft text-eco-forest hover:bg-eco-leaf/25 border border-eco-leaf/30'
              }`}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-eco-muted mr-1">
            <Filter className="w-3.5 h-3.5" />
            Filter Kategori:
          </span>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              selectedCategory === 'all'
                ? 'bg-eco-forest text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Semua Kategori ({WASTE_ITEMS.length})
          </button>
          {WASTE_CATEGORY_LIST.map((cat) => {
            const count = WASTE_ITEMS.filter((i) => i.category === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all border"
                style={{
                  backgroundColor: isSelected ? cat.color : cat.bgLight,
                  color: isSelected ? '#FFFFFF' : cat.textDark,
                  borderColor: isSelected ? cat.color : cat.borderLight,
                }}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Status Banner when Empty Query */}
      {!query.trim() && selectedCategory === 'all' && (
        <div className="px-4 py-2.5 rounded-2xl bg-eco-soft/80 border border-eco-leaf/30 text-xs sm:text-sm text-eco-forest flex items-center justify-between">
          <span>
            Menampilkan katalog lengkap <strong>{WASTE_ITEMS.length} jenis sampah</strong> di lingkungan kampus. Ketik di kotak pencarian untuk menyaring secara instan.
          </span>
        </div>
      )}

      {/* Results Grid or No-Results State */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <WasteResultCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`Tidak ditemukan hasil untuk "${query}"`}
          description="Coba gunakan kata kunci yang lebih umum (misalnya: plastik, kertas, sisa makanan, baterai, tisu) atau tampilkan semua kategori."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl text-xs font-extrabold bg-eco-forest text-white hover:bg-eco-secondary transition-colors"
            >
              Reset Pencarian &amp; Filter
            </button>
          }
        />
      )}
    </div>
  );
};
