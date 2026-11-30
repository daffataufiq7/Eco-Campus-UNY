export function generatePhotoBoothFilename(extension: 'png' | 'jpg' = 'png'): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `EcoCampus-PhotoBooth-${yyyy}${mm}${dd}-${hh}${min}${ss}.${extension}`;
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: 'image/png' | 'image/jpeg' = 'image/png',
  quality: number = 0.95
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob(
        (blob) => {
          if (blob && blob.size > 0) {
            resolve(blob);
          } else {
            reject(new Error('Gagal menghasilkan berkas gambar dari kanvas.'));
          }
        },
        mimeType,
        quality
      );
    } catch (err) {
      reject(err);
    }
  });
}

export async function downloadPhotoStrip(
  canvas: HTMLCanvasElement,
  format: 'png' | 'jpg' = 'png'
): Promise<{ success: boolean; filename: string; fallbackDataUrl?: string }> {
  const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
  const filename = generatePhotoBoothFilename(format);

  try {
    const blob = await canvasToBlob(canvas, mimeType, 0.95);
    const objectUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Revoke after short delay so mobile browsers can start download
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 8000);

    return { success: true, filename };
  } catch {
    try {
      const fallbackDataUrl = canvas.toDataURL(mimeType, 0.95);
      return { success: false, filename, fallbackDataUrl };
    } catch {
      return { success: false, filename };
    }
  }
}
