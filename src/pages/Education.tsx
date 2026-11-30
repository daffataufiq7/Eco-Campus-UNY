import React from 'react';
import {
  AlertCircle,
  XCircle,
  CheckCircle2,
  Sparkles,
  Gamepad2,
  ShieldCheck,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { WASTE_CATEGORY_LIST } from '../config/siteConfig';
import { WasteCategoryCard } from '../components/education/WasteCategoryCard';
import { WasteSearch } from '../components/education/WasteSearch';
import { WasteSortingSteps } from '../components/education/WasteSortingSteps';

const COMMON_MISTAKES = [
  {
    mistake: 'Membuang sisa makanan bersama botol plastik.',
    whyWrong:
      'Sisa makanan dan cairan kuah akan mengotori botol plastik maupun kertas bersih di dalam wadah yang sama sehingga menurunkan peluang daur ulang.',
    correctAlternative:
      'Kosongkan dan tiriskan wadah terlebih dahulu. Buang sisa makanan ke tempat sampah Alami/Organik, lalu masukkan botol plastik bersih ke wadah Daur Ulang.',
  },
  {
    mistake: 'Menganggap semua sampah anorganik atau semua plastik dapat didaur ulang.',
    whyWrong:
      'Kemampuan daur ulang sangat bergantung pada jenis material, kebersihan, dan sistem penerimaan pengolah setempat. Kemasan sachet multilapis atau plastik berminyak sulit diproses di fasilitas daur ulang standar.',
    correctAlternative:
      'Pilah plastik bernilai daur ulang (seperti botol PET dan gelas PP bersih) ke wadah Daur Ulang, sedangkan kemasan multilapis atau plastik kotor dimasukkan ke Sampah Residu.',
  },
  {
    mistake: 'Membuang baterai bekas atau lampu rusak bersama sampah biasa.',
    whyWrong:
      'Baterai dan lampu fluoresen mengandung komponen kimia/logam berat serta berisiko memicu percikan api atau pecah saat sampah dipadatkan.',
    correctAlternative:
      'Simpan secara terpisah dan serahkan ke titik pengumpulan Sampah Khusus / limbah elektronik (e-waste) yang tersedia.',
  },
  {
    mistake: 'Mengabaikan kondisi kebersihan dan label tempat sampah di lokasi.',
    whyWrong:
      'Membuang sampah tanpa membaca label membuat tempat sampah terpilah menjadi tercampur kembali hanya karena satu lemparan yang salah.',
    correctAlternative:
      'Luangkan 3 detik untuk membaca label pada tempat sampah kampus sebelum membuang sampahmu.',
  },
];

const SORTING_BENEFITS = [
  {
    title: 'Menjaga Kebersihan Kampus',
    description:
      'Lingkungan belajar, taman diskusi, dan kantin kampus menjadi lebih rapi, nyaman, serta bebas dari bau sampah basah yang bercampur.',
  },
  {
    title: 'Mempermudah Pengelolaan Sampah',
    description:
      'Membantu petugas kebersihan kampus dalam menangani, mengangkut, dan menyalurkan sampah sesuai jalurnya secara lebih aman.',
  },
  {
    title: 'Mengurangi Pencampuran Material',
    description:
      'Mencegah kertas, kardus, dan botol bersih rusak atau terkontaminasi oleh sisa makanan maupun cairan organik.',
  },
  {
    title: 'Mendukung Pemanfaatan Kembali Material',
    description:
      'Material daur ulang yang terkumpul bersih memiliki peluang jauh lebih tinggi untuk diterima oleh bank sampah atau mitra pengolah.',
  },
  {
    title: 'Mendorong Kebiasaan Konsumsi Bertanggung Jawab',
    description:
      'Saat terbiasa memilah, mahasiswa menjadi lebih sadar terhadap jenis kemasan yang dikonsumsi sehari-hari selaras dengan SDG 12.',
  },
];

export const Education: React.FC = () => {
  return (
    <PageLayout pageTitle="Edukasi & EcoFind (Kenali Sampahmu)">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-eco-soft to-eco-warm pt-10 pb-14 border-b border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-eco-forest border border-eco-leaf/30 shadow-sm">
              EcoLearn &amp; EcoFind • Modul Edukasi
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-eco-forest tracking-tight mt-3">
              Kenali Sampahmu
            </h1>
            <p className="text-base sm:text-lg text-eco-muted mt-3 leading-relaxed">
              Pelajari jenis sampah, cara pemilahan, dan langkah sederhana menjaga lingkungan kampus.
            </p>
          </div>

          {/* Visible Educational Accuracy Note */}
          <div className="mt-8 bg-white rounded-2xl p-4 sm:p-5 border-l-4 border-l-eco-forest border border-emerald-900/10 shadow-sm flex items-start gap-3.5">
            <AlertCircle className="w-5 h-5 text-eco-forest shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-eco-text leading-relaxed space-y-1">
              <p className="font-bold text-eco-forest">
                Kategori dan cara penanganan merupakan panduan edukasi. Selalu ikuti label serta ketentuan pengelolaan sampah yang tersedia di lingkungan kampus.
              </p>
              <p className="text-eco-muted">
                <strong>Catatan Akurasi:</strong> Tidak semua sampah nonorganik dapat didaur ulang—kemampuan daur ulang bergantung pada kondisi kebersihan material dan sistem pengumpulan setempat. Selain itu, masker sekali pakai harian atau pecahan kaca biasa bukan otomatis limbah bahan kimia berbahaya (B3), namun pecahan kaca wajib dibungkus kardus tebal berlabel agar tidak melukai petugas kebersihan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION A — WASTE CATEGORY EDUCATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <SectionHeading
          badge="A. Klasifikasi Sampah"
          title="Empat Kategori Pemilahan Sampah"
          subtitle="Pahami perbedaan karakteristik, contoh, dan cara penanganan masing-masing kategori berikut."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          {WASTE_CATEGORY_LIST.map((category) => (
            <WasteCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* SECTION B — ECOFIND WASTE SEARCH */}
      <section className="bg-eco-soft/60 py-14 sm:py-20 border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <WasteSearch />
        </div>
      </section>

      {/* SECTION C — THREE SIMPLE STEPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <SectionHeading
          badge="C. Panduan Praktis"
          title="Tiga Langkah Sederhana: Kenali • Pilah • Buang"
          subtitle="Membangun kebiasaan memilah sampah di kampus dimulai dari tiga langkah singkat setiap kali selesai beraktivitas."
          align="center"
        />
        <div className="mt-10">
          <WasteSortingSteps />
        </div>
      </section>

      {/* SECTION D — COMMON MISTAKES */}
      <section className="bg-white py-14 sm:py-20 border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="D. Kesalahan Umum & Solusi"
            title="Kesalahan Pemilahan yang Sering Terjadi"
            subtitle="Hindari kebiasaan berikut agar upaya pemilahan sampah di lingkungan kampus berjalan efektif."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {COMMON_MISTAKES.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-emerald-900/10 bg-eco-warm p-6 space-y-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0 mt-0.5">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-700">
                      Kesalahan Umum #{idx + 1}
                    </span>
                    <h3 className="font-extrabold text-eco-text text-base mt-0.5">
                      {item.mistake}
                    </h3>
                    <p className="text-xs text-eco-muted mt-1 leading-relaxed">
                      {item.whyWrong}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-eco-soft border border-eco-leaf/30 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-eco-organic shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-eco-forest">
                    <span className="font-extrabold block mb-0.5">
                      Alternatif yang Benar:
                    </span>
                    <p className="leading-relaxed">{item.correctAlternative}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E — BENEFITS OF WASTE SORTING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <SectionHeading
          badge="E. Manfaat Nyata"
          title="Mengapa Memilah Sampah Itu Penting?"
          subtitle="Manfaat langsung dari kebiasaan memilah sampah sejak dari sumbernya di lingkungan kampus."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-10">
          {SORTING_BENEFITS.map((benefit, index) => (
            <div
              key={benefit.title}
              className="bg-white rounded-2xl p-5 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-eco-soft text-eco-forest flex items-center justify-center font-extrabold text-sm mb-3.5 border border-eco-leaf/25">
                  <ShieldCheck className="w-5 h-5 text-eco-secondary" />
                </div>
                <h3 className="font-extrabold text-eco-forest text-base leading-snug">
                  {benefit.title}
                </h3>
                <p className="text-xs text-eco-muted mt-2 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-bold text-eco-secondary">
                Manfaat #{index + 1}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION F — CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="bg-eco-forest rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-white/15 text-eco-lime">
              <Sparkles className="w-3.5 h-3.5" />
              Uji Pemahamanmu Sekarang
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Sudah siap menguji kemampuanmu?
            </h2>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Praktikkan pengetahuan pemilahan sampah yang baru kamu pelajari dalam permainan arcade interaktif Catch the Waste!
            </p>
            <div className="pt-3">
              <Button
                to="/game"
                variant="lime"
                size="lg"
                icon={<Gamepad2 className="w-5 h-5" />}
                iconPosition="left"
              >
                Mainkan Catch the Waste
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};
