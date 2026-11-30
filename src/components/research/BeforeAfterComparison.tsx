import React from 'react';
import { Clock, ShieldCheck, ExternalLink, BarChart2 } from 'lucide-react';
import { SURVEY_AFTER_DATA } from '../../data/surveyAfter';
import { siteConfig } from '../../config/siteConfig';
import { EmptyState } from '../common/EmptyState';

interface BeforeAfterComparisonProps {
  mode: 'after' | 'comparison';
  onSwitchToBefore: () => void;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  mode,
  onSwitchToBefore,
}) => {
  if (mode === 'after') {
    return (
      <div className="py-6">
        <EmptyState
          icon={<Clock className="w-6 h-6" />}
          title={SURVEY_AFTER_DATA.emptyStateMessage}
          description="Tim Kelompok 3 berkomitmen menjaga integritas data akademik dengan tidak menampilkan angka survei pasca-kegiatan (After) hasil rekayasa. Data akan ditampilkan di tab ini setelah kuesioner evaluasi pasca-kegiatan selesai dikumpulkan dan diverifikasi."
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onSwitchToBefore}
                className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-eco-forest text-white hover:bg-eco-secondary transition-colors"
              >
                Lihat Data Survei Before (Tersedia)
              </button>
              {siteConfig.surveys.afterUrl ? (
                <a
                  href={siteConfig.surveys.afterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30"
                >
                  <span>Buka Kuesioner Evaluasi</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600">
                  Kuesioner evaluasi belum tersedia.
                </span>
              )}
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      <EmptyState
        icon={<BarChart2 className="w-6 h-6" />}
        title="Perbandingan Before vs After Menunggu Data Evaluasi"
        description={SURVEY_AFTER_DATA.comparisonIntegrityNote}
        action={
          <button
            type="button"
            onClick={onSwitchToBefore}
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-eco-forest text-white hover:bg-eco-secondary transition-colors"
          >
            Kembali ke Data Survei Before
          </button>
        }
      />

      {/* Prepared Architecture Preview Table (Read-only honest empty comparison slots) */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-sm max-w-3xl mx-auto">
        <div className="flex items-center gap-2 text-xs font-extrabold text-eco-forest uppercase tracking-wider mb-3">
          <ShieldCheck className="w-4 h-4 text-eco-secondary" />
          <span>Struktur Kerangka Evaluasi Terpadu (Siap Diisi Data Valid)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-eco-muted">
                <th className="py-2.5 pr-4 font-bold">Indikator Evaluasi</th>
                <th className="py-2.5 px-4 font-bold">Survei Before (N = 25)</th>
                <th className="py-2.5 pl-4 font-bold">Survei After</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-semibold text-eco-text">
                  Skor Pengetahuan Identifikasi Dasar
                </td>
                <td className="py-3 px-4 font-extrabold text-eco-forest">
                  99% (99/100 jawaban)
                </td>
                <td className="py-3 pl-4 text-slate-400 italic">
                  Menunggu data evaluasi
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-eco-text">
                  Kebiasaan Sering / Selalu Memilah Sampah
                </td>
                <td className="py-3 px-4 font-extrabold text-eco-forest">
                  44% (11/25 respons)
                </td>
                <td className="py-3 pl-4 text-slate-400 italic">
                  Menunggu data evaluasi
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-eco-text">
                  Kebiasaan Sering / Selalu Membuang ke Tempatnya
                </td>
                <td className="py-3 px-4 font-extrabold text-eco-forest">
                  84% (21/25 respons)
                </td>
                <td className="py-3 pl-4 text-slate-400 italic">
                  Menunggu data evaluasi
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
