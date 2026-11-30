export interface PhotoSlotRect {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
}

export interface PhotoFrameConfig {
  id: string;
  name: string;
  badge: string;
  description: string;
  image: string;
  width: number;
  height: number;
  exportScale: number; // Multiplier for high-DPI crisp export while preserving exact aspect ratio
  slots: [PhotoSlotRect, PhotoSlotRect, PhotoSlotRect];
}

/**
 * Katalog 3 Template Frame Photobooth EcoCampus HD (724 x 2172 px).
 * Ketiga slot foto pada masing-masing template telah dibersihkan dengan flood-fill presisi (alpha = 0)
 * sehingga seluruh stiker, dekorasi daun, kertas catatan slogan, dan ilustrasi gedung FT UNY
 * tampil tajam di atas foto pengguna.
 */
export const PHOTO_FRAMES: PhotoFrameConfig[] = [
  {
    id: 'ecocampus-classic',
    name: 'FT UNY Classic',
    badge: 'Gedung FT UNY',
    description:
      'Ilustrasi ikonik Gedung Fakultas Teknik UNY & 4 tempat sampah terpilah.',
    image: '/assets/photobooth/ecocampus-strip.png',
    width: 724,
    height: 2172,
    exportScale: 2, // Renders at 1448 x 4344 px Ultra-HD
    slots: [
      {
        x: 32,
        y: 199,
        width: 660,
        height: 508,
        borderRadius: 50,
      },
      {
        x: 32,
        y: 742,
        width: 660,
        height: 511,
        borderRadius: 50,
      },
      {
        x: 32,
        y: 1288,
        width: 660,
        height: 511,
        borderRadius: 50,
      },
    ],
  },
  {
    id: 'ecocampus-eco',
    name: 'Eco Explorer',
    badge: 'Stiker Bumi & Kamera',
    description:
      'Nuansa hijau segar dengan stiker kamera, simbol daur ulang, dan tunas bumi.',
    image: '/assets/photobooth/ecocampus-eco-strip.png',
    width: 724,
    height: 2172,
    exportScale: 2,
    slots: [
      {
        x: 26,
        y: 235,
        width: 672,
        height: 540,
        borderRadius: 52,
      },
      {
        x: 26,
        y: 785,
        width: 672,
        height: 535,
        borderRadius: 52,
      },
      {
        x: 26,
        y: 1330,
        width: 672,
        height: 545,
        borderRadius: 52,
      },
    ],
  },
  {
    id: 'ecocampus-sorting',
    name: 'Campaign Notes',
    badge: 'Pesan Kampanye',
    description:
      'Dilengkapi catatan tempel pesan kampanye "Kampus Bersih, Mahasiswa Peduli!".',
    image: '/assets/photobooth/ecocampus-sorting-strip.png',
    width: 724,
    height: 2172,
    exportScale: 2,
    slots: [
      {
        x: 28,
        y: 206,
        width: 666,
        height: 524,
        borderRadius: 52,
      },
      {
        x: 28,
        y: 766,
        width: 666,
        height: 500,
        borderRadius: 52,
      },
      {
        x: 28,
        y: 1304,
        width: 666,
        height: 520,
        borderRadius: 52,
      },
    ],
  },
];

export const DEFAULT_PHOTO_FRAME: PhotoFrameConfig = PHOTO_FRAMES[0];

export function getPhotoFrameById(id: string): PhotoFrameConfig {
  return PHOTO_FRAMES.find((f) => f.id === id) || DEFAULT_PHOTO_FRAME;
}
