import { useState, useRef, useCallback, useEffect } from 'react';
import { DEFAULT_PHOTO_FRAME, PhotoFrameConfig } from '../data/photoFrames';
import { PhotoFilterId } from '../utils/photoFilters';
import {
  CapturedPhotoItem,
  PhotoAdjustment,
  DEFAULT_PHOTO_ADJUSTMENT,
  composePhotoStripCanvas,
} from '../utils/photoComposition';
import { photoAudio } from '../utils/photoAudio';
import { useCamera } from './useCamera';
import { usePhotoCapture } from './usePhotoCapture';

export type PhotoBoothState =
  | 'IDLE'
  | 'REQUESTING_CAMERA'
  | 'READY'
  | 'COUNTDOWN'
  | 'CAPTURING'
  | 'PREPARING_NEXT_PHOTO'
  | 'REVIEW'
  | 'COMPOSING'
  | 'RESULT'
  | 'ERROR';

export type CountdownDuration = 3 | 5 | 10;

export function usePhotoSession() {
  const camera = useCamera();
  const { captureFromVideo, createPhotoFromFile } = usePhotoCapture();

  const [sessionState, setSessionState] = useState<PhotoBoothState>('IDLE');
  const [selectedFrame, setSelectedFrame] =
    useState<PhotoFrameConfig>(DEFAULT_PHOTO_FRAME);
  const [photos, setPhotos] = useState<(CapturedPhotoItem | null)[]>([
    null,
    null,
    null,
  ]);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  const [singleRetakeSlot, setSingleRetakeSlot] = useState<number | null>(null);

  const [countdownDuration, setCountdownDuration] =
    useState<CountdownDuration>(3);
  const [countdownValue, setCountdownValue] = useState<number | 'CHEESE' | null>(
    null
  );
  const [flashActive, setFlashActive] = useState<boolean>(false);

  const [selectedFilter, setSelectedFilter] = useState<PhotoFilterId>('normal');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [composedCanvas, setComposedCanvas] =
    useState<HTMLCanvasElement | null>(null);
  const [composedPreviewUrl, setComposedPreviewUrl] = useState<string | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const isSequenceRunningRef = useRef<boolean>(false);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    photoAudio.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      photoAudio.setEnabled(next);
      return next;
    });
  }, []);

  // Enter studio and request camera permission explicitly after user clicks Start
  const enterStudioWithCamera = useCallback(async () => {
    clearPendingTimers();
    isSequenceRunningRef.current = false;
    setErrorMessage(null);
    setSessionState('REQUESTING_CAMERA');

    const ok = await camera.startCamera();
    if (ok) {
      setSessionState('READY');
    } else {
      setSessionState('ERROR');
    }
  }, [camera, clearPendingTimers]);

  // Cancel an active automatic countdown sequence safely
  const cancelAutoSequence = useCallback(() => {
    clearPendingTimers();
    isSequenceRunningRef.current = false;
    setCountdownValue(null);
    setFlashActive(false);

    if (singleRetakeSlot !== null) {
      setSingleRetakeSlot(null);
      setSessionState('REVIEW');
    } else {
      setSessionState(camera.isStreamActive ? 'READY' : 'ERROR');
    }
  }, [camera.isStreamActive, clearPendingTimers, singleRetakeSlot]);

  // Execute a single countdown and capture into targetSlot, then chain to next if in full sequence
  const runCaptureStep = useCallback(
    (targetSlot: number, autoChainNext: boolean) => {
      if (!isSequenceRunningRef.current) return;

      setActiveSlotIndex(targetSlot);
      setSessionState('COUNTDOWN');

      let remaining = countdownDuration;
      setCountdownValue(remaining);
      photoAudio.playCountdownTick(false);

      const tick = () => {
        if (!isSequenceRunningRef.current) return;
        remaining -= 1;

        if (remaining > 0) {
          setCountdownValue(remaining);
          photoAudio.playCountdownTick(false);
          scheduleTimeout(tick, 1000);
        } else {
          // Show "Cheese!" briefly and capture frame
          setCountdownValue('CHEESE');
          photoAudio.playCountdownTick(true);

          scheduleTimeout(() => {
            if (!isSequenceRunningRef.current) return;

            setSessionState('CAPTURING');
            photoAudio.playShutter();
            setFlashActive(true);

            const captured = captureFromVideo(
              camera.videoRef.current,
              camera.mirrorEnabled,
              targetSlot
            );

            scheduleTimeout(() => {
              setFlashActive(false);
            }, 220);

            if (!captured) {
              isSequenceRunningRef.current = false;
              setCountdownValue(null);
              setErrorMessage(
                'Gagal mengambil gambar dari kamera. Pastikan kamera masih aktif.'
              );
              setSessionState('ERROR');
              return;
            }

            setPhotos((prev) => {
              const next = [...prev];
              next[targetSlot] = captured;
              return next;
            });

            setCountdownValue(null);

            // Check if we should chain to the next photo or finish
            if (autoChainNext && targetSlot < 2) {
              setSessionState('PREPARING_NEXT_PHOTO');
              scheduleTimeout(() => {
                if (!isSequenceRunningRef.current) return;
                runCaptureStep(targetSlot + 1, true);
              }, 1200);
            } else {
              // Completed all 3 photos (or single retake)
              isSequenceRunningRef.current = false;
              setSingleRetakeSlot(null);
              photoAudio.playSessionComplete();
              camera.stopCamera();
              setSessionState('REVIEW');
            }
          }, 420);
        }
      };

      scheduleTimeout(tick, 1000);
    },
    [
      camera,
      captureFromVideo,
      countdownDuration,
      scheduleTimeout,
    ]
  );

  // Start automatic 3-photo capture sequence (or single slot retake if singleRetakeSlot is set)
  const startCaptureSequence = useCallback(() => {
    if (isSequenceRunningRef.current) return;
    if (!camera.isStreamActive) {
      setErrorMessage('Kamera belum siap. Silakan aktifkan kamera terlebih dahulu.');
      return;
    }

    clearPendingTimers();
    isSequenceRunningRef.current = true;
    setErrorMessage(null);

    if (singleRetakeSlot !== null) {
      runCaptureStep(singleRetakeSlot, false);
    } else {
      // Clear previous photos for a fresh 3-photo automatic session
      setPhotos([null, null, null]);
      runCaptureStep(0, true);
    }
  }, [
    camera.isStreamActive,
    clearPendingTimers,
    runCaptureStep,
    singleRetakeSlot,
  ]);

  // Retake only one specific photograph (0, 1, or 2) without deleting the other two
  const startSinglePhotoRetake = useCallback(
    async (slotIndex: number) => {
      if (slotIndex < 0 || slotIndex > 2) return;
      clearPendingTimers();
      isSequenceRunningRef.current = false;
      setSingleRetakeSlot(slotIndex);
      setActiveSlotIndex(slotIndex);
      setErrorMessage(null);

      setSessionState('REQUESTING_CAMERA');
      const ok = await camera.startCamera();
      if (ok) {
        setSessionState('READY');
      } else {
        setSessionState('ERROR');
      }
    },
    [camera, clearPendingTimers]
  );

  // Replace a single photo via file upload (in Review or Fallback)
  const replaceSinglePhotoWithFile = useCallback(
    async (slotIndex: number, file: File) => {
      if (slotIndex < 0 || slotIndex > 2) return;
      try {
        setErrorMessage(null);
        const item = await createPhotoFromFile(file, slotIndex);
        setPhotos((prev) => {
          const next = [...prev];
          next[slotIndex] = item;
          return next;
        });
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Gagal memuat berkas foto yang dipilih.'
        );
      }
    },
    [createPhotoFromFile]
  );

  // Fallback: Upload up to 3 local photographs when camera is unavailable
  const uploadFallbackPhotos = useCallback(
    async (fileList: FileList) => {
      if (!fileList || fileList.length === 0) return;
      try {
        setErrorMessage(null);
        const files = Array.from(fileList).slice(0, 3);
        const loadedItems: (CapturedPhotoItem | null)[] = [...photos];

        for (let i = 0; i < files.length; i++) {
          const targetIdx =
            files.length === 1 && singleRetakeSlot !== null
              ? singleRetakeSlot
              : i;
          loadedItems[targetIdx] = await createPhotoFromFile(
            files[i],
            targetIdx
          );
        }

        // If user selected fewer than 3 files on initial upload, fill remaining slots or let them replace in Review
        setPhotos(loadedItems);
        setSingleRetakeSlot(null);
        camera.stopCamera();
        setSessionState('REVIEW');
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Gagal memuat berkas gambar yang diunggah.'
        );
      }
    },
    [camera, createPhotoFromFile, photos, singleRetakeSlot]
  );

  // Adjust crop / pan / zoom for a specific photo slot
  const updatePhotoAdjustment = useCallback(
    (slotIndex: number, updater: (prev: PhotoAdjustment) => PhotoAdjustment) => {
      setPhotos((prev) => {
        const next = [...prev];
        const current = next[slotIndex];
        if (!current) return prev;
        next[slotIndex] = {
          ...current,
          adjustment: updater(current.adjustment || DEFAULT_PHOTO_ADJUSTMENT),
        };
        return next;
      });
    },
    []
  );

  const resetPhotoAdjustment = useCallback((slotIndex: number) => {
    setPhotos((prev) => {
      const next = [...prev];
      const current = next[slotIndex];
      if (!current) return prev;
      next[slotIndex] = {
        ...current,
        adjustment: { ...DEFAULT_PHOTO_ADJUSTMENT },
      };
      return next;
    });
  }, []);

  // Retake all 3 photos from scratch
  const retakeAllPhotos = useCallback(async () => {
    clearPendingTimers();
    isSequenceRunningRef.current = false;
    setPhotos([null, null, null]);
    setSingleRetakeSlot(null);
    setActiveSlotIndex(0);
    setComposedCanvas(null);
    setComposedPreviewUrl(null);
    setErrorMessage(null);

    setSessionState('REQUESTING_CAMERA');
    const ok = await camera.startCamera();
    if (ok) {
      setSessionState('READY');
    } else {
      setSessionState('ERROR');
    }
  }, [camera, clearPendingTimers]);

  // Compose final high-res EcoCampus photo strip and transition to RESULT screen
  const finalizePhotoStrip = useCallback(async () => {
    const filledCount = photos.filter(Boolean).length;
    if (filledCount < 3) {
      setErrorMessage('Pastikan ketiga slot foto (3 foto) telah terisi sebelum menyelesaikan photo strip.');
      return;
    }

    setSessionState('COMPOSING');
    setErrorMessage(null);

    try {
      const canvas = await composePhotoStripCanvas({
        frame: selectedFrame,
        photos,
        filterId: selectedFilter,
        mirrorOutput: camera.mirrorEnabled,
        highResolution: true,
      });

      const previewDataUrl = canvas.toDataURL('image/png');
      setComposedCanvas(canvas);
      setComposedPreviewUrl(previewDataUrl);
      setSessionState('RESULT');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Gagal menyusun photo strip EcoCampus.'
      );
      setSessionState('REVIEW');
    }
  }, [camera.mirrorEnabled, photos, selectedFilter, selectedFrame]);

  // Reset entire session back to IDLE lobby (for next exhibition visitor)
  const resetSessionToIdle = useCallback(() => {
    clearPendingTimers();
    isSequenceRunningRef.current = false;
    camera.stopCamera();
    setPhotos([null, null, null]);
    setSingleRetakeSlot(null);
    setActiveSlotIndex(0);
    setCountdownValue(null);
    setFlashActive(false);
    setComposedCanvas(null);
    setComposedPreviewUrl(null);
    setErrorMessage(null);
    setSessionState('IDLE');
  }, [camera, clearPendingTimers]);

  // Clean up timers and camera when leaving page
  useEffect(() => {
    return () => {
      clearPendingTimers();
      isSequenceRunningRef.current = false;
    };
  }, [clearPendingTimers]);

  return {
    sessionState,
    setSessionState,
    selectedFrame,
    setSelectedFrame,
    photos,
    activeSlotIndex,
    singleRetakeSlot,
    countdownDuration,
    setCountdownDuration,
    countdownValue,
    flashActive,
    selectedFilter,
    setSelectedFilter,
    soundEnabled,
    toggleSound,
    composedCanvas,
    composedPreviewUrl,
    errorMessage,
    setErrorMessage,
    camera,
    enterStudioWithCamera,
    startCaptureSequence,
    cancelAutoSequence,
    startSinglePhotoRetake,
    replaceSinglePhotoWithFile,
    uploadFallbackPhotos,
    updatePhotoAdjustment,
    resetPhotoAdjustment,
    retakeAllPhotos,
    finalizePhotoStrip,
    resetSessionToIdle,
  };
}
