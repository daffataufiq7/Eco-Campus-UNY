import { WasteCategoryId } from './siteConfig';

export interface LevelConfig {
  id: number;
  slug: string;
  name: string;
  indonesianTitle: string;
  locationInspiration: string;
  themeDescription: string;
  durationSeconds: number;
  startingLives: number;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Menantang';
  categories: WasteCategoryId[];
  spawnIntervalMinMs: number;
  spawnIntervalMaxMs: number;
  baseFallSpeed: number; // pixels per second in logical 960x540 space
  speedMultiplierRange: [number, number];
  maxActiveObjects: number;
  backgroundSvg: string;
  goalDescription: string;
  unlockRequirementText: string;
}

export const GAME_CONFIG = {
  logicalWidth: 960,
  logicalHeight: 540,
  groundY: 485,
  binWidth: 112,
  binHeight: 92,
  binY: 400,
  binSpeed: 540, // pixels per second keyboard movement
  itemSize: 58,
  basePoints: 10,
  comboThresholds: {
    tier1: { count: 3, multiplier: 1.5, label: 'Combo x1.5!' },
    tier2: { count: 5, multiplier: 2.0, label: 'Combo x2.0!' },
  },
  unlockAccuracyThreshold: 60, // 60% minimum classification accuracy
  exhibitionDemoDurationSeconds: 30,
  resumeCountdownSeconds: 3,
  storageKey: 'ecocampus_game_progress_v1',
};

export const GAME_LEVELS: LevelConfig[] = [
  {
    id: 1,
    slug: 'green-beginner',
    name: 'Level 1 — Green Beginner',
    indonesianTitle: 'Pemula Hijau',
    locationInspiration: 'Inspirasi Lokasi: Taman Media DPTEI',
    themeDescription: 'Taman hijau kampus, pepohonan rindang, gazebo diskusi, dan langit cerah.',
    durationSeconds: 60,
    startingLives: 5,
    difficultyLabel: 'Mudah',
    categories: ['organic', 'recyclable'],
    spawnIntervalMinMs: 1800,
    spawnIntervalMaxMs: 2450,
    baseFallSpeed: 125,
    speedMultiplierRange: [0.9, 1.15],
    maxActiveObjects: 3,
    backgroundSvg: '/assets/game/backgrounds/taman-media.svg',
    goalDescription: 'Kenali kontrol dasar dan pilah sampah Alami/Organik serta Daur Ulang.',
    unlockRequirementText: 'Terbuka sejak awal',
  },
  {
    id: 2,
    slug: 'waste-explorer',
    name: 'Level 2 — Waste Explorer',
    indonesianTitle: 'Penjelajah Sampah',
    locationInspiration: 'Inspirasi Lokasi: Kantin Jawara',
    themeDescription: 'Suasana kantin kampus, area duduk terbuka, dan aktivitas makan-minum mahasiswa.',
    durationSeconds: 60,
    startingLives: 5,
    difficultyLabel: 'Sedang',
    categories: ['organic', 'recyclable', 'residual'],
    spawnIntervalMinMs: 1350,
    spawnIntervalMaxMs: 1800,
    baseFallSpeed: 155,
    speedMultiplierRange: [0.92, 1.2],
    maxActiveObjects: 4,
    backgroundSvg: '/assets/game/backgrounds/kantin-jawara.svg',
    goalDescription: 'Pilah sampah aktivitas makan dan minum termasuk kemasan residu yang tidak dapat didaur ulang.',
    unlockRequirementText: 'Selesaikan Level 1 dengan akurasi minimal 60% dan sisa nyawa ≥ 1',
  },
  {
    id: 3,
    slug: 'ecocampus-hero',
    name: 'Level 3 — EcoCampus Hero',
    indonesianTitle: 'Pahlawan EcoCampus',
    locationInspiration: 'Inspirasi Lokasi: Lingkungan Gedung LPTK',
    themeDescription: 'Gedung akademik universitas, jalur pedestrian mahasiswa, dan ruang terbuka hijau.',
    durationSeconds: 75,
    startingLives: 5,
    difficultyLabel: 'Menantang',
    categories: ['organic', 'recyclable', 'special', 'residual'],
    spawnIntervalMinMs: 950,
    spawnIntervalMaxMs: 1500,
    baseFallSpeed: 185,
    speedMultiplierRange: [0.95, 1.25],
    maxActiveObjects: 5,
    backgroundSvg: '/assets/game/backgrounds/gedung-lptk.svg',
    goalDescription: 'Kuasai keempat kategori sampah termasuk Sampah Khusus (baterai, lampu, e-waste).',
    unlockRequirementText: 'Selesaikan Level 2 dengan akurasi minimal 60% dan sisa nyawa ≥ 1',
  },
];
