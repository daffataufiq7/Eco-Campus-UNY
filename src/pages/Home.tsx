import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Gamepad2,
  Users,
  MapPin,
  Award,
  BarChart3,
  BookOpen,
  Megaphone,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Play,
  Leaf,
  Recycle,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/common/Button';
import { SectionHeading } from '../components/common/SectionHeading';
import { StatCard } from '../components/common/StatCard';
import { HomeSpotlightVideo } from '../components/home/HomeSpotlightVideo';
import {
  siteConfig,
  WASTE_CATEGORY_LIST,
  WASTE_CATEGORIES,
  WasteCategoryId,
} from '../config/siteConfig';

export const Home: React.FC = () => {
  const [activeBinPreview, setActiveBinPreview] =
    useState<WasteCategoryId>('organic');
  const selectedBinMeta = WASTE_CATEGORIES[activeBinPreview];

  return (
    <PageLayout>
      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden pt-6 pb-16 sm:pt-12 sm:pb-24 border-b border-emerald-900/10">
        {/* Decorative Eco Waves & Floating Orbs inside Hero */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-eco-lime/15 blur-3xl" />
          <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-eco-organic/15 blur-3xl" />
          <svg
            className="absolute bottom-0 left-0 w-full h-24 sm:h-32 text-emerald-900/[0.04]"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0,64L80,80C160,96,320,128,480,122.7C640,117,800,75,960,64C1120,53,1280,75,1360,85.3L1440,96L1440,160L1360,160C1280,160,1120,160,960,160C800,160,640,160,480,160C320,160,160,160,80,160L0,160Z"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/85 backdrop-blur-md rounded-3xl sm:rounded-[32px] p-5 sm:p-10 lg:p-12 border-2 border-emerald-800/15 shadow-eco-card relative overflow-hidden">
            {/* Top Corner Leaf Accent inside Card (Matches Reference Frame) */}
            <svg
              className="absolute -top-3 -right-3 w-24 sm:w-36 h-24 sm:h-36 text-eco-leaf/25 pointer-events-none"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M120 0C70 8 35 35 25 85C70 82 105 50 120 0Z"
                fill="currentColor"
              />
              <path
                d="M120 25C88 35 65 62 60 102C90 94 110 68 120 25Z"
                fill="#84CC16"
                fillOpacity="0.35"
              />
            </svg>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Hero Text (7 cols) */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-[#BF8B2E] text-white tracking-wide shadow-sm">
                    SDG 12
                  </span>
                  <span className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-[#3F7E44] text-white tracking-wide shadow-sm">
                    SDG 13
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-eco-soft text-eco-forest border border-eco-leaf/40 shadow-sm">
                    INISIATIF MAHASISWA • SDG 12 &amp; SDG 13
                  </span>
                </div>

                <h1 className="text-2xl sm:text-5xl lg:text-[52px] font-extrabold text-eco-forest tracking-tight leading-[1.15] sm:leading-[1.12]">
                  Pilah Sampahmu,
                  <span className="block text-eco-secondary mt-1">
                    Jagalah Lingkungan Kampusmu.
                  </span>
                </h1>

                <p className="text-sm sm:text-lg text-eco-text/85 leading-relaxed max-w-2xl">
                  Bersama EcoCampus, pelajari cara memilah sampah, jelajahi hasil penelitian mahasiswa, dan mulai kebiasaan baik untuk lingkungan kampus yang lebih bersih dan berkelanjutan.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Button
                    to="/edukasi"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                    icon={<ArrowRight className="w-5 h-5" />}
                  >
                    Mulai Belajar
                  </Button>
                  <Button
                    to="/game"
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                    icon={<Gamepad2 className="w-5 h-5" />}
                    iconPosition="left"
                  >
                    Mainkan Game
                  </Button>
                </div>

                <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs font-semibold text-eco-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0" />
                    Riset Mahasiswa TI FT UNY
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0" />
                    Pencarian 40+ Jenis Sampah (EcoFind)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0" />
                    Game Arcade Interaktif 2D
                  </span>
                </div>
              </div>

              {/* Hero Illustration + Interactive Bin Explorer (5 cols) */}
              <div className="lg:col-span-5 space-y-3.5">
                <div className="relative bg-gradient-to-b from-eco-soft to-white p-2.5 sm:p-4 rounded-2xl sm:rounded-3xl shadow-eco-card border-2 border-eco-leaf/30 group">
                  {/* Floating Interactive Badge */}
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 px-2.5 sm:px-3 py-1 rounded-full bg-eco-forest/90 backdrop-blur-sm text-white text-[10px] sm:text-[11px] font-extrabold flex items-center gap-1.5 shadow-md">
                    <Leaf className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-eco-lime" />
                    <span>FT UNY • Kampus Hijau</span>
                  </div>

                  <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-emerald-900/10">
                    <img
                      src="/assets/illustrations/hero-campus.jpg"
                      alt="Ilustrasi lingkungan kampus hijau Fakultas Teknik UNY dengan empat tempat sampah terpilah"
                      className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  {/* Interactive Mini Waste Bin Selector inside Hero Card */}
                  <div className="mt-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-eco-warm/90 border border-emerald-900/10 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-extrabold text-eco-forest">
                      <span className="inline-flex items-center gap-1">
                        <Recycle className="w-3.5 h-3.5 text-eco-secondary shrink-0" />
                        <span>Klik Tempat Sampah untuk Cek Contoh:</span>
                      </span>
                      <span className="text-eco-secondary hidden sm:inline">
                        Kenali • Pilah • Buang
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {WASTE_CATEGORY_LIST.map((cat) => {
                        const isSelected = activeBinPreview === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveBinPreview(cat.id)}
                            className={`px-2.5 py-2 sm:py-1.5 rounded-xl text-[11px] font-extrabold transition-all border touch-manipulation ${isSelected
                                ? 'text-white shadow-sm scale-[1.02]'
                                : 'bg-white hover:opacity-90'
                              }`}
                            style={{
                              backgroundColor: isSelected ? cat.color : cat.bgLight,
                              borderColor: cat.color,
                              color: isSelected ? '#FFFFFF' : cat.textDark,
                            }}
                          >
                            {cat.badgeText}
                          </button>
                        );
                      })}
                    </div>

                    <div
                      className="px-3 py-2.5 rounded-xl text-xs border flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 transition-colors"
                      style={{
                        backgroundColor: selectedBinMeta.bgLight,
                        borderColor: selectedBinMeta.borderLight,
                        color: selectedBinMeta.textDark,
                      }}
                    >
                      <div className="leading-snug">
                        <strong className="font-extrabold">
                          {selectedBinMeta.shortName}:
                        </strong>{' '}
                        <span>{selectedBinMeta.examples.slice(0, 3).join(', ')}</span>
                      </div>
                      <Link
                        to={`/edukasi#kategori-${selectedBinMeta.id}`}
                        className="font-extrabold underline shrink-0 self-end sm:self-auto"
                      >
                        Detail →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — PROJECT STATISTICS */}
      <section
        aria-label="Statistik Utama Proyek"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 relative z-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            value={68}
            label="Total Respons Survei"
            sublabel="31 respons Survei Before (25 di titik proyek) & 37 respons Survei After"
            icon={<BarChart3 className="w-6 h-6" />}
          />
          <StatCard
            value={4}
            label="Titik Pemasangan Poster"
            sublabel="Papan informasi kampus yang telah dipasang poster edukasi cetak"
            icon={<MapPin className="w-6 h-6" />}
          />
          <StatCard
            value={7}
            label="Anggota Kelompok"
            sublabel="Mahasiswa Kelompok 3 Program Studi Teknologi Informasi FT UNY"
            icon={<Users className="w-6 h-6" />}
          />
          <StatCard
            value={2}
            label="Tujuan SDGs"
            sublabel="Mendukung SDG 12 (Konsumsi Bertanggung Jawab) & SDG 13 (Aksi Iklim)"
            icon={<Award className="w-6 h-6" />}
          />
        </div>
      </section>

      {/* SECTION 2.5 — ECOCAMPUS SPOTLIGHT VIDEO REEL */}
      <HomeSpotlightVideo />

      {/* SECTION 3 — ABOUT THE PROBLEM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-emerald-900/10 shadow-eco-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                badge="Temuan Riset Mahasiswa (Before → After)"
                title="Dari Tahu Menjadi Lebih Terbiasa."
              />
              <p className="text-base sm:text-lg text-eco-text/90 leading-relaxed">
                Pada survei awal, pengetahuan dasar tentang jenis sampah sudah tinggi (99%), namun kebiasaan memilah belum konsisten (44%). Setelah edukasi poster, video, dan website, proporsi yang melaporkan sering atau selalu memilah meningkat menjadi 81%—meski kendala label pudar dan kapasitas tempat sampah tetap perlu pembenahan bersama.
              </p>
              <div className="p-4 rounded-2xl bg-eco-soft/70 border border-eco-leaf/30 text-xs sm:text-sm text-eco-forest flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-eco-secondary shrink-0 mt-0.5" />
                <div>
                  <strong>Catatan Metodologi:</strong> Survei Before ({siteConfig.surveys.surveyPeriod}, N = 25) dan Survei After ({siteConfig.surveys.afterSurveyPeriod}, N = 37) merupakan <strong>perbandingan sebaran kelompok (unmatched)</strong> berbasis laporan diri (self-reported).
                </div>
              </div>
              <div className="pt-2">
                <Button
                  to="/data"
                  variant="primary"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Lihat Dashboard Riset Lengkap
                </Button>
              </div>
            </div>

            {/* Two Indicator Comparison Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="p-6 rounded-2xl bg-eco-soft border border-eco-organic/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-eco-forest bg-white px-3 py-1 rounded-full border border-eco-organic/20">
                    Indikator 1 • Pengetahuan Dasar
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-eco-forest">
                    99% → 100%
                  </span>
                </div>
                <h3 className="font-bold text-eco-forest mt-3 text-base">
                  Jawaban Identifikasi Dasar Benar (Before → After)
                </h3>
                <p className="text-xs text-eco-muted mt-1 leading-relaxed">
                  99/100 benar pada Survei Before (N = 25) dan meningkat menjadi 148/148 (100%) pada Survei After (N = 37).
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-300/60">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 bg-white px-3 py-1 rounded-full border border-amber-300">
                    Indikator 2 • Kebiasaan Memilah
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-eco-forest">
                    44% → 81%
                  </span>
                </div>
                <h3 className="font-bold text-amber-950 mt-3 text-base">
                  Melaporkan Sering atau Selalu Memilah (+37 Poin Persen)
                </h3>
                <p className="text-xs text-amber-900/80 mt-1 leading-relaxed">
                  Naik dari 11/25 (44%) pada Survei Before menjadi 30/37 (81%) pada Survei After, namun kendala fisik (label pudar 27% &amp; tempat sampah penuh 19%) masih perlu perhatian.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — WASTE CATEGORIES */}
      <section className="bg-emerald-900/[0.04] backdrop-blur-[2px] py-16 sm:py-24 border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Panduan Pemilahan"
            title="Empat Kategori Edukasi Sampah EcoCampus"
            subtitle="Kenali karakteristik setiap jenis sampah sebelum membuangnya agar material yang masih bernilai tidak tercemar."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 items-stretch">
            {WASTE_CATEGORY_LIST.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-3xl overflow-hidden border border-emerald-900/10 shadow-eco-card hover:shadow-eco-hover hover:-translate-y-1 transition-all duration-200 flex flex-col h-full"
              >
                {/* Fixed-height Header so all 4 colored bars align identically */}
                <div
                  className="px-5 py-4 min-h-[76px] text-white flex items-center justify-between gap-2.5"
                  style={{ backgroundColor: cat.color }}
                >
                  <h3 className="font-extrabold text-base leading-snug">
                    {cat.name}
                  </h3>
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-black/20 whitespace-nowrap shrink-0">
                    {cat.badgeText}
                  </span>
                </div>

                {/* Synchronized Body Sections */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Fixed Icon Slot */}
                  <div className="w-20 h-20 mx-auto shrink-0 flex items-center justify-center">
                    <img
                      src={cat.iconPath}
                      alt={`Ilustrasi ${cat.name}`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Fixed Description Slot so all CONTOH UMUM boxes start at the exact same vertical line */}
                  <p className="mt-4 text-sm text-eco-text/90 leading-relaxed text-center lg:min-h-[84px] flex items-center justify-center">
                    <span>{cat.description}</span>
                  </p>

                  {/* Equalized CONTOH UMUM Box */}
                  <div
                    className="mt-4 p-4 rounded-2xl text-xs space-y-1.5 flex-1 flex flex-col justify-start border"
                    style={{
                      backgroundColor: cat.bgLight,
                      borderColor: cat.borderLight,
                      color: cat.textDark,
                    }}
                  >
                    <div className="font-extrabold uppercase tracking-wider">
                      Contoh Umum:
                    </div>
                    <p className="font-medium leading-relaxed">
                      {cat.examples.slice(0, 4).join(', ')}.
                    </p>
                  </div>

                  {/* Bottom Link */}
                  <Link
                    to={`/edukasi#kategori-${cat.id}`}
                    className="mt-5 pt-3 border-t border-slate-100 inline-flex items-center justify-center gap-1.5 text-xs font-extrabold text-eco-forest hover:text-eco-secondary group shrink-0"
                  >
                    <span>Pelajari Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white/95 rounded-2xl p-4 sm:p-5 border border-emerald-900/10 max-w-3xl mx-auto text-center text-xs sm:text-sm text-eco-muted shadow-sm">
            <strong className="text-eco-forest">Catatan Sistem Kategori Edukasi:</strong> Kategori{' '}
            <span className="font-semibold text-eco-text">Sampah Residu</span> pada website ini merupakan perluasan edukasi dari tiga kategori utama pada poster kampanye awal (Sampah Alami, Daur Ulang, dan Khusus). Warna kategori di atas adalah sistem desain edukasi, bukan klaim warna baku seluruh tempat sampah fisik kampus.
          </div>
        </div>
      </section>

      {/* SECTION 5 — FEATURE OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <SectionHeading
          badge="Ekosistem Digital"
          title="Empat Fitur Utama EcoCampus"
          subtitle="Mengintegrasikan materi pembelajaran, transparansi data riset, permainan interaktif, dan dokumentasi kampanye lapangan."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            {
              title: 'EcoLearn & EcoFind',
              subtitle: 'Belajar tentang pemilahan sampah.',
              detail:
                'Panduan 4 kategori sampah, langkah Kenali-Pilah-Buang, dan mesin pencari 40+ item sampah kampus.',
              to: '/edukasi',
              icon: <BookOpen className="w-6 h-6" />,
              badge: 'Edukasi',
            },
            {
              title: 'EcoInsights',
              subtitle: 'Jelajahi data penelitian mahasiswa.',
              detail:
                'Visualisasi transparan hasil survei pada 3 titik lokasi proyek beserta analisis kendala dan prioritas perbaikan.',
              to: '/data',
              icon: <BarChart3 className="w-6 h-6" />,
              badge: 'Riset Data',
            },
            {
              title: 'EcoGame',
              subtitle: 'Bermain sambil belajar memilah sampah.',
              detail:
                'Game arcade 2D Catch the Waste dengan 3 level kampus terbuka, sistem combo, mode latihan, dan EcoCampus Photo Booth.',
              to: '/game',
              icon: <Gamepad2 className="w-6 h-6" />,
              badge: 'Arcade 2D',
            },
            {
              title: 'EcoCampaign',
              subtitle: 'Lihat aksi nyata kelompok EcoCampus.',
              detail:
                'Poster kampanye asli, pemutar video edukasi, dokumentasi 4 papan informasi, dan draft berita proyek.',
              to: '/kampanye',
              icon: <Megaphone className="w-6 h-6" />,
              badge: 'Aksi Nyata',
            },
          ].map((feat) => (
            <Link
              key={feat.title}
              to={feat.to}
              className="group bg-white/95 backdrop-blur-sm rounded-3xl p-6 border border-emerald-900/10 shadow-eco-card hover:shadow-eco-hover hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center group-hover:bg-eco-forest group-hover:text-eco-lime transition-colors">
                    {feat.icon}
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-eco-soft text-eco-forest">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-eco-forest group-hover:text-eco-secondary transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm font-bold text-eco-text mt-1">{feat.subtitle}</p>
                <p className="text-xs text-eco-muted mt-2 leading-relaxed">{feat.detail}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold text-eco-forest">
                <span>Buka Halaman</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 6 — GAME PROMOTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="rounded-3xl bg-gradient-to-br from-eco-forest via-[#1b5e34] to-eco-secondary text-white p-6 sm:p-10 lg:p-12 shadow-xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white/15 text-eco-lime border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                2D Educational Arcade Game
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Siap Menjadi EcoCampus Hero?
              </h2>
              <p className="text-emerald-100 text-base sm:text-lg leading-relaxed max-w-xl">
                Tangkap sampah yang berjatuhan, pilih kategori tempat sampah yang tepat, kumpulkan skor, dan selesaikan tantangan di lingkungan kampus.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  to="/game"
                  variant="lime"
                  size="lg"
                  icon={<Gamepad2 className="w-5 h-5" />}
                  iconPosition="left"
                >
                  Mainkan Catch the Waste
                </Button>
                <Button
                  to="/game/photobooth"
                  variant="outline"
                  size="lg"
                  className="!bg-white/10 !text-white !border-white/30 hover:!bg-white/20"
                >
                  Coba EcoCampus Photo Booth
                </Button>
              </div>
            </div>

            {/* Game Visual Preview Illustration */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-100 border-b border-white/15 pb-3">
                  <span>Catch the Waste • Level 1–3</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-eco-lime text-eco-forest font-extrabold">
                    Combo x2.0!
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5 pt-2">
                  {[
                    { sprite: '/assets/game/sprites/banana-peel.svg', label: 'Organik' },
                    { sprite: '/assets/game/sprites/plastic-bottle.svg', label: 'Daur Ulang' },
                    { sprite: '/assets/game/sprites/battery.svg', label: 'Khusus' },
                    { sprite: '/assets/game/sprites/snack-wrapper.svg', label: 'Residu' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-white/15 rounded-xl p-2.5 flex flex-col items-center text-center"
                    >
                      <img
                        src={item.sprite}
                        alt={item.label}
                        className="w-11 h-11 object-contain"
                      />
                      <span className="text-[11px] font-bold text-white mt-1.5">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center pt-2">
                  <img
                    src="/assets/game/bins/organic-bin.svg"
                    alt="Tempat sampah pemain"
                    className="w-24 h-20 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — CAMPAIGN PREVIEW */}
      <section className="bg-white/80 backdrop-blur-sm py-16 sm:py-24 border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              badge="Kampanye Lapangan & Media"
              title="Integrasi Kampanye Fisik dan Digital"
              subtitle="Dari pemasangan poster pada empat papan informasi kampus dan pembuatan video singkat hingga platform pembelajaran interaktif."
            />
            <Button
              to="/kampanye"
              variant="primary"
              icon={<ArrowRight className="w-4 h-4" />}
              className="shrink-0"
            >
              Lihat Aksi Nyata Kami
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Poster Preview Card */}
            <div className="rounded-3xl border border-emerald-900/10 bg-white p-5 flex flex-col justify-between shadow-eco-card">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                  1. Poster Kampanye Cetak
                </span>
                <h3 className="text-lg font-extrabold text-eco-forest mt-1">
                  Poster Edukasi Pemilahan Sampah
                </h3>
                <div className="mt-4 rounded-2xl overflow-hidden border border-emerald-900/10 bg-eco-soft/50 max-h-60 flex items-center justify-center p-2">
                  <img
                    src={siteConfig.assets.posterImage}
                    alt="Pratinjau Poster Kampanye EcoCampus"
                    className="h-52 w-auto object-contain rounded-lg"
                    loading="lazy"
                  />
                </div>
              </div>
              <p className="text-xs text-eco-muted mt-4 leading-relaxed">
                Dirancang dan dicetak oleh Kelompok 3, kemudian dipasang pada empat papan informasi di lingkungan kampus.
              </p>
            </div>

            {/* Video Thumbnail Preview Card */}
            <div className="rounded-3xl border border-emerald-900/10 bg-white p-5 flex flex-col justify-between shadow-eco-card">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                  2. Dua Video Edukasi Kampanye
                </span>
                <h3 className="text-lg font-extrabold text-eco-forest mt-1">
                  Gerakan Pemilahan Sampah Mahasiswa
                </h3>
                <Link
                  to="/kampanye#video-kampanye"
                  className="mt-4 block relative rounded-2xl overflow-hidden border border-emerald-900/10 group"
                >
                  <img
                    src={siteConfig.assets.videoThumbnail}
                    alt="Thumbnail Video Kampanye EcoCampus"
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white text-eco-forest flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </Link>
              </div>
              <p className="text-xs text-eco-muted mt-4 leading-relaxed">
                Video kampanye singkat untuk mengajak mahasiswa membuang sampah pada tempatnya dan memilah sesuai kategori.
              </p>
            </div>

            {/* Documentation Preview Card */}
            <div className="rounded-3xl border border-emerald-900/10 bg-white p-5 flex flex-col justify-between shadow-eco-card">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                  3. Dokumentasi Implementasi
                </span>
                <h3 className="text-lg font-extrabold text-eco-forest mt-1">
                  Pemasangan di 4 Papan Informasi Kampus
                </h3>
                <div className="mt-4 rounded-2xl overflow-hidden border border-emerald-900/10 bg-eco-soft/50 p-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <img
                    src="/assets/campaign/dokumentasi-1.jpg"
                    alt="Dokumentasi Pemasangan Poster DPTEI"
                    className="w-full h-36 sm:h-44 object-cover rounded-xl"
                    loading="lazy"
                  />
                  <img
                    src="/assets/campaign/dokumentasi-2.jpg"
                    alt="Dokumentasi Pemasangan Poster DPTSP"
                    className="w-full h-36 sm:h-44 object-cover rounded-xl"
                    loading="lazy"
                  />
                  <img
                    src="/assets/campaign/dokumentasi-3.jpg"
                    alt="Dokumentasi Pemasangan Poster Taman Media FT UNY"
                    className="w-full h-36 sm:h-44 object-cover rounded-xl"
                    loading="lazy"
                  />
                  <img
                    src="/assets/campaign/dokumentasi-4.jpg"
                    alt="Dokumentasi Pemasangan Poster Gedung RE DPTEI"
                    className="w-full h-36 sm:h-44 object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>
              </div>
              <p className="text-xs text-eco-muted mt-4 leading-relaxed">
                Dokumentasi pemasangan poster pada empat papan informasi kampus (DPTEI, DPTSP, Taman Media, dan Gedung RE DPTEI) secara transparan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — SDGs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <SectionHeading
          badge="Kontribusi Pembangunan Berkelanjutan"
          title="Keterkaitan dengan Tujuan Pembangunan Berkelanjutan (SDGs)"
          subtitle="EcoCampus berfokus pada edukasi perilaku konsumsi bertanggung jawab dan kesadaran lingkungan di tingkat mahasiswa."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {/* SDG 12 */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col sm:flex-row items-start gap-5">
            <img
              src="/assets/brand/sdg-12.svg"
              alt="Logo SDG 12 Konsumsi dan Produksi yang Bertanggung Jawab"
              className="w-20 h-20 rounded-2xl shrink-0"
            />
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#BF8B2E]">
                Tujuan Utama • SDG 12
              </span>
              <h3 className="text-xl font-extrabold text-eco-forest">
                {siteConfig.sdgs.primary.title}
              </h3>
              <p className="text-xs font-bold text-eco-secondary">
                {siteConfig.sdgs.primary.target}
              </p>
              <p className="text-sm text-eco-muted leading-relaxed">
                {siteConfig.sdgs.primary.description}
              </p>
            </div>
          </div>

          {/* SDG 13 */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col sm:flex-row items-start gap-5">
            <img
              src="/assets/brand/sdg-13.svg"
              alt="Logo SDG 13 Penanganan Perubahan Iklim"
              className="w-20 h-20 rounded-2xl shrink-0"
            />
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#3F7E44]">
                Tujuan Pendukung • SDG 13
              </span>
              <h3 className="text-xl font-extrabold text-eco-forest">
                {siteConfig.sdgs.secondary.title}
              </h3>
              <p className="text-xs font-bold text-eco-secondary">
                Target 13.3: Meningkatkan pendidikan dan penumbuhan kesadaran perubahan iklim.
              </p>
              <p className="text-sm text-eco-muted leading-relaxed">
                {siteConfig.sdgs.secondary.description}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};
