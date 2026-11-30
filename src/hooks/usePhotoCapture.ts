import { useCallback } from 'react';
import {
  CapturedPhotoItem,
  DEFAULT_PHOTO_ADJUSTMENT,
} from '../utils/photoComposition';

export function usePhotoCapture() {
  /**
   * Captures a single lossless PNG frame from the active HTMLVideoElement
   * using an offscreen HTML5 Canvas at full native sensor resolution.
   * Uses lossless image/png so zero JPEG compression artifacts are introduced.
   */
  const captureFromVideo = useCallback(
    (
      videoEl: HTMLVideoElement | null,
      mirrorEnabled: boolean,
      slotIndex: number
    ): CapturedPhotoItem | null => {
      if (!videoEl || videoEl.readyState < 2) {
        return null;
      }

      const sourceWidth = videoEl.videoWidth || 1920;
      const sourceHeight = videoEl.videoHeight || 1080;
      if (sourceWidth <= 0 || sourceHeight <= 0) {
        return null;
      }

      const offscreen = document.createElement('canvas');
      offscreen.width = sourceWidth;
      offscreen.height = sourceHeight;

      const ctx = offscreen.getContext('2d', {
        alpha: false,
        willReadFrequently: false,
      });
      if (!ctx) return null;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(videoEl, 0, 0, sourceWidth, sourceHeight);

      // Lossless PNG capture preserves 100% of sensor detail without JPEG blockiness
      const dataUrl = offscreen.toDataURL('image/png');

      return {
        id: `photo-${slotIndex + 1}-${Date.now()}`,
        dataUrl,
        width: sourceWidth,
        height: sourceHeight,
        capturedMirrored: mirrorEnabled,
        adjustment: { ...DEFAULT_PHOTO_ADJUSTMENT },
        timestamp: Date.now(),
      };
    },
    []
  );

  /**
   * Reads a user-selected local image file into a CapturedPhotoItem
   * at its full native resolution without uploading anything to any remote server.
   */
  const createPhotoFromFile = useCallback(
    (file: File, slotIndex: number): Promise<CapturedPhotoItem> => {
      return new Promise((resolve, reject) => {
        if (!file.type.startsWith('image/')) {
          reject(new Error('Berkas yang dipilih bukan gambar yang valid.'));
          return;
        }

        const reader = new FileReader();
        reader.onerror = () =>
          reject(new Error('Gagal membaca berkas gambar dari perangkat.'));
        reader.onload = () => {
          const dataUrl = typeof reader.result === 'string' ? reader.result : '';
          if (!dataUrl) {
            reject(new Error('Data gambar kosong.'));
            return;
          }

          const img = new Image();
          img.onload = () => {
            resolve({
              id: `upload-${slotIndex + 1}-${Date.now()}`,
              dataUrl,
              width: img.naturalWidth || 1920,
              height: img.naturalHeight || 1080,
              capturedMirrored: false,
              adjustment: { ...DEFAULT_PHOTO_ADJUSTMENT },
              timestamp: Date.now(),
            });
          };
          img.onerror = () =>
            reject(new Error('Format gambar tidak didukung oleh browser.'));
          img.src = dataUrl;
        };

        reader.readAsDataURL(file);
      });
    },
    []
  );

  return {
    captureFromVideo,
    createPhotoFromFile,
  };
}
