import { canvasToBlob, generatePhotoBoothFilename } from './photoExport';

export const PHOTOBOOTH_SHARE_TITLE = 'EcoCampus Photo Booth';

export const PHOTOBOOTH_WEBSITE_URL = 'https://eco-campus-uny.vercel.app/';

export const PHOTOBOOTH_SHARE_CAPTION = `Momen hijau bersama EcoCampus!

Yuk, mulai kebiasaan memilah sampah untuk kampus yang lebih bersih dan berkelanjutan.

${PHOTOBOOTH_WEBSITE_URL}

#EcoCampus #SDG12 #KampusHijau #UNY`;

export function canUseNativeFileShare(): boolean {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
    return false;
  }
  try {
    const testFile = new File(['test'], 'test.png', { type: 'image/png' });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export async function sharePhotoStripNative(
  canvas: HTMLCanvasElement
): Promise<{ shared: boolean; reason?: 'cancelled' | 'unsupported' | 'failed' }> {
  if (typeof navigator === 'undefined' || !navigator.share) {
    return { shared: false, reason: 'unsupported' };
  }

  try {
    const blob = await canvasToBlob(canvas, 'image/png');
    const filename = generatePhotoBoothFilename('png');
    const file = new File([blob], filename, { type: 'image/png' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: PHOTOBOOTH_SHARE_TITLE,
        text: PHOTOBOOTH_SHARE_CAPTION,
        files: [file],
      });
      return { shared: true };
    }

    // Fallback to URL + text share if file sharing is not supported
    await navigator.share({
      title: PHOTOBOOTH_SHARE_TITLE,
      text: PHOTOBOOTH_SHARE_CAPTION,
      url: PHOTOBOOTH_WEBSITE_URL,
    });
    return { shared: true };
  } catch (err) {
    const errorName = err instanceof Error ? err.name : '';
    if (errorName === 'AbortError') {
      return { shared: false, reason: 'cancelled' };
    }
    return { shared: false, reason: 'failed' };
  }
}
