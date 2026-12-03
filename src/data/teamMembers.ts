export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  nimFull: string;
  nimMasked: string;
  division: string;
  roleTitle: string;
  jobdesk: string;
  academicInfo: string;
  avatarColor: string;
  photoUrl: string | null;
}

export interface TeamDivisionOverview {
  code: string;
  title: string;
  summary: string;
  members: string[];
}

export const TEAM_COLLABORATION_NOTE =
  'Pembagian peran dan tanggung jawab ditetapkan berdasarkan kesepakatan kelompok dengan mempertimbangkan kemampuan masing-masing anggota. Seluruh anggota juga terlibat dalam pengembangan platform EcoCampus, pelaksanaan kegiatan kampanye, serta penyelesaian laporan dan persiapan presentasi proyek.';

export const TEAM_DIVISIONS: TeamDivisionOverview[] = [
  {
    code: 'a',
    title: 'Pemimpin Proyek',
    summary:
      'Mengoordinasikan pembagian tugas, memastikan kegiatan berjalan sesuai jadwal, memantau progres setiap anggota, serta mengintegrasikan seluruh hasil kegiatan.',
    members: ['Angga Baihaki Yudistira'],
  },
  {
    code: 'b',
    title: 'Tim Riset',
    summary:
      'Mengumpulkan data, melakukan analisis, dan mengevaluasi hasil pelaksanaan proyek (observasi lapangan, penyusunan kuesioner before–after, pengolahan data, dan grafik evaluasi).',
    members: ['Daffa Taufiqurahman', 'Mitchel Artica'],
  },
  {
    code: 'c',
    title: 'Tim Kreatif / Desain',
    summary:
      'Mengembangkan materi kampanye, media edukasi, dan prototipe proyek (desain poster, infografis, materi edukasi, dokumentasi foto/video, serta materi publikasi).',
    members: ['Aditya Danu Marizta', 'Pramudya Tien Meylandri'],
  },
  {
    code: 'd',
    title: 'Penghubung Komunitas',
    summary:
      'Menjalin komunikasi dengan mitra dan komunitas sasaran serta mendukung kelancaran pelaksanaan kegiatan (koordinasi pengelola lokasi & kebutuhan teknis kegiatan).',
    members: ['Vivien Silvany Ramadhani', 'Mukti Risq Syahphoan'],
  },
];

/**
 * Daftar Anggota Kelompok 3 — Teknologi Informasi UNY
 * Catatan Privasi: Pada tampilan publik, NIM lengkap selalu disensor (nimMasked).
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'angga',
    name: 'Angga Baihaki Yudistira',
    initials: 'AB',
    nimFull: '24051130093',
    nimMasked: '2405113••••',
    division: 'Pemimpin Proyek',
    roleTitle: 'Pemimpin Proyek & Koordinator Pelaksanaan Kegiatan',
    jobdesk:
      'Mengoordinasikan pembagian tugas, memastikan kegiatan berjalan sesuai jadwal, memantau progres setiap anggota, serta mengintegrasikan seluruh hasil kegiatan.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#14532D',
    photoUrl: null,
  },
  {
    id: 'daffa',
    name: 'Daffa Taufiqurahman',
    initials: 'DT',
    nimFull: '24051130086',
    nimMasked: '2405113••••',
    division: 'Tim Riset',
    roleTitle: 'Tim Riset — Observasi Lapangan',
    jobdesk:
      'Menyiapkan lembar observasi, melakukan pengamatan lapangan, dan mengumpulkan data kondisi awal di lokasi proyek.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#1E5631',
    photoUrl: null,
  },
  {
    id: 'mitchel',
    name: 'Mitchel Artica',
    initials: 'MA',
    nimFull: '24051130090',
    nimMasked: '2405113••••',
    division: 'Tim Riset',
    roleTitle: 'Tim Riset — Survei & Evaluasi',
    jobdesk:
      'Menyusun kuesioner before dan after, mengolah hasil survei, serta membuat grafik evaluasi perubahan.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#2D6A4F',
    photoUrl: null,
  },
  {
    id: 'aditya',
    name: 'Aditya Danu Marizta',
    initials: 'AD',
    nimFull: '24051130094',
    nimMasked: '2405113••••',
    division: 'Tim Kreatif / Desain',
    roleTitle: 'Tim Kreatif / Desain — Poster & Materi Edukasi',
    jobdesk:
      'Mengembangkan desain poster kampanye, infografis, dan materi edukasi pemilahan sampah.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#397B35',
    photoUrl: null,
  },
  {
    id: 'pramudya',
    name: 'Pramudya Tien Meylandri',
    initials: 'PT',
    nimFull: '24051130088',
    nimMasked: '2405113••••',
    division: 'Tim Kreatif / Desain',
    roleTitle: 'Tim Kreatif / Desain — Dokumentasi & Publikasi',
    jobdesk:
      'Melakukan dokumentasi foto dan video kegiatan kampanye serta menyusun materi publikasi proyek.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#4D8B31',
    photoUrl: null,
  },
  {
    id: 'vivien',
    name: 'Vivien Silvany Ramadhani',
    initials: 'VS',
    nimFull: '24051130108',
    nimMasked: '2405113••••',
    division: 'Penghubung Komunitas',
    roleTitle: 'Penghubung Komunitas & Koordinasi Teknis',
    jobdesk:
      'Berkoordinasi dengan pengelola lokasi, menjalin komunikasi dengan sasaran kampanye, serta menyiapkan kebutuhan teknis pelaksanaan kegiatan.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#35874A',
    photoUrl: null,
  },
  {
    id: 'mukti',
    name: 'Mukti Risq Syahphoan',
    initials: 'MR',
    nimFull: '24051130091',
    nimMasked: '2405113••••',
    division: 'Penghubung Komunitas',
    roleTitle: 'Penghubung Komunitas & Koordinasi Teknis',
    jobdesk:
      'Berkoordinasi dengan pengelola lokasi, menjalin komunikasi dengan sasaran kampanye, serta menyiapkan kebutuhan teknis pelaksanaan kegiatan.',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#2E6F40',
    photoUrl: null,
  },
];
