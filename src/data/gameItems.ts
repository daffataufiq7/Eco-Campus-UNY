import { WasteCategoryId } from '../config/siteConfig';

export interface GameWasteItem {
  id: string;
  name: string;
  category: WasteCategoryId;
  sprite: string;
  speedMultiplier: number;
  educationalExplanation: string;
}

export const GAME_ITEMS: GameWasteItem[] = [
  // ========================
  // ORGANIK
  // ========================
  {
    id: 'game-banana-peel',
    name: 'Kulit Pisang',
    category: 'organic',
    sprite: '/assets/game/sprites/banana-peel.svg',
    speedMultiplier: 1.0,
    educationalExplanation:
      'Kulit pisang berasal dari bahan alami yang mudah membusuk dan dapat diolah menjadi pupuk kompos.',
  },
  {
    id: 'game-apple-core',
    name: 'Sisa Buah Apel',
    category: 'organic',
    sprite: '/assets/game/sprites/apple-core.svg',
    speedMultiplier: 1.05,
    educationalExplanation:
      'Sisa potongan buah apel merupakan sampah organik yang terurai secara biologis.',
  },
  {
    id: 'game-orange-peel',
    name: 'Kulit Jeruk',
    category: 'organic',
    sprite: '/assets/game/sprites/orange-peel.svg',
    speedMultiplier: 1.0,
    educationalExplanation:
      'Kulit jeruk termasuk sampah alami/organik yang harus dipisahkan dari kemasan plastik.',
  },
  {
    id: 'game-dry-leaf',
    name: 'Daun Kering',
    category: 'organic',
    sprite: '/assets/game/sprites/dry-leaf.svg',
    speedMultiplier: 0.88,
    educationalExplanation:
      'Daun kering dari taman kampus merupakan bahan organik utama untuk pembuatan kompos.',
  },

  // ========================
  // DAUR ULANG
  // ========================
  {
    id: 'game-plastic-bottle',
    name: 'Botol Plastik Bersih',
    category: 'recyclable',
    sprite: '/assets/game/sprites/plastic-bottle.svg',
    speedMultiplier: 1.05,
    educationalExplanation:
      'Botol plastik minuman yang sudah kosong dan bersih dapat diterima oleh fasilitas daur ulang.',
  },
  {
    id: 'game-aluminum-can',
    name: 'Kaleng Aluminium Kosong',
    category: 'recyclable',
    sprite: '/assets/game/sprites/aluminum-can.svg',
    speedMultiplier: 1.1,
    educationalExplanation:
      'Kaleng minuman aluminium kosong memiliki nilai daur ulang tinggi dan tidak boleh dicampur sampah basah.',
  },
  {
    id: 'game-cardboard',
    name: 'Kardus Bersih & Kering',
    category: 'recyclable',
    sprite: '/assets/game/sprites/cardboard.svg',
    speedMultiplier: 0.95,
    educationalExplanation:
      'Kardus yang bersih dan kering dapat didaur ulang menjadi produk kertas atau karton baru.',
  },
  {
    id: 'game-paper',
    name: 'Kertas HVS Bersih',
    category: 'recyclable',
    sprite: '/assets/game/sprites/paper.svg',
    speedMultiplier: 0.9,
    educationalExplanation:
      'Kertas catatan atau dokumen yang tidak terkena minyak makanan dapat disalurkan ke daur ulang.',
  },

  // ========================
  // SAMPAH KHUSUS
  // ========================
  {
    id: 'game-battery',
    name: 'Baterai Bekas',
    category: 'special',
    sprite: '/assets/game/sprites/battery.svg',
    speedMultiplier: 1.15,
    educationalExplanation:
      'Baterai bekas mengandung bahan kimia dan logam berat sehingga wajib dikumpulkan di wadah Sampah Khusus.',
  },
  {
    id: 'game-fluorescent-lamp',
    name: 'Lampu Fluoresen Bekas',
    category: 'special',
    sprite: '/assets/game/sprites/fluorescent-lamp.svg',
    speedMultiplier: 1.05,
    educationalExplanation:
      'Lampu fluoresen membutuhkan penanganan khusus agar tidak pecah dan mencemari lingkungan.',
  },
  {
    id: 'game-electronic-waste',
    name: 'Limbah Elektronik Rusak',
    category: 'special',
    sprite: '/assets/game/sprites/electronic-waste.svg',
    speedMultiplier: 1.12,
    educationalExplanation:
      'Perangkat atau komponen elektronik rusak (e-waste) harus dipisahkan ke jalur pengumpulan Sampah Khusus.',
  },

  // ========================
  // SAMPAH RESIDU
  // ========================
  {
    id: 'game-dirty-tissue',
    name: 'Tisu Kotor Bekas Pakai',
    category: 'residual',
    sprite: '/assets/game/sprites/dirty-tissue.svg',
    speedMultiplier: 0.92,
    educationalExplanation:
      'Tisu kotor sudah terkontaminasi dan seratnya pendek sehingga tidak bisa didaur ulang bersama kertas bersih.',
  },
  {
    id: 'game-snack-wrapper',
    name: 'Kemasan Sachet Multilapis',
    category: 'residual',
    sprite: '/assets/game/sprites/snack-wrapper.svg',
    speedMultiplier: 1.0,
    educationalExplanation:
      'Bungkus jajanan berlapis aluminium foil (multilayer) sulit diproses fasilitas daur ulang biasa sehingga masuk ke Sampah Residu.',
  },
  {
    id: 'game-diaper',
    name: 'Popok Sekali Pakai',
    category: 'residual',
    sprite: '/assets/game/sprites/diaper.svg',
    speedMultiplier: 1.08,
    educationalExplanation:
      'Popok sekali pakai merupakan limbah sanitasi campuran yang masuk ke kategori Sampah Residu.',
  },
];
