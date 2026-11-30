# EcoCampus — Interactive Waste Education Platform

**Judul Proyek Akademik:** EcoCampus: Gerakan Pemilahan Sampah Mahasiswa  
**Slogan Utama:** *"Pilah Sampahmu, Jagalah Lingkungan Kampusmu."*  
**Tagline:** Kenali • Pilah • Buang  
**Tim Pengembang:** Kelompok 3 — Program Studi Teknologi Informasi, Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI), Fakultas Teknik, Universitas Negeri Yogyakarta (UNY)  
**Mata Kuliah:** Pendidikan dan Pembangunan Berkelanjutan (2026)  
**Dosen Pengampu:** Dr. Dra. Umi Rochayati, M.T.  
**Fokus SDGs:** SDG 12 (*Konsumsi dan Produksi yang Bertanggung Jawab*, Target 12.5) & SDG 13 (*Penanganan Perubahan Iklim*, Target 13.3)

---

## 1. Gambaran Umum Proyek

**EcoCampus** adalah platform edukasi pemilahan sampah interaktif berbasis web yang mengintegrasikan:
1. **Beranda (Home):** Pengenalan masalah ("Sudah Tahu, tetapi Belum Terbiasa": 99% skor pengetahuan dasar vs 44% kebiasaan memilah), ringkasan 4 kategori sampah, dan tautan cepat.
2. **EcoLearn & EcoFind (`/edukasi`):** Panduan 4 kategori sampah (Alami/Organik, Daur Ulang, Khusus, dan Residu), langkah *Kenali • Pilah • Buang*, kesalahan umum, serta mesin pencari real-time **EcoFind** dengan **42 item sampah kampus**.
3. **EcoInsights (`/data`):** Dashboard transparansi riset mahasiswa yang menyajikan data survei asli (periode 30 Oktober – 2 November 2026: 31 respons terkumpul, 25 respons pada titik proyek / 21 individu unik), grafik Recharts interaktif, tab *Survei Before / Survei After / Perbandingan*, serta catatan metodologi dan keterbatasan.
4. **EcoGame — Catch the Waste (`/game`):** Permainan arcade edukasi 2D berbasis HTML5 Canvas (`requestAnimationFrame` dengan *delta-time*), kontrol keyboard (`A/D`, `Panah`, `1-4`, `Esc/P`) dan layar sentuh (*drag* langsung & tombol besar), sistem combo (`x1.5`, `x2.0`), 3 level lingkungan kampus, **Mode Latihan**, **Mode Demo Pameran 30 Detik**, efek suara Web Audio API, 5 lencana pencapaian (*achievements*), penyimpanan lokal (`localStorage`), dan ulasan kesalahan *"Pelajari Kesalahanmu"*.
5. **EcoCampaign (`/kampanye`):** Pemutar video kampanye 16:9, penampil poster kampanye dengan *lightbox* layar penuh & tombol unduh, 3 kartu dokumentasi pemasangan papan informasi kampus, linimasa 5 fase proyek, dan *Draft Berita Proyek*.
6. **Tentang EcoCampus (`/tentang`):** Profil proyek, 7 kartu anggota Kelompok 3 (dengan tombol privasi tampil/sembunyikan NIM lengkap), keterkaitan SDG 12 & SDG 13, luaran nyata vs rencana, dan rencana keberlanjutan.

---

## 2. Cara Instalasi & Menjalankan Aplikasi

Pastikan **Node.js** (versi 18+) dan **npm** telah terpasang di komputer Anda.

