import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { SURVEY_AFTER_DATA } from '../../data/surveyAfter';
import { SurveyAfterDashboard } from './SurveyAfterDashboard';

interface BeforeAfterComparisonProps {
  mode: 'after' | 'comparison';
  onSwitchToBefore: () => void;
  onSwitchToAfter: () => void;
  onSwitchToComparison: () => void;
}

export const BeforeAfterComparison: React.FC<BeforeAfterComparisonProps> = ({
  mode,
  onSwitchToBefore,
  onSwitchToAfter,
  onSwitchToComparison,
}) => {
  if (mode === 'after') {
    return <SurveyAfterDashboard onSwitchToComparison={onSwitchToComparison} />;
  }

  const chartData = SURVEY_AFTER_DATA.beforeAfterComparison
    .filter((item) => item.showInChart)
    .map((item) => ({
      name: item.shortLabel,
      Before: item.beforePercentage,
      After: item.afterPercentage,
      beforeCount: item.beforeCountText,
      afterCount: item.afterCountText,
      deltaText: item.deltaText,
    }));

  const highlightDeltas = [
    {
      label: 'Sering / Selalu Memilah',
      before: '44%',
      after: '81%',
      delta: '+37 poin persen',
      sub: 'Before 11/25 → After 30/37 (melampaui target 60%)',
      isPositive: true,
    },
    {
      label: 'Jarang / Tidak Pernah Memilah',
      before: '28%',
      after: '3%',
      delta: '−25 poin persen',
      sub: 'Before 7/25 → After 1/37 (Tidak pernah turun ke 0%)',
      isPositive: true,
    },
    {
      label: 'Sering / Selalu Membuang Benar',
      before: '84%',
      after: '95%',
      delta: '+11 poin persen',
      sub: 'Before 21/25 → After 35/37 respons proyek',
      isPositive: true,
    },
    {
      label: 'Pengetahuan Jenis Sampah',
      before: '99%',
      after: '100%',
      delta: '+1 poin persen',
      sub: 'Before 99/100 → After 148/148 jawaban benar',
      isPositive: true,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Methodological Integrity Callout */}
      <div className="bg-amber-50/90 border border-amber-300/70 rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
              Catatan Integritas Metodologi • Perbandingan Sebaran Kelompok
            </div>
            <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
              {SURVEY_AFTER_DATA.comparisonIntegrityNote}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={onSwitchToBefore}
            className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-white text-eco-forest border border-emerald-900/15 hover:bg-eco-soft transition-colors"
          >
            Detail Before (N=25)
          </button>
          <button
            type="button"
            onClick={onSwitchToAfter}
            className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-eco-forest text-white hover:bg-eco-secondary transition-colors inline-flex items-center gap-1"
          >
            <span>Detail After (N=37)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Highlight Shift Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {highlightDeltas.map((item) => (
          <div
            key={item.label}
            className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-extrabold text-eco-muted leading-tight">
                {item.label}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-900 shrink-0">
                {item.delta.startsWith('+') ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {item.delta}
              </span>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-slate-400 line-through">
                  {item.before}
                </span>
                <span className="text-slate-400 font-bold">→</span>
                <span className="text-3xl sm:text-4xl font-extrabold text-eco-forest tracking-tight">
                  {item.after}
                </span>
              </div>
              <p className="text-xs text-eco-muted mt-2 leading-snug">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Grouped Horizontal Bar Chart (Before vs After %) */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              Grafik Perbandingan Utama (Dalam Persen)
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-1">
              Perbandingan Indikator Kebiasaan, Pengamatan, dan Kendala
            </h2>
            <p className="text-xs sm:text-sm text-eco-muted mt-1">
              Membandingkan persentase sebaran jawaban <strong>Survei Before (N = 25)</strong> periode 30 Okt – 2 Nov 2026 dengan <strong>Survei After (N = 37)</strong> periode 1–3 Des 2026.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#94A3B8]" />
              Before (N = 25)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#14532D]" />
              After (N = 37)
            </span>
          </div>
        </div>

        <div className="h-[420px] sm:h-[440px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 10, right: 24, left: 10, bottom: 10 }}
              barGap={4}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                unit="%"
                tick={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={150}
                tick={{ fontSize: 11, fill: '#173B2B', fontWeight: 700 }}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${value}%`,
                  name === 'Before' ? 'Survei Before (N = 25)' : 'Survei After (N = 37)',
                ]}
                contentStyle={{
                  borderRadius: '14px',
                  border: '1px solid #A7F3D0',
                  fontSize: '12px',
                  boxShadow: '0 8px 20px rgba(20, 83, 45, 0.08)',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', fontWeight: 700, paddingTop: '8px' }}
                formatter={(value: string) =>
                  value === 'Before' ? 'Survei Before (N = 25)' : 'Survei After (N = 37)'
                }
              />
              <Bar
                dataKey="Before"
                fill="#94A3B8"
                radius={[0, 6, 6, 0]}
                barSize={16}
              />
              <Bar
                dataKey="After"
                fill="#14532D"
                radius={[0, 6, 6, 0]}
                barSize={16}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          <strong>Catatan Pembacaan:</strong> Untuk indikator kebiasaan baik (memilah &amp; membuang), kenaikan bar hijau tua (After) menunjukkan arah perbaikan. Untuk indikator negatif (jarang memilah, sampah berserakan, kendala fasilitas), penurunan bar menunjukkan perbaikan—kecuali <strong>kendala tempat sampah penuh</strong> yang justru sedikit naik dari <strong>16% ke 19%</strong>.
        </div>
      </section>

      {/* Complete Comparison Table */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold text-eco-forest uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-eco-secondary" />
              <span>Tabel Ringkasan Lengkap Before vs After</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-eco-forest mt-1">
              Seluruh Indikator Pembanding Survei EcoCampus
            </h3>
          </div>
          <span className="text-xs font-bold text-eco-muted">
            Diperbarui: {SURVEY_AFTER_DATA.lastUpdated}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-emerald-900/15 text-eco-muted bg-eco-warm/60">
                <th className="py-3 px-4 font-extrabold rounded-tl-xl">Indikator Evaluasi</th>
                <th className="py-3 px-4 font-extrabold text-center">Survei Before (N = 25)</th>
                <th className="py-3 px-4 font-extrabold text-center">Survei After (N = 37)</th>
                <th className="py-3 px-4 font-extrabold text-right rounded-tr-xl">Selisih Persentase</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SURVEY_AFTER_DATA.beforeAfterComparison.map((row) => {
                const isFavorable =
                  (row.positiveDirection === 'up' && row.deltaPoints > 0) ||
                  (row.positiveDirection === 'down' && row.deltaPoints < 0);
                const badgeClass = isFavorable
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-amber-100 text-amber-900';

                return (
                  <tr key={row.id} className="hover:bg-eco-soft/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-eco-text">
                      {row.indicator}
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold text-slate-600">
                      <span className="font-extrabold text-slate-800">
                        {row.beforePercentage}%
                      </span>{' '}
                      <span className="text-xs text-slate-500">({row.beforeCountText})</span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold text-eco-forest">
                      <span className="font-extrabold text-eco-forest">
                        {row.afterPercentage}%
                      </span>{' '}
                      <span className="text-xs text-eco-muted">({row.afterCountText})</span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-extrabold ${badgeClass}`}
                      >
                        {row.deltaText}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Honest Interpretation & Synthesis */}
      <section className="bg-eco-forest text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
            Interpretasi &amp; Refleksi Evaluasi
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Empat Kesimpulan Kritis Perbandingan Before &amp; After
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 mt-2 leading-relaxed">
            Menyajikan temuan positif secara proporsional sekaligus mencatat hambatan fasilitas fisik dan batas metodologi secara jujur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SURVEY_AFTER_DATA.comparisonInterpretation.map((item) => {
            const Icon =
              item.tone === 'positive'
                ? CheckCircle2
                : item.tone === 'caution'
                ? AlertTriangle
                : Info;
            const iconColor =
              item.tone === 'positive'
                ? 'text-eco-lime'
                : item.tone === 'caution'
                ? 'text-amber-300'
                : 'text-sky-200';

            return (
              <div
                key={item.number}
                className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-eco-lime text-eco-forest font-extrabold text-sm flex items-center justify-center">
                    0{item.number}
                  </span>
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                <h3 className="font-extrabold text-base text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
