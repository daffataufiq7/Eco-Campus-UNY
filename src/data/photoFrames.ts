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
  description: string;
  image: string;
  width: number;
  height: number;
  exportScale: number; // Multiplier for high-DPI crisp export while preserving exact aspect ratio
  slots: [PhotoSlotRect, PhotoSlotRect, PhotoSlotRect];
}

/**
 * Konfigurasi Frame Photobooth EcoCampus HD (Diukur langsung dari aset asli 724 x 2172 px).
 * Ketiga slot foto telah dibersihkan dari piksel putih buram (alpha = 0)
 * sehingga foto pengguna tampil jernih di bawah dekorasi daun dan border hijau frame.
 */
export const PHOTO_FRAMES: PhotoFrameConfig[] = [
  {
    id: 'ecocampus-classic',
    name: 'EcoCampus Classic HD',
    description: 'Frame resmi EcoCampus FT UNY HD dengan 3 slot foto vertikal.',
    image: '/assets/photobooth/ecocampus-strip.png',
    width: 724,
    height: 2172,
    exportScale: 2, // Renders at 1448 x 4344 px (Each photo slot is 1320 x 1016 px Ultra-HD)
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
];

export const DEFAULT_PHOTO_FRAME: PhotoFrameConfig = PHOTO_FRAMES[0];
