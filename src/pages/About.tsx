import React from 'react';
import {
  Target,
  CheckCircle2,
  Clock,
  Sparkles,
  Leaf,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { TeamCard } from '../components/about/TeamCard';
import { SDGCard } from '../components/about/SDGCard';
import {
  TEAM_MEMBERS,
  TEAM_DIVISIONS,
  TEAM_COLLABORATION_NOTE,
} from '../data/teamMembers';
import { siteConfig } from '../config/siteConfig';

const PROJECT_OBJECTIVES = [
  'Mendorong pemahaman pemilahan sampah di kalangan mahasiswa dan komunitas kampus.',
  'Mendukung kebiasaan pengelolaan sampah yang bertanggung jawab sejak dari sumbernya.',
  'Mengembangkan keterampilan kolaborasi, riset terapan, dan pemecahan masalah mahasiswa.',
  'Mengembangkan media edukasi digital yang interaktif dan dapat diakses secara berkelanjutan.',
  'Melakukan evaluasi berbasis data secara jujur dan transparan.',
];

const TANGIBLE_OUTPUTS = [
  {
    name: 'Poster Edukasi Kampanye (Cetak & Digital)',
    status: 'completed',
    statusText: 'Selesai & Terpasang di 4 Titik',
  },
  {
    name: 'Kampanye Kesadaran Lingkungan di Papan Informasi Kampus',
    status: 'completed',
    statusText: 'Terlaksana pada 4 Papan Informasi',
  },
  {
    name: 'Video Singkat Kampanye Pemilahan Sampah',
    status: 'completed',
    statusText: 'Selesai Dibuat',
  },
  {
    name: 'Platform Edukasi Digital Interaktif (Website EcoCampus)',
    status: 'completed',
    statusText: 'Selesai & Siap Pameran',
  },
  {
    name: 'Game Arcade Edukasi 2D "Catch the Waste"',
    status: 'completed',
    statusText: 'Selesai (3 Level Terbuka + Mode Latihan)',
  },
  {
    name: 'Dashboard Transparansi Data Penelitian (EcoInsights)',
    status: 'completed',
    statusText: 'Selesai (Before N=25 & After N=37)',
  },
  {
    name: 'Draft Artikel Berita Proyek',
    status: 'planned',
    statusText: 'Draft Siap (Menunggu Konfirmasi Publikasi)',
  },
  {
    name: 'Dokumentasi Foto & Evaluasi Pasca-Kegiatan (After Survey)',
    status: 'completed',
    statusText: 'Terlaksana (4 Foto & 37 Respons After)',
  },
];

const INTANGIBLE_OUTCOMES = [
  'Peningkatan keterampilan kerja sama tim, komunikasi, dan manajemen proyek mahasiswa.',
  'Keterlibatan aktif mahasiswa dalam mengamati dan mencari solusi masalah lingkungan sekitar kampus.',
  'Peningkatan kesadaran mengenai pentingnya pemilahan sampah yang bertanggung jawab.',
  'Potensi keterlibatan komunitas kampus yang lebih luas melalui media pembelajaran interaktif.',
  'Dokumentasi inisiatif pembelajaran mahasiswa yang mendukung kegiatan SDGs di lingkungan fakultas/universitas.',
];

const SUSTAINABILITY_PLANS = [
  {
    title: 'Pemeliharaan Sumber Belajar Digital',
    detail:
      'Mempertahankan website EcoCampus sebagai media referensi terbuka yang dapat diakses mahasiswa kapan saja.',
  },
  {
    title: 'Pembaruan Katalog Sampah (EcoFind)',
    detail:
      'Menambahkan item-item sampah spesifik laboratorium dan kegiatan mahasiswa baru ke dalam basis data EcoFind.',
  },
  {
    title: 'Keberlanjutan Kampanye Poster Visual',
    detail:
      'Menjaga keterbacaan poster pada papan informasi dan memperluas jangkauan materi visual secara berkala.',
  },
  {
    title: 'Penyampaian Rekomendasi Berbasis Data',
    detail:
      'Menyampaikan temuan survei (seperti kebutuhan kejelasan label tempat sampah) sebagai masukan konstruktif bagi pengelola fasilitas.',
  },
  {
    title: 'Peluang Kolaborasi Organisasi Mahasiswa',
    detail:
      'Membuka peluang sinergi dengan himpunan mahasiswa atau komunitas lingkungan di masa mendatang.',
  },
  {
    title: 'Pengumpulan Data Evaluasi Lanjutan',
    detail:
      'Melaksanakan evaluasi berkala dengan metode pencocokan responden (matched respondents) dan observasi fisik tempat sampah untuk melengkapi hasil Survei After awal.',
  },
];

export const About: React.FC = () => {
  return (
    <PageLayout pageTitle="Tentang EcoCampus & Kelompok 3">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-eco-soft to-eco-warm pt-10 pb-14 border-b border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-eco-forest border border-eco-leaf/30 shadow-sm">
                Profil Proyek Akademik • {siteConfig.year}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-eco-forest tracking-tight">
                Tentang EcoCampus
              </h1>
              <p className="text-base sm:text-lg text-eco-text/90 leading-relaxed">
                EcoCampus merupakan proyek mahasiswa yang dikembangkan untuk mendukung tujuan pembangunan berkelanjutan melalui gerakan pemilahan sampah di lingkungan kampus.
              </p>
              <p className="text-sm sm:text-base text-eco-muted leading-relaxed">
                Proyek ini menggabungkan penelitian sederhana, edukasi, kampanye lingkungan fisik, teknologi digital, dan pembelajaran interaktif.
              </p>
            </div>

            {/* Academic Metadata Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-eco-card space-y-3">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                  <div className="w-11 h-11 rounded-2xl bg-eco-forest text-eco-lime flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold uppercase text-eco-secondary">
                      Identitas Mata Kuliah
                    </div>
                    <div className="font-extrabold text-eco-forest text-base">
                      {siteConfig.course}
                    </div>
                  </div>
                </div>
                <dl className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-eco-muted font-semibold">Dosen Pengampu:</dt>
                    <dd className="font-extrabold text-eco-forest text-right">
                      {siteConfig.lecturer}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-eco-muted font-semibold">Tim Pengembang:</dt>
                    <dd className="font-extrabold text-eco-forest text-right">
                      {siteConfig.teamName} ({siteConfig.studyProgram})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-eco-muted font-semibold">Departemen:</dt>
                    <dd className="font-bold text-eco-text text-right">DPTEI — FT UNY</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-eco-muted font-semibold">Institusi:</dt>
                    <dd className="font-bold text-eco-text text-right">
                      {siteConfig.institution}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        {/* B. PROJECT OBJECTIVES */}
        <section aria-label="Tujuan Proyek">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-eco-card">
            <SectionHeading
              badge="A & B. Visi & Tujuan"
              title="Tujuan Proyek EcoCampus"
              subtitle="Lima fokus utama pengembangan gerakan pemilahan sampah mahasiswa."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {PROJECT_OBJECTIVES.map((obj, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-eco-warm border border-emerald-900/10 flex items-start gap-3.5"
                >
                  <div className="w-8 h-8 rounded-xl bg-eco-forest text-eco-lime font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </div>
                  <p className="text-sm font-bold text-eco-text leading-relaxed">
                    {obj}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* C. TEAM MEMBERS */}
        <section aria-label="Anggota Kelompok 3" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              badge="C. Tim Pengembang"
              title="Kelompok 3 — Teknologi Informasi FT UNY"
              subtitle="Tujuh mahasiswa yang berkolaborasi dalam observasi, riset, kampanye, dan pengembangan platform EcoCampus."
            />

            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-eco-soft text-eco-forest border border-eco-leaf/30 self-start md:self-auto">
              <ShieldCheck className="w-4 h-4 text-eco-secondary" />
              <span>NIM Disensor untuk Privasi Publik</span>
            </span>
          </div>

          <div className="bg-eco-soft/70 border border-eco-leaf/30 rounded-2xl p-4 sm:p-5 text-xs sm:text-sm text-eco-forest leading-relaxed">
            <strong className="font-extrabold">Prinsip Kolaborasi Tim:</strong>{' '}
            {TEAM_COLLABORATION_NOTE}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEAM_DIVISIONS.map((div) => (
              <div
                key={div.code}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-900/10 shadow-sm space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-eco-forest text-eco-lime text-xs font-extrabold flex items-center justify-center uppercase shrink-0">
                      {div.code}
                    </span>
                    <h3 className="font-extrabold text-eco-forest text-sm">
                      {div.title}
                    </h3>
                  </div>
                  <p className="text-xs text-eco-muted leading-relaxed">
                    {div.summary}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[11px] font-bold text-eco-secondary">
                  {div.members.join(' • ')}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* D. SDG CONNECTION */}
        <section aria-label="Keterkaitan SDGs" className="space-y-8">
          <SectionHeading
            badge="D. Keterkaitan SDGs"
            title="Dukungan terhadap SDG 12 dan SDG 13"
            subtitle="Menghubungkan kebiasaan pemilahan sampah harian mahasiswa dengan agenda pembangunan berkelanjutan."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SDGCard
              number={12}
              badge="Tujuan Utama • SDG 12"
              title="Konsumsi dan Produksi yang Bertanggung Jawab"
              target={siteConfig.sdgs.primary.target}
              description="Pemilahan sampah dari sumbernya mencegah kontaminasi silang antara sisa organik basah dengan material yang masih dapat didaur ulang (seperti botol plastik bersih, kertas, dan kardus)."
              points={[
                'Mengedukasi mahasiswa agar memisahkan material daur ulang dari sampah organik dan residu.',
                'Mendorong pengurangan penggunaan kemasan sekali pakai yang berakhir sebagai sampah residu.',
                'Mendukung Target 12.5 melalui literasi pencegahan, pengurangan, dan pemanfaatan kembali.',
              ]}
              iconPath="/assets/brand/sdg-12.svg"
              accentColor="#BF8B2E"
            />

            <SDGCard
              number={13}
              badge="Tujuan Pendukung • SDG 13"
              title="Penanganan Perubahan Iklim"
              target="Target 13.3: Meningkatkan pendidikan, penumbuhan kesadaran, serta kapasitas manusia terkait perubahan iklim."
              description="EcoCampus berperan sebagai inisiatif penyadaran lingkungan (environmental awareness initiative) bagi mahasiswa agar lebih peduli terhadap dampak pengelolaan sampah di lingkungan kampus."
              points={[
                'Menyediakan media pembelajaran digital dan permainan interaktif yang mudah diakses.',
                'Membangun kesadaran bahwa pengelolaan sampah yang baik merupakan bagian dari aksi peduli lingkungan.',
                'Catatan Kejujuran Akademik: Proyek ini berfokus pada edukasi kesadaran dan tidak mengklaim angka penurunan emisi karbon terukur.',
              ]}
              iconPath="/assets/brand/sdg-13.svg"
              accentColor="#3F7E44"
            />
          </div>
        </section>

        {/* E & F. EXPECTED TANGIBLE OUTPUTS & INTANGIBLE OUTCOMES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* E. Tangible Outputs (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                E. Luaran Nyata (Tangible Outputs)
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-1">
                Status Luaran Proyek EcoCampus
              </h2>
              <p className="text-xs text-eco-muted mt-1">
                Membedakan secara jelas antara luaran yang telah selesai diwujudkan dan luaran yang masih dalam tahap verifikasi/rencana.
              </p>
            </div>

            <div className="space-y-2.5">
              {TANGIBLE_OUTPUTS.map((out) => {
                const isDone = out.status === 'completed';
                return (
                  <div
                    key={out.name}
                    className="p-3.5 rounded-2xl bg-eco-warm border border-emerald-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm font-bold text-eco-text">
                        {out.name}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shrink-0 self-start sm:self-center ${
                        isDone
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {out.statusText}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* F. Expected Intangible Outcomes (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                  F. Manfaat Non-Bendawi (Expected Outcomes)
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-1">
                  Dampak Pembelajaran yang Diharapkan
                </h2>
                <p className="text-xs text-eco-muted mt-1">
                  Disajikan sebagai hasil pembelajaran yang diharapkan (expected outcomes), bukan klaim hasil pengukuran kuantitatif akhir.
                </p>
              </div>

              <ul className="space-y-3">
                {INTANGIBLE_OUTCOMES.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-2xl bg-eco-soft/60 border border-eco-leaf/30 text-xs sm:text-sm text-eco-text flex items-start gap-2.5"
                  >
                    <Sparkles className="w-4 h-4 text-eco-secondary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* G. SUSTAINABILITY PLAN */}
        <section className="bg-eco-forest text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-eco-lime">
              <Leaf className="w-4 h-4" />
              G. Rencana Keberlanjutan (Sustainability Plan)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Potensi Pengembangan EcoCampus ke Depan
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 mt-2 leading-relaxed">
              Berikut merupakan rencana pengembangan jangka panjang yang diusulkan oleh tim (disajikan sebagai rencana masa depan, bukan klaim kemitraan institusional yang telah dikonfirmasi):
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SUSTAINABILITY_PLANS.map((plan, idx) => (
              <div
                key={plan.title}
                className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-eco-lime">
                    Rencana 0{idx + 1}
                  </span>
                  <Target className="w-4 h-4 text-emerald-200" />
                </div>
                <h3 className="font-extrabold text-base text-white">
                  {plan.title}
                </h3>
                <p className="text-xs text-emerald-100/90 leading-relaxed">
                  {plan.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
};
