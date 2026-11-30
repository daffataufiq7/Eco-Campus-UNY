<div align="center">

<img src="public/assets/brand/ecocampus-logo.svg" alt="EcoCampus Logo" width="84" height="84" />

# 🌿 EcoCampus — Interactive Waste Education Platform

**EcoCampus: Gerakan Pemilahan Sampah Mahasiswa**  
*“Pilah Sampahmu, Jagalah Lingkungan Kampusmu.”*

[![SDG 12](https://img.shields.io/badge/SDG%2012-Konsumsi%20%26%20Produksi%20Bertanggung%20Jawab-BF8B2E?style=for-the-badge)](https://sdgs.un.org/goals/goal12)
[![SDG 13](https://img.shields.io/badge/SDG%2013-Penanganan%20Perubahan%20Iklim-3F7E44?style=for-the-badge)](https://sdgs.un.org/goals/goal13)
[![UNY](https://img.shields.io/badge/FT%20UNY-Teknologi%20Informasi%20(DPTEI)-14532D?style=for-the-badge)](https://ft.uny.ac.id)
[![Year](https://img.shields.io/badge/Kelompok%203-2026-84CC16?style=for-the-badge)](#tim-pengembang--kelompok-3)

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![HTML5 Canvas](https://img.shields.io/badge/2D_Arcade_Engine-HTML5_Canvas-35874A?style=flat-square&logo=html5&logoColor=white)](#4-ecogame--catch-the-waste-game)
[![Live Demo](https://img.shields.io/badge/Live_Website-eco--campus--uny.vercel.app-14532D?style=flat-square&logo=vercel&logoColor=white)](https://eco-campus-uny.vercel.app/)

<br />

<img src="public/assets/illustrations/hero-campus.jpg" alt="Ilustrasi Kampus Hijau Fakultas Teknik UNY — EcoCampus" width="88%" />

<p align="center">
  <b>Kenali • Pilah • Buang</b><br/>
  Platform edukasi digital interaktif yang mengintegrasikan hasil riset mahasiswa, mesin pencari jenis sampah (<b>EcoFind</b>), dokumentasi kampanye lapangan, dan permainan arcade 2D (<b>Catch the Waste</b>).
</p>

</div>

---

## 📌 Daftar Isi

1. [Latar Belakang & Temuan Riset](#-latar-belakang--temuan-riset)
2. [Fitur Utama Ekosistem EcoCampus](#-fitur-utama-ekosistem-ecocampus)
3. [Pratinjau Antarmuka & Kampanye](#-pratinjau-antarmuka--kampanye)
4. [Arsitektur Proyek & Teknologi](#-arsitektur-proyek--teknologi)
5. [Panduan Instalasi & Menjalankan Lokal](#-panduan-instalasi--menjalankan-lokal)
6. [Panduan Kustomisasi & Konfigurasi Data](#-panduan-kustomisasi--konfigurasi-data)
7. [Tim Pengembang — Kelompok 3](#-tim-pengembang--kelompok-3)

---

## 🔍 Latar Belakang & Temuan Riset

> ### *"Sudah Tahu, tetapi Belum Terbiasa."*

Melalui survei eksploratif yang dilaksanakan oleh **Kelompok 3 Teknologi Informasi FT UNY** pada periode **30 Oktober – 2 November 2026** terhadap aktivitas pemilahan sampah di lingkungan kampus (Taman Media DPTEI, Kantin Jawara, dan Sekitar Gedung LPTK), ditemukan kesenjangan nyata antara **pengetahuan dasar** dan **kebiasaan memilah**:

| Indikator Survei Awal (*Before Survey*) | Hasil Terukur | Cakupan & Keterangan Metodologi |
| :--- | :---: | :--- |
| **Total Respons Terkumpul** | **31 Respons** | Total formulir masuk (mencakup pengisian berulang) |
| **Respons pada Titik Lokasi Proyek** | **25 Respons** | Basis analisis grafik (mencakup **21 individu unik**) |
| **Skor Pengetahuan Identifikasi Dasar** | **99%** | **99 dari 100** jawaban benar (4 soal dasar × 25 respons) |
| **Kebiasaan Membuang Sampah ke Tempatnya** | **84%** | **21 dari 25** respons melaporkan *Sering* atau *Selalu* |
| **Kebiasaan Memilah Sampah sesuai Kategori** | **44%** | Baru **11 dari 25** respons (*3 Selalu* + *8 Sering*) |

**Kendala Utama yang Dilaporkan Mahasiswa:**
1. **Label tempat sampah kurang jelas atau pudar** (`36%` — 9/25 respons)
2. **Tempat sampah sulit ditemukan atau terlalu jauh** (`24%` — 6/25 respons)
3. **Tempat sampah sudah penuh** (`16%` — 4/25 respons)

Berangkat dari data tersebut, **EcoCampus** hadir menggabungkan **kampanye fisik** (pemasangan poster edukasi pada 3 papan informasi kampus pada **23 November 2026** dan video kampanye singkat) dengan **platform pembelajaran digital interaktif**.

---

## ✨ Fitur Utama Ekosistem EcoCampus

### 1. 🏠 Beranda Interaktif (`/`)
- **Interactive EcoCampus Backdrop:** Latar belakang botanikal dengan efek *parallax* daun melayang, *cursor eco-glow*, dan *click eco-ripple* yang ramah performa serta mendukung `prefers-reduced-motion`.
- **Interactive Hero Waste Bin Explorer:** Widget interaktif di bawah ilustrasi gedung Fakultas Teknik UNY untuk mengecek contoh sampah tiap kategori secara instan.
- **Mode Pameran (*Exhibition Quick Access*):** Pintasan satu klik di bilah navigasi untuk demonstrasi langsung di depan dosen dan pengunjung pameran.

### 2. 📚 EcoLearn & Mesin Pencari EcoFind (`/edukasi`)
- **4 Kategori Sistem Edukasi:**
  - 🟢 **Sampah Alami / Organik** (`#35874A`) — Sisa makanan, kulit buah, daun kering, ranting kecil.
  - 🟡 **Sampah Daur Ulang** (`#D8A01C`) — Botol plastik bersih (PET), kaleng aluminium, kardus kering, kertas HVS bersih.
  - 🔴 **Sampah Khusus** (`#C44747`) — Baterai bekas, lampu fluoresen, limbah elektronik (*e-waste*), komponen PCB praktikum.
  - ⚫ **Sampah Residu** (`#64727B`) — Tisu kotor, kemasan sachet multilapis, styrofoam berminyak, popok sekali pakai *(perluasan edukasi dari 3 kategori poster kampanye)*.
- **EcoFind (42 Item Sampah Kampus):** Pencarian *real-time* tanpa ketergantungan API eksternal, dilengkapi *search aliases*, *suggested search chips*, filter kategori, serta catatan akurasi daur ulang (mis. penanganan aman pecahan kaca dengan kardus tebal & klarifikasi masker harian).

### 3. 📊 EcoInsights — Dashboard Transparansi Riset (`/data`)
- Visualisasi data interaktif menggunakan **Recharts** (Donut Chart Kebiasaan Memilah, Horizontal Bar Chart Lokasi & Kendala, Perbandingan Membuang vs Memilah `84% vs 44%`, Prioritas Perbaikan, dan Rincian Skor Pengetahuan `99/100`).
- **3 Tab Evaluasi Jujur:** `Survei Before`, `Survei After` (menampilkan status transparan tanpa data *dummy*), dan `Perbandingan`.
- **Metodologi & Keterbatasan:** Penjelasan transparan mengenai *non-random sampling*, pengisian berulang, perilaku *self-reported*, dan perlindungan privasi responden.

### 4. 🎮 EcoGame — *Catch the Waste* (`/game`)
Permainan arcade edukasi 2D penuh yang dibangun dengan **HTML5 Canvas 2D** dan loop fisika `requestAnimationFrame` berbasis *delta-time*:
- **3 Level Lingkungan Kampus:**
  - **Level 1 — Green Beginner** (*Inspirasi: Taman Media DPTEI*) • 60 detik • Organik & Daur Ulang.
  - **Level 2 — Waste Explorer** (*Inspirasi: Kantin Jawara*) • 60 detik • Organik, Daur Ulang & Residu.
  - **Level 3 — EcoCampus Hero** (*Inspirasi: Lingkungan Gedung LPTK*) • 75 detik • Keempat kategori termasuk Sampah Khusus.
- **3 Mode Permainan:**
  - 🏆 **Mode Arcade Normal:** Buka level berikutnya dengan akurasi klasifikasi `≥ 60%` dan sisa nyawa `≥ 1`.
  - 📖 **Mode Latihan (*Practice Mode*):** Belajar tanpa pengurangan nyawa dengan semua level terbuka.
  - ⚡ **Mode Demo Pameran (*30 Detik*):** Mode kilat 30 detik khusus demonstrasi pameran proyek.
- **Kontrol Multi-Perangkat:** Keyboard (`A/D` atau `◀/▶`, angka `1–4` untuk ganti kategori tempat sampah, `Esc/P` jeda) serta layar sentuh (*drag* langsung pada tempat sampah & tombol sentuh besar).
- **Sistem Combo, Audio & Ulasan Kesalahan:** Combo `x1.5` (3 berturut-turut) dan `x2.0` (5 berturut-turut), efek suara synthesizer **Web Audio API**, 5 lencana pencapaian (*Achievements*), penyimpanan lokal (`localStorage`), dan kartu evaluasi **"Pelajari Kesalahanmu"** di akhir permainan.

### 5. 📸 EcoCampus Photo Booth v2.0 (`/game/photobooth`)
Souvenir digital interaktif pameran proyek berbasis kamera browser (`navigator.mediaDevices.getUserMedia`) yang seluruh pemrosesannya berjalan **100% lokal di perangkat pengguna** (tanpa unggah ke server):
- **3 Pilihan Template Frame Ultra-HD (`724 × 2172 px` → Output `1448 × 4344 px`):**
  1. **FT UNY Classic:** Ilustrasi Gedung Fakultas Teknik UNY & 4 tempat sampah terpilah.
  2. **Eco Explorer:** Nuansa hijau segar dengan stiker kamera, simbol daur ulang, dan tunas bumi.
  3. **Campaign Notes:** Dilengkapi stiker catatan pesan kampanye (*"Kampus Bersih, Mahasiswa Peduli!"*, *"Pilah Sampah, Jaga Lingkungan!"*).
- **Sesi 3 Pose Otomatis & Kualitas Kamera Studio:** Mendukung timer otomatis (`3 dtk`, `5 dtk`, `10 dtk`), tangkapan *Lossless PNG*, resolusi sensor 2K/1080p dengan *continuous autofocus*, serta algoritma *Studio Clarity Unsharp-Mask Enhancer*.
- **5 Filter Warna Real-Time & Review Pose:** Filter `Normal`, `Warm`, `Vintage`, `Black & White`, dan `Soft Green`, fitur *Mirror*, *Retake* per foto, atur *Zoom/Pan*, unduh PNG HD / JPEG, serta *Web Share API*.

### 6. 📢 EcoCampaign — Aksi Nyata & Dokumentasi (`/kampanye`)
- **Pemutar Video Kampanye 16:9** dengan dukungan file MP4 lokal maupun sematan YouTube.
- **Poster Kampanye Asli** dengan fitur *Lightbox* layar penuh, unduh gambar, dan bagikan tautan.
- **3 Dokumentasi Pemasangan Papan Informasi Kampus (23 November 2026):**
  1. Papan Informasi Area **Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI)**
  2. Papan Informasi Area **Departemen Pendidikan Teknik Sipil dan Perencanaan (DPTSP)**
  3. Papan Informasi Area **Taman Media Fakultas Teknik UNY**
- **Linimasa 5 Fase Proyek** & **Draft Berita Proyek**.

---

## 🖼️ Pratinjau Antarmuka & Kampanye

<div align="center">

| Referensi Desain Dashboard EcoCampus | Poster Kampanye Cetak EcoCampus |
| :---: | :---: |
| <img src="public/assets/campaign/design-showcase.png" alt="EcoCampus Dashboard Showcase" width="460" /> | <img src="public/assets/campaign/poster-ecocampus.jpg" alt="Poster Kampanye EcoCampus" width="240" /> |

</div>

### Dokumentasi Implementasi Papan Informasi Kampus (23 November 2026)

<div align="center">

| Titik 1 — Area DPTEI FT UNY | Titik 2 — Area DPTSP FT UNY | Titik 3 — Taman Media FT UNY |
| :---: | :---: | :---: |
| <img src="public/assets/campaign/dokumentasi-1.jpg" alt="Dokumentasi DPTEI" width="250" /> | <img src="public/assets/campaign/dokumentasi-2.jpg" alt="Dokumentasi DPTSP" width="250" /> | <img src="public/assets/campaign/dokumentasi-3.jpg" alt="Dokumentasi Taman Media FT UNY" width="250" /> |

</div>

---

## 🏗️ Arsitektur Proyek & Teknologi

```text
Eco campus/
├── public/
│   └── assets/
│       ├── brand/            # Logo EcoCampus, SDG 12 & SDG 13
│       ├── campaign/         # Poster asli, foto dokumentasi 1-3, video & thumbnail
│       ├── illustrations/    # Ilustrasi gedung FT UNY & 4 ikon kategori sampah
│       └── game/
│           ├── achievements/ # 5 lencana SVG original
│           ├── backgrounds/  # 3 latar level kampus (Taman Media, Kantin, LPTK)
│           ├── bins/         # 4 sprite tempat sampah terpilah
│           └── sprites/      # 14 sprite objek sampah original
├── src/
│   ├── components/
│   │   ├── about/            # TeamCard (NIM tersensor), SDGCard
│   │   ├── campaign/         # CampaignVideo, PosterViewer, DocumentationGallery, ProjectTimeline
│   │   ├── common/           # Button, SectionHeading, StatCard, EmptyState, ImageLightbox
│   │   ├── education/        # WasteCategoryCard, WasteSearch (EcoFind), WasteResultCard
│   │   ├── game/             # GameLobby, GameCanvas, GameHUD, GameControls, GameResult
│   │   ├── layout/           # Navbar (+ Mode Pameran), Footer, PageLayout, EcoInteractiveBackground
│   │   └── research/         # SurveyOverview, SortingHabitsChart, WasteObstaclesChart, dll.
│   ├── config/
│   │   ├── siteConfig.ts     # Metadata akademik, warna kategori, URL survei & aset
│   │   └── gameConfig.ts     # Parameter fisika game, skor, combo & konfigurasi 3 level
│   ├── data/
│   │   ├── wasteItems.ts     # Basis data 42 item sampah untuk pencarian EcoFind
│   │   ├── gameItems.ts      # Objek sampah untuk game Catch the Waste
│   │   ├── surveyBefore.ts   # Data agregat resmi Survei Awal (N=31 / 25 respons titik proyek)
│   │   ├── surveyAfter.ts    # Struktur data Survei Evaluasi Pasca-Kegiatan
│   │   ├── campaignActivities.ts # Data 3 titik dokumentasi, timeline & draft berita
│   │   └── teamMembers.ts    # Data 7 anggota Kelompok 3 TI UNY
│   ├── game/                 # Engine 2D, collision, spawning, scoring, achievements, Web Audio API
│   ├── hooks/                # useGame, useKeyboardControls, useLocalStorage, useReducedMotion
│   ├── pages/                # Home, Education, Research, Game, Campaign, About, NotFound
│   └── utils/                # Formatters, versioned LocalStorage, accessibility helpers
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Panduan Instalasi & Menjalankan Lokal

Pastikan **Node.js** (versi 18 atau lebih baru) dan **npm** telah terpasang.

```bash
# 1. Clone repositori ini
git clone https://github.com/daffataufiq7/Eco-Campus-UNY.git
cd Eco-Campus-UNY

# 2. Pasang seluruh dependensi
npm install

# 3. Jalankan server pengembangan (Development Server)
npm run dev
```

Buka **`http://localhost:5173/`** di browser Anda.

### Perintah Build & Pemeriksaan Kualitas

```bash
# Periksa validitas tipe TypeScript
npm run typecheck

# Bangun bundel produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## ⚙️ Panduan Kustomisasi & Konfigurasi Data

Seluruh data riset dan aset media dipisahkan dari komponen visual agar mudah diperbarui oleh tim:

1. **Menambahkan Video Kampanye MP4 / YouTube:**
   - Letakkan file video di `public/assets/campaign/video-kampanye.mp4`, **atau**
   - Isi `campaignVideoYoutubeUrl` pada `src/config/siteConfig.ts`.
2. **Menambahkan Tautan & Data Survei Evaluasi (*After Survey*):**
   - Isi tautan Google Form baru pada `surveys.afterUrl` di `src/config/siteConfig.ts`.
   - Setelah data evaluasi dianalisis, ubah `isAvailable: true` dan masukkan nilai agregat pada `src/data/surveyAfter.ts`.
3. **Menambah Katalog Sampah EcoFind:**
   - Tambahkan objek item baru ke dalam array `WASTE_ITEMS` di `src/data/wasteItems.ts`.
4. **Menyesuaikan Kecepatan & Tingkat Kesulitan Game:**
   - Ubah `baseFallSpeed`, `spawnIntervalMinMs`, atau `durationSeconds` di `src/config/gameConfig.ts`.

---

## 👥 Tim Pengembang — Kelompok 3

**Program Studi Teknologi Informasi**  
Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI)  
Fakultas Teknik — Universitas Negeri Yogyakarta (2026)  
**Mata Kuliah:** Pendidikan dan Pembangunan Berkelanjutan  
**Dosen Pengampu:** Dr. Dra. Umi Rochayati, M.T.

| No | Nama Mahasiswa | NIM (Disensor Publik) | Peran dalam Proyek |
| :-: | :--- | :---: | :--- |
| 1 | **Daffa Taufiqurahman** | `2405113••••` | Tim Pengembang & Riset EcoCampus |
| 2 | **Pramudya Tien Meylandri** | `2405113••••` | Tim Pengembang & Kampanye EcoCampus |
| 3 | **Mitchel Artica** | `2405113••••` | Tim Pengembang & Media Edukasi |
| 4 | **Mukti Risq Syahphoan** | `2405113••••` | Tim Pengembang & Observasi Lapangan |
| 5 | **Angga Baihaki Yudistira** | `2405113••••` | Tim Pengembang & Dokumentasi Proyek |
| 6 | **Aditya Danu Marizta** | `2405113••••` | Tim Pengembang & Desain Kampanye |
| 7 | **Vivien Silvany Ramadhani** | `2405113••••` | Tim Pengembang & Evaluasi Data |

---

<div align="center">
  <sub>
    <b>Pernyataan Akademik:</b> EcoCampus merupakan proyek akademik yang dikembangkan oleh mahasiswa Kelompok 3 Teknologi Informasi FT UNY untuk tujuan pembelajaran dan kampanye kesadaran lingkungan (SDG 12 & SDG 13), bukan layanan operasional resmi institusi Universitas Negeri Yogyakarta.
  </sub>
  <br /><br />
  <b>© 2026 EcoCampus — Kelompok 3 Teknologi Informasi FT UNY</b>
</div>
