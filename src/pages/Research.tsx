import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { SurveyOverview } from '../components/research/SurveyOverview';
import { SortingHabitsChart } from '../components/research/SortingHabitsChart';
import { WasteObstaclesChart } from '../components/research/WasteObstaclesChart';
import { ImprovementChart } from '../components/research/ImprovementChart';
import { KnowledgeResults } from '../components/research/KnowledgeResults';
import { BeforeAfterComparison } from '../components/research/BeforeAfterComparison';
import { SURVEY_BEFORE_DATA } from '../data/surveyBefore';
import { SURVEY_AFTER_DATA } from '../data/surveyAfter';
import { siteConfig } from '../config/siteConfig';

type SurveyTab = 'before' | 'after' | 'comparison';

export const Research: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SurveyTab>('before');
  const [methodologyExpanded, setMethodologyExpanded] = useState<boolean>(true);

  return (
    <PageLayout pageTitle="Data Penelitian (EcoInsights)">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-eco-soft to-eco-warm pt-10 pb-12 border-b border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-eco-forest border border-eco-leaf/30 shadow-sm">
                EcoInsights • Transparansi Riset Mahasiswa
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-eco-forest tracking-tight mt-3">
                Hasil Penelitian EcoCampus
              </h1>
              <p className="text-base sm:text-lg text-eco-muted mt-3 leading-relaxed">
                Memahami kebiasaan, pengetahuan, dan kebutuhan mahasiswa terhadap pemilahan sampah di kampus.
              </p>
            </div>

            {/* J. BEFORE AND AFTER EVALUATION TABS */}
            <div
              role="tablist"
              aria-label="Tahap Evaluasi Survei"
              className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex p-1.5 rounded-2xl bg-white border border-emerald-900/15 shadow-sm self-start lg:self-auto"
            >
              {[
                { id: 'before' as SurveyTab, label: 'Survei Before (N=25)', shortLabel: 'Before' },
                { id: 'after' as SurveyTab, label: 'Survei After (N=37)', shortLabel: 'After' },
                { id: 'comparison' as SurveyTab, label: 'Perbandingan', shortLabel: 'Bandingkan' },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-2 sm:px-4 py-2 rounded-xl text-[11px] sm:text-sm font-extrabold transition-all text-center truncate ${
                      isActive
                        ? 'bg-eco-forest text-white shadow-sm'
                        : 'text-eco-text hover:bg-eco-soft/60'
                    }`}
                  >
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {activeTab === 'before' ? (
          <>
            {/* A. DATA OVERVIEW */}
            <section aria-label="Ikhtisar Data Survei">
              <SurveyOverview />
            </section>

            {/* C & D. SORTING AND DISPOSAL HABITS */}
            <section aria-label="Grafik Kebiasaan Memilah dan Membuang Sampah">
              <SortingHabitsChart />
            </section>

            {/* B & E. LOCATIONS AND MAIN OBSTACLES */}
            <section aria-label="Titik Lokasi dan Kendala Utama">
              <WasteObstaclesChart />
            </section>

            {/* F & H. IMPROVEMENT PRIORITIES AND EDUCATION INTEREST */}
            <section aria-label="Prioritas Perbaikan dan Minat Edukasi">
              <ImprovementChart />
            </section>

            {/* G. KNOWLEDGE RESULTS */}
            <section aria-label="Hasil Uji Pengetahuan">
              <KnowledgeResults />
            </section>

            {/* I. RESEARCH CONCLUSIONS */}
            <section className="bg-eco-forest text-white rounded-3xl p-6 sm:p-10 shadow-xl">
              <div className="max-w-3xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
                  I. Kesimpulan Riset
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                  Lima Temuan Utama Survei Awal EcoCampus
                </h2>
                <p className="text-sm text-emerald-100 mt-2">
                  Sintesis dari 25 respons terpilih pada titik observasi proyek (Taman Media DPTEI, Kantin Jawara, dan Sekitar Gedung LPTK).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                {SURVEY_BEFORE_DATA.conclusions.map((c) => (
                  <div
                    key={c.number}
                    className="bg-white/10 border border-white/15 rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="w-8 h-8 rounded-xl bg-eco-lime text-eco-forest font-extrabold text-sm flex items-center justify-center">
                          0{c.number}
                        </span>
                        <CheckCircle2 className="w-5 h-5 text-eco-lime" />
                      </div>
                      <h3 className="font-extrabold text-base text-white">
                        {c.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-100/90 mt-2 leading-relaxed">
                        {c.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <BeforeAfterComparison
            mode={activeTab}
            onSwitchToBefore={() => setActiveTab('before')}
            onSwitchToAfter={() => setActiveTab('after')}
            onSwitchToComparison={() => setActiveTab('comparison')}
          />
        )}

        {/* K. SURVEY ACCESS */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                K. Akses Instrumen Kuesioner
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest">
                Tautan Formulir Survei EcoCampus
              </h2>
              <p className="text-xs sm:text-sm text-eco-muted leading-relaxed">
                Pengumpulan respons dilakukan menggunakan Google Forms eksternal. Demi privasi responden, data mentah individu (nama, NIM, atau CSV mentah) tidak dipublikasikan di website ini.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={siteConfig.surveys.beforeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-5 py-3.5 rounded-2xl bg-eco-forest text-white font-extrabold text-xs sm:text-sm hover:bg-eco-secondary transition-colors shadow-sm"
              >
                <span>Buka Kuesioner Survei Awal (Before)</span>
                <ExternalLink className="w-4 h-4 shrink-0 ml-2" />
              </a>

              {siteConfig.surveys.afterUrl ? (
                <a
                  href={siteConfig.surveys.afterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3.5 rounded-2xl bg-eco-soft text-eco-forest border border-eco-leaf/40 font-extrabold text-xs sm:text-sm hover:bg-eco-leaf/20 transition-colors"
                >
                  <span>Buka Kuesioner Evaluasi (After)</span>
                  <ExternalLink className="w-4 h-4 shrink-0 ml-2" />
                </a>
              ) : (
                <div className="px-5 py-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-slate-600 text-xs sm:text-sm font-semibold flex items-center justify-between">
                  <span>Kuesioner evaluasi belum tersedia.</span>
                  <Lock className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* L. METHODOLOGY AND LIMITATIONS */}
        <section className="bg-white rounded-3xl border border-emerald-900/10 shadow-eco-card overflow-hidden">
          <button
            type="button"
            onClick={() => setMethodologyExpanded((prev) => !prev)}
            className="w-full px-6 sm:px-8 py-5 flex items-center justify-between text-left bg-eco-soft/60 hover:bg-eco-soft transition-colors"
            aria-expanded={methodologyExpanded}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-eco-forest text-eco-lime flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary block">
                  L. Metodologi, Privasi &amp; Keterbatasan Penelitian
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-eco-forest">
                  Transparansi Akademik &amp; Catatan Keterbatasan Data
                </h2>
              </div>
            </div>
            <div className="p-2 rounded-xl bg-white text-eco-forest border border-emerald-900/10">
              {methodologyExpanded ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </div>
          </button>

          {methodologyExpanded && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  ...SURVEY_BEFORE_DATA.methodologyAndLimitations,
                  ...SURVEY_AFTER_DATA.afterLimitations,
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-1.5"
                  >
                    <h3 className="font-extrabold text-eco-forest text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-eco-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
                <FileSpreadsheet className="w-5 h-5 text-eco-forest shrink-0 mt-0.5" />
                <div>
                  <strong>Pembaruan Dataset Terpusat:</strong> Seluruh angka agregat dikelola di file{' '}
                  <code>src/data/surveyBefore.ts</code> dan <code>src/data/surveyAfter.ts</code>. Apabila tim melakukan pembersihan/deduplikasi lanjutan sebelum publikasi jurnal atau pameran akhir, tim cukup memperbarui file konfigurasi tersebut tanpa perlu mengubah kode komponen grafik.
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </PageLayout>
  );
};