```bash
# 1. Pasang seluruh dependensi
npm install

# 2. Jalankan server pengembangan lokal (Development Server)
npm run dev

# 3. Periksa tipe TypeScript
npm run typecheck

# 4. Bangun bundel produksi (Production Build)
npm run build

# 5. Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## 3. Panduan Penggantian Aset Kampanye Asli

Seluruh konfigurasi path aset dikelola secara terpusat di **`src/config/siteConfig.ts`** dan **`src/data/campaignActivities.ts`**.

### A. Mengganti Video Kampanye
- **File MP4 Lokal:** Salin video MP4 kelompok Anda ke:
  `public/assets/campaign/video-kampanye.mp4`
- **Atau Menggunakan YouTube:** Buka `src/config/siteConfig.ts` dan ubah:
  ```ts
  campaignVideoYoutubeUrl: 'https://www.youtube.com/embed/ID_VIDEO_ANDA',
  ```
- Jika file MP4 lokal belum ada, komponen `CampaignVideo` secara otomatis menampilkan pratinjau *graceful placeholder* dengan petunjuk penempatan file.

### B. Mengganti Poster Kampanye Asli (PNG/JPG)
- Saat ini aplikasi menyertakan poster vektor tajam di `public/assets/campaign/poster-ecocampus.svg`.
- Jika ingin menggunakan file PNG/JPG ekspor asli tim, simpan file di `public/assets/campaign/poster-ecocampus.png`, lalu ubah `posterImage` di `src/config/siteConfig.ts`:
  ```ts
  posterImage: '/assets/campaign/poster-ecocampus.png',
  ```

### C. Menambahkan Foto & Nama Terverifikasi 3 Titik Pemasangan Poster
1. Simpan ketiga foto dokumentasi asli ke:
   - `public/assets/campaign/dokumentasi-1.jpg`
   - `public/assets/campaign/dokumentasi-2.jpg`
   - `public/assets/campaign/dokumentasi-3.jpg`
2. Buka **`src/data/campaignActivities.ts`**, lalu pada `INSTALLATION_DOCS` ubah setiap item:
   ```ts
   verifiedLocationName: 'Papan Informasi Gedung ... (Nama Terverifikasi)',
   installationDate: 'November 2026', // Isi tanggal asli pemasangan
   isPhotoAvailable: true,
   ```

---

## 4. Panduan Pembaruan Data Survei & Kuesioner Evaluasi (After Survey)

- **Memperbarui Data Survei Before (Jika Sudah Dide-duplikasi):**  
  Edit nilai agregat pada **`src/data/surveyBefore.ts`**. Seluruh grafik Recharts dan kartu metrik akan menyesuaikan secara otomatis.
- **Menambahkan Tautan Google Form Survei After:**  
  Buka **`src/config/siteConfig.ts`** dan isi:
  ```ts
  surveys: {
    beforeUrl: 'https://forms.gle/Aub2oxuyTvAUwhLQ9',
    afterUrl: 'https://forms.gle/TAUTAN_EVALUASI_ANDA',
    surveyPeriod: '30 Oktober – 2 November 2026',
  }
  ```
- **Menampilkan Hasil Survei After:**  
  Setelah data evaluasi pasca-kegiatan terkumpul, buka **`src/data/surveyAfter.ts`**, ubah `isAvailable: true`, dan isi objek `metrics`.

---

## 5. Panduan Kustomisasi Basis Data Sampah, Game & Tim

- **Menambah/Mengubah Item Pencarian Sampah (EcoFind):**  
  Edit array `WASTE_ITEMS` di **`src/data/wasteItems.ts`**.
- **Menyesuaikan Tingkat Kesulitan Game (Kecepatan Jatuh, Interval Spawn, Durasi):**  
  Edit `GAME_CONFIG` dan `GAME_LEVELS` di **`src/config/gameConfig.ts`**.
- **Mengubah Deskripsi Peran Anggota Kelompok 3 atau Foto Profil:**  
  Edit `TEAM_MEMBERS` di **`src/data/teamMembers.ts`**. Untuk menampilkan NIM lengkap secara default, ubah `showFullStudentIdsByDefault: true` di **`src/config/siteConfig.ts`**.

---

## 6. Persiapan Mode Pameran (Exhibition Mode) & Deployment

1. **Tombol "Mode Pameran" di Navbar:**  
   Di pojok kanan atas bilah navigasi terdapat tombol **Mode Pameran** yang membuka pintasan cepat ke:
   - **Demo Cepat Game (30 Detik)** (`/game?mode=demo`) dengan seluruh level terbuka.
   - **Dashboard Riset (EcoInsights)** (`/data`).
   - **Poster Kampanye Asli** (`/kampanye#poster-asli`).
   - **Video Kampanye & Dokumentasi** (`/kampanye#video-kampanye`).
2. **Cara Deploy ke Vercel / Netlify:**
   - Jalankan `npm run build` untuk memastikan folder `dist/` terbangun tanpa error.
   - Unggah repositori ke GitHub lalu hubungkan ke **Vercel** atau **Netlify** dengan:
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
3. **Cara Membuat QR Code Pameran:**
   - Setelah mendapatkan URL publik resmi (mis. `https://ecocampus-uny.vercel.app`), masukkan URL tersebut ke generator QR code untuk dicetak pada meja pameran kelompok.
