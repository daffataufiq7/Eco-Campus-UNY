export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  nimFull: string;
  nimMasked: string;
  roleTitle: string;
  academicInfo: string;
  avatarColor: string;
  photoUrl: string | null;
}

/**
 * Daftar Anggota Kelompok 3 — Teknologi Informasi UNY
 * Catatan Privasi: Secara default di tampilan publik, NIM lengkap disembunyikan
 * (menggunakan nimMasked) kecuali pengguna/tim mengaktifkan toggle tampilan akademik.
 * Deskripsi peran dapat disesuaikan oleh tim di file ini tanpa mengklaim kontribusi palsu.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'daffa',
    name: 'Daffa Taufiqurahman',
    initials: 'DT',
    nimFull: '24051130086',
    nimMasked: '2405113••••',
    roleTitle: 'Anggota Tim Pengembang & Riset EcoCampus',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#14532D',
    photoUrl: null,
  },
  {
    id: 'pramudya',
    name: 'Pramudya Tien Meylandri',
    initials: 'PT',
    nimFull: '24051130088',
    nimMasked: '2405113••••',
    roleTitle: 'Anggota Tim Pengembang & Kampanye EcoCampus',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#397B35',
    photoUrl: null,
  },
  {
    id: 'mitchel',
    name: 'Mitchel Artica',
    initials: 'MA',
    nimFull: '24051130090',
    nimMasked: '2405113••••',
    roleTitle: 'Anggota Tim Pengembang & Media Edukasi',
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
    roleTitle: 'Anggota Tim Pengembang & Observasi Lapangan',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#2E6F40',
    photoUrl: null,
  },
  {
    id: 'angga',
    name: 'Angga Baihaki Yudistira',
    initials: 'AB',
    nimFull: '24051130093',
    nimMasked: '2405113••••',
    roleTitle: 'Anggota Tim Pengembang & Dokumentasi Proyek',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#1E5631',
    photoUrl: null,
  },
  {
    id: 'aditya',
    name: 'Aditya Danu Marizta',
    initials: 'AD',
    nimFull: '24051130094',
    nimMasked: '2405113••••',
    roleTitle: 'Anggota Tim Pengembang & Desain Kampanye',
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
    roleTitle: 'Anggota Tim Pengembang & Evaluasi Data',
    academicInfo: 'Teknologi Informasi — FT UNY',
    avatarColor: '#2D6A4F',
    photoUrl: null,
  },
];
