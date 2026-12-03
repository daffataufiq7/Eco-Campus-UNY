import React from 'react';
import {
  Calendar,
  Info,
  Users,
  Brain,
  Recycle,
  Sparkles,
  CheckCircle2,
  MapPin,
  AlertTriangle,
  MonitorPlay,
  MessageSquareText,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { SURVEY_AFTER_DATA } from '../../data/surveyAfter';

interface SurveyAfterDashboardProps {
  onSwitchToComparison: () => void;
}

export const SurveyAfterDashboard: React.FC<SurveyAfterDashboardProps> = ({
  onSwitchToComparison,
}) => {
  const {
    context,
    metrics,
    projectLocations,
    sortingHabits,
    sortingHabitSummary,
    disposalHabits,
    disposalHabitSummary,
    litterObservation,
    litterObservationSummary,
    mainObstacles,
    knowledgeResults,
    mediaEvaluation,
    perceptionsAndBehavior,
    suggestions,
  } = SURVEY_AFTER_DATA;

  const headlineCards = [
    {
      value: metrics.totalResponses,
      label: 'Respons Survei Evaluasi',
      sub: '100% beraktivitas pada minimal satu titik proyek (Taman Media, Kantin Jawara, LPTK)',
      icon: <Users className="w-6 h-6" />,
      badge: 'N = 37 Respons',
    },
    {
      value: `${metrics.knowledgePercentage}%`,
      label: 'Jawaban Pengetahuan Benar',
      sub: `${metrics.knowledgeCorrectAnswers} dari ${metrics.knowledgeTotalAnswers} butir benar (4 soal dasar × 37 respons)`,
      icon: <Brain className="w-6 h-6" />,
      badge: '4/4 Soal Tepat',
    },
    {
      value: `${metrics.frequentlyOrAlwaysSortingPercentage}%`,
      label: 'Sering atau Selalu Memilah',
      sub: `${metrics.frequentlyOrAlwaysSortingCount} dari 37 respons (15 Selalu + 15 Sering) — melampaui target 60%`,
      icon: <Recycle className="w-6 h-6" />,
      badge: 'Laporan Diri',
    },
    {
      value: `${metrics.mediaHelpfulPercentage}%`,
      label: 'Media Edukasi Membantu',
      sub: `${metrics.mediaHelpfulCount} dari 37 respons menilai materi website & video membantu/sangat membantu`,
      icon: <Sparkles className="w-6 h-6" />,
      badge: 'Evaluasi Media',
    },
  ];

  return (
    <div className="space-y-12">
      {/* A. CONTEXT & 4 HEADLINE CARDS */}
      <section aria-label="Ikhtisar Survei After" className="space-y-5">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-900/10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-eco-forest text-eco-lime flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                Periode Survei Evaluasi (After) • {context.surveyPeriod}
              </div>
              <p className="text-xs sm:text-sm text-eco-text font-medium mt-0.5">
                {context.denominatorClarification}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start lg:self-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200">
              <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              Unmatched Sample • Self-Reported
            </span>
            <button
              type="button"
              onClick={onSwitchToComparison}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-eco-forest text-white hover:bg-eco-secondary transition-colors"
            >
              <span>Bandingkan Before vs After</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {headlineCards.map((c) => (
            <div
              key={c.label}
              className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center border border-eco-leaf/20">
                  {c.icon}
                </div>
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
                  {c.badge}
                </span>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-eco-forest tracking-tight">
                  {c.value}
                </div>
                <div className="text-sm font-extrabold text-eco-text mt-1">
                  {c.label}
                </div>
                <p className="text-xs text-eco-muted mt-1.5 leading-snug">
                  {c.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* B. SORTING & DISPOSAL HABITS (AFTER) */}
      <section aria-label="Kebiasaan Memilah dan Membuang Sampah After" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart: Kebiasaan Memilah */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                A. Kebiasaan Memilah Sampah (After)
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
                Basis: 37 Respons
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1">
              Distribusi Frekuensi Memilah Pasca-Edukasi
            </h3>
            <p className="text-xs sm:text-sm text-eco-muted mt-1">
              {sortingHabitSummary.explanation}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mt-6">
              <div className="sm:col-span-6 h-56 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sortingHabits}
                      dataKey="count"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={82}
                      paddingAngle={3}
                    >
                      {sortingHabits.map((entry) => (
                        <Cell key={entry.category} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number, name: string) => [
                        `${value} respons (${Math.round((value / 37) * 100)}%)`,
                        name,
                      ]}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #A7F3D0',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-extrabold text-eco-forest">81%</span>
                  <span className="text-[11px] font-bold text-eco-muted">Sering/Selalu</span>
                </div>
              </div>

              <div className="sm:col-span-6 space-y-2.5">
                {sortingHabits.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-center justify-between text-xs sm:text-sm p-2 rounded-xl bg-eco-warm border border-slate-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span className="font-bold text-eco-text">{item.category}</span>
                    </div>
                    <div className="font-extrabold text-eco-forest">
                      {item.count}{' '}
                      <span className="text-eco-muted font-semibold">
                        ({item.percentage}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 p-3.5 rounded-2xl bg-eco-soft/70 border border-eco-leaf/30 text-xs text-eco-forest">
            <strong>Temuan Evaluasi:</strong> Tidak ada responden yang memilih{' '}
            <strong>Tidak pernah (0%)</strong>, sementara <strong>Selalu (15)</strong> dan{' '}
            <strong>Sering (15)</strong> berjumlah <strong>30 dari 37 respons (81%)</strong>.{' '}
            <span className="text-eco-muted">
              (Persentase tiap kategori dibulatkan dari N = 37; gabungan dihitung dari jumlah respons asli.)
            </span>
          </div>
        </div>

        {/* Bar Chart: Kebiasaan Membuang */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                B. Kebiasaan Membuang Sampah (After)
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
                Self-Reported (N = 37)
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1">
              Membuang ke Tempat Sampah vs Memilah
            </h3>
            <p className="text-xs sm:text-sm text-eco-muted mt-1">
              {disposalHabitSummary.comparisonNote}
            </p>

            <div className="h-56 mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={disposalHabits}
                  margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="category"
                    tick={{ fontSize: 11, fill: '#173B2B', fontWeight: 600 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    domain={[0, 25]}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                  />
                  <Tooltip
                    formatter={(value: number) => [
                      `${value} respons (${Math.round((value / 37) * 100)}%)`,
                      'Membuang ke tempat sampah',
                    ]}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #A7F3D0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {disposalHabits.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-eco-soft border border-eco-leaf/30">
                <div className="text-xs font-bold text-eco-muted">
                  Sering/Selalu Membuang ke Tempatnya
                </div>
                <div className="text-2xl font-extrabold text-eco-forest mt-0.5">
                  95% <span className="text-xs font-semibold">(35/37)</span>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold text-emerald-900">
                  Sering/Selalu Memilah sesuai Kategori
                </div>
                <div className="text-2xl font-extrabold text-eco-forest mt-0.5">
                  81% <span className="text-xs font-semibold">(30/37)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            Rincian membuang pada tempatnya: <strong>Selalu: 22 (59%)</strong>,{' '}
            <strong>Sering: 13 (35%)</strong>, <strong>Kadang-kadang: 2 (5%)</strong> — gabungan Selalu + Sering adalah <strong>35/37 (95%)</strong> sebelum pembulatan.
          </div>
        </div>
      </section>

      {/* C. LOCATIONS, OBSTACLES & LITTER OBSERVATION */}
      <section aria-label="Lokasi Proyek dan Kendala Utama After" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Locations & Litter Observation (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              <MapPin className="w-4 h-4" />
              <span>C. Titik Lokasi Aktivitas Responden</span>
            </div>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1">
              Lokasi Kunjungan Responden (N = 37)
            </h3>
            <p className="text-xs text-eco-muted mt-1">
              Pertanyaan pilihan ganda (responden dapat memilih lebih dari satu titik proyek).
            </p>

            <div className="space-y-4 mt-5">
              {projectLocations.map((loc) => (
                <div key={loc.location} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-bold text-eco-text">{loc.location}</span>
                    <span className="font-extrabold text-eco-forest">
                      {loc.count} respons ({loc.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-eco-soft overflow-hidden">
                    <div
                      className="h-full rounded-full bg-eco-forest transition-all duration-500"
                      style={{ width: `${loc.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              <Trash2 className="w-4 h-4" />
              <span>D. Pengamatan Sampah Berserakan</span>
            </div>
            <h3 className="text-lg font-extrabold text-eco-forest mt-1">
              Frekuensi Melihat Sampah Berserakan
            </h3>
            <p className="text-xs text-eco-muted mt-1">
              {litterObservationSummary.note}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
              {litterObservation.map((item) => (
                <div
                  key={item.category}
                  className="p-2.5 rounded-xl bg-eco-warm border border-emerald-900/10"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[11px] font-bold text-eco-text truncate">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-eco-forest mt-1">
                    {item.count}{' '}
                    <span className="text-[11px] font-semibold text-eco-muted">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Obstacles + Knowledge (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                <AlertTriangle className="w-4 h-4" />
                <span>E. Kendala Utama Pemilahan (After)</span>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                Pilihan Tunggal • N = 37
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1">
              Kendala Fisik Masih Muncul Meski Pengetahuan 100%
            </h3>
            <p className="text-xs sm:text-sm text-eco-muted mt-1">
              Tidak ada responden yang melaporkan ketidaktahuan jenis sampah (0%), namun label pudar (27%), jarak tempat sampah (22%), dan tempat sampah penuh (19%) masih menjadi hambatan utama di lapangan.
            </p>

            <div className="space-y-3.5 mt-5">
              {mainObstacles.map((item) => {
                const isNoObstacle = item.obstacle === 'Tidak mengalami kendala';
                return (
                  <div key={item.obstacle} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="font-bold text-eco-text">{item.obstacle}</span>
                      <span className="font-extrabold text-eco-forest shrink-0">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isNoObstacle ? 'bg-eco-organic' : 'bg-amber-600'
                        }`}
                        style={{ width: `${Math.max(item.percentage * 2.5, item.count > 0 ? 6 : 0)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Knowledge 4/4 Card */}
          <div className="bg-eco-forest text-white rounded-3xl p-6 sm:p-7 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
                  F. Uji Pengetahuan Dasar (After)
                </span>
                <h3 className="text-xl font-extrabold mt-0.5">
                  100% Tepat pada Seluruh 4 Soal Identifikasi ({knowledgeResults.correctAnswers}/{knowledgeResults.totalAnswers})
                </h3>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-eco-lime text-eco-forest font-extrabold text-sm self-start sm:self-center">
                148 / 148 Benar
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              {knowledgeResults.breakdown.map((q) => (
                <div
                  key={q.item}
                  className="bg-white/10 border border-white/15 rounded-2xl p-3.5 text-center"
                >
                  <CheckCircle2 className="w-5 h-5 text-eco-lime mx-auto mb-1.5" />
                  <div className="text-xs font-bold text-emerald-100">{q.item}</div>
                  <div className="text-lg font-extrabold text-white mt-0.5">
                    {q.correct}/{q.total}
                  </div>
                  <div className="text-[11px] font-bold text-eco-lime">{q.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. MEDIA EVALUATION (BAGIAN D) */}
      <section aria-label="Evaluasi Media Poster, Video, dan Website" className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              <MonitorPlay className="w-4 h-4" />
              <span>G. Evaluasi Media Edukasi (Bagian D)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-1">
              Penerimaan Poster, Video Edukasi, dan Website EcoCampus
            </h2>
            <p className="text-xs sm:text-sm text-eco-muted mt-1 max-w-3xl">
              Penilaian responden terhadap keterbacaan poster cetak di papan informasi kampus, pengalaman mengakses website/video, serta media yang paling dirasakan manfaatnya.
            </p>
          </div>
          <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-eco-soft text-eco-forest border border-eco-leaf/30 self-start md:self-auto">
            N = 37 Respons Evaluasi
          </span>
        </div>

        {/* 4 Media Evaluation Metric Strips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-1.5">
            <div className="text-xs font-bold text-eco-muted">D1. Melihat &amp; Membaca Poster</div>
            <div className="text-3xl font-extrabold text-eco-forest">
              84% <span className="text-sm font-bold text-eco-muted">(31/37)</span>
            </div>
            <p className="text-[11px] text-eco-muted leading-snug">
              3 (8%) melihat tanpa membaca, 3 (8%) belum pernah melihat poster fisik.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-1.5">
            <div className="text-xs font-bold text-eco-muted">D2. Poster Mudah Dipahami</div>
            <div className="text-3xl font-extrabold text-eco-forest">
              95% <span className="text-sm font-bold text-eco-muted">(35/37)</span>
            </div>
            <p className="text-[11px] text-eco-muted leading-snug">
              22 (59%) sangat mudah, 13 (35%) mudah, 2 (5%) cukup mudah.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-1.5">
            <div className="text-xs font-bold text-eco-muted">D3. Menonton Video &amp; Website</div>
            <div className="text-3xl font-extrabold text-eco-forest">
              95% <span className="text-sm font-bold text-eco-muted">(35/37)</span>
            </div>
            <p className="text-[11px] text-eco-muted leading-snug">
              35 selesai menonton video di website; 2 (5%) mengunjungi namun belum selesai.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-1.5">
            <div className="text-xs font-bold text-eco-muted">D6. Info Mudah Diterapkan</div>
            <div className="text-3xl font-extrabold text-eco-forest">
              92% <span className="text-sm font-bold text-eco-muted">(34/37)</span>
            </div>
            <p className="text-[11px] text-eco-muted leading-snug">
              19 (51%) sangat mudah, 15 (41%) mudah, 3 (8%) cukup mudah diterapkan.
            </p>
          </div>
        </div>

        {/* Most Helpful Media Horizontal Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          <div className="lg:col-span-7 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mediaEvaluation.mostHelpfulMedia}
                layout="vertical"
                margin={{ top: 5, right: 24, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 22]}
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                />
                <YAxis
                  type="category"
                  dataKey="media"
                  width={155}
                  tick={{ fontSize: 11, fill: '#173B2B', fontWeight: 700 }}
                />
                <Tooltip
                  formatter={(value: number) => [
                    `${value} respons (${Math.round((value / 37) * 100)}%)`,
                    'Media paling membantu',
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A7F3D0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={24}>
                  {mediaEvaluation.mostHelpfulMedia.map((entry) => (
                    <Cell key={entry.media} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-base font-extrabold text-eco-forest">
              D5. Media yang Dinilai Paling Membantu
            </h3>
            <p className="text-xs sm:text-sm text-eco-muted leading-relaxed">
              Lebih dari separuh responden (<strong>51%, 19/37</strong>) menilai <strong>seluruh media sama-sama membantu</strong>, menegaskan bahwa integrasi poster cetak di titik strategis, video singkat, dan platform web interaktif bekerja saling melengkapi.
            </p>
            <div className="space-y-2">
              {mediaEvaluation.mostHelpfulMedia.map((item) => (
                <div
                  key={item.media}
                  className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-eco-soft/50 border border-eco-leaf/20"
                >
                  <span className="font-bold text-eco-text">{item.media}</span>
                  <span className="font-extrabold text-eco-forest">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E & F. PERCEPTIONS, BEHAVIOR CHANGE & RESPONDENT SUGGESTIONS */}
      <section aria-label="Persepsi Lingkungan dan Saran Responden" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Perceptions & Future Intentions (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              H. Persepsi Dampak &amp; Niat Keberlanjutan (Bagian E &amp; F)
            </span>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1">
              Respon Persepsi Kebersihan, Fasilitas, dan Pembiasaan
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-eco-soft/60 border border-eco-leaf/30">
              <div className="text-xs font-bold text-eco-muted">E1. Lebih Memperhatikan Pemilahan</div>
              <div className="text-2xl font-extrabold text-eco-forest mt-1">
                {perceptionsAndBehavior.moreAttentive.moreOrMuchMorePercentage}%{' '}
                <span className="text-xs font-bold text-eco-muted">
                  ({perceptionsAndBehavior.moreAttentive.moreOrMuchMoreCount}/37)
                </span>
              </div>
              <p className="text-[11px] text-eco-muted mt-1">
                20 sangat lebih memperhatikan, 14 lebih memperhatikan, 3 cukup memperhatikan.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-eco-soft/60 border border-eco-leaf/30">
              <div className="text-xs font-bold text-eco-muted">E2. Kondisi Area Lebih Bersih</div>
              <div className="text-2xl font-extrabold text-eco-forest mt-1">
                {perceptionsAndBehavior.cleanerCondition.cleanerOrMuchCleanerPercentage}%{' '}
                <span className="text-xs font-bold text-eco-muted">
                  ({perceptionsAndBehavior.cleanerCondition.cleanerOrMuchCleanerCount}/37)
                </span>
              </div>
              <p className="text-[11px] text-eco-muted mt-1">
                8 jauh lebih bersih, 21 lebih bersih, sementara 8 (22%) menilai belum ada perubahan.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
              <div className="text-xs font-bold text-amber-900">E5. Kecukupan Fasilitas Tempat Sampah</div>
              <div className="text-2xl font-extrabold text-amber-900 mt-1">
                51% <span className="text-xs font-bold">Cukup Memadai (19/37)</span>
              </div>
              <p className="text-[11px] text-amber-900/80 mt-1">
                12 (32%) menilai memadai &amp; 6 (16%) sangat memadai — sinyal perlunya penguatan fasilitas fisik.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-eco-soft/60 border border-eco-leaf/30">
              <div className="text-xs font-bold text-eco-muted">F1 &amp; F3. Niat Memilah &amp; Pentingnya Edukasi</div>
              <div className="text-2xl font-extrabold text-eco-forest mt-1">
                95% <span className="text-xs font-bold text-eco-muted">Berniat</span> • 97%{' '}
                <span className="text-xs font-bold text-eco-muted">Penting</span>
              </div>
              <p className="text-[11px] text-eco-muted mt-1">
                35/37 berniat/sangat berniat memilah; 36/37 menilai edukasi penting/sangat penting dilanjutkan.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-2">
            <div className="text-xs font-extrabold text-eco-forest">
              F2. Perubahan Pembiasaan Memilah Sampah (N = 37)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {perceptionsAndBehavior.becomingAccustomed.map((item) => (
                <div
                  key={item.category}
                  className="p-2.5 rounded-xl bg-white border border-emerald-900/10"
                >
                  <div className="text-lg font-extrabold text-eco-forest">
                    {item.count}{' '}
                    <span className="text-xs font-semibold text-eco-muted">
                      ({item.percentage}%)
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-eco-text leading-snug">
                    {item.category}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Respondent Suggestions (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              <MessageSquareText className="w-4 h-4" />
              <span>I. Saran Tindak Lanjut (Bagian F4)</span>
            </div>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1">
              Masukan Responden untuk Keberlanjutan
            </h3>
            <p className="text-xs sm:text-sm text-eco-muted mt-1">
              Sebanyak <strong>{suggestions.respondentsGivingSuggestion} dari {suggestions.totalRespondents} responden</strong> menyampaikan saran perbaikan konkret untuk lingkungan kampus.
            </p>

            <div className="space-y-3 mt-6">
              {suggestions.items.map((item, idx) => (
                <div
                  key={item.suggestion}
                  className="p-3.5 rounded-2xl bg-eco-warm border border-emerald-900/10 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-eco-forest text-eco-lime text-xs font-extrabold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-eco-text">
                      {item.suggestion}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest text-xs font-extrabold shrink-0">
                    {item.count} saran
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <strong>Catatan:</strong> Dua saran terbanyak sama-sama menyoroti aspek fasilitas fisik (label kategori &amp; penambahan tempat sampah terpilah), selaras dengan temuan kendala di lapangan.
          </div>
        </div>
      </section>
    </div>
  );
};
