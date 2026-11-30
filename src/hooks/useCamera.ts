import { useState, useRef, useCallback, useEffect } from 'react';

export type CameraFacingMode = 'user' | 'environment';

export interface CameraDeviceOption {
  deviceId: string;
  label: string;
}

export interface CameraErrorInfo {
  code:
    | 'PERMISSION_DENIED'
    | 'NOT_FOUND'
    | 'IN_USE'
    | 'UNSUPPORTED'
    | 'GENERIC';
  message: string;
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isStreamActive, setIsStreamActive] = useState(false);
  const [isRequestingCamera, setIsRequestingCamera] = useState(false);
  const [facingMode, setFacingMode] = useState<CameraFacingMode>('user');
  const [devices, setDevices] = useState<CameraDeviceOption[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [mirrorEnabled, setMirrorEnabled] = useState<boolean>(true);
  const [cameraError, setCameraError] = useState<CameraErrorInfo | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors
        }
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreamActive(false);
  }, []);

  const refreshDevices = useCallback(async () => {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.enumerateDevices
    ) {
      return;
    }
    try {
      const all = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = all
        .filter((d) => d.kind === 'videoinput')
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Kamera ${idx + 1}`,
        }));
      setDevices(videoInputs);
    } catch {
      // Ignore device enumeration errors
    }
  }, []);

  const startCamera = useCallback(
    async (options?: {
      targetFacingMode?: CameraFacingMode;
      targetDeviceId?: string | null;
    }): Promise<boolean> => {
      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setCameraError({
          code: 'UNSUPPORTED',
          message:
            'Browser Anda tidak mendukung akses kamera langsung. Silakan gunakan fitur Unggah Foto.',
        });
        return false;
      }

      setIsRequestingCamera(true);
      setCameraError(null);
      stopCamera();

      const nextFacing = options?.targetFacingMode ?? facingMode;
      const nextDeviceId =
        options?.targetDeviceId !== undefined
          ? options.targetDeviceId
          : selectedDeviceId;

      try {
        // Request highest practical resolution (2K/1080p) with continuous autofocus, auto-exposure, and auto-white-balance
        const baseHighQualityConstraints: MediaTrackConstraints = {
          width: { min: 640, ideal: 2560, max: 3840 },
          height: { min: 480, ideal: 1440, max: 2160 },
          frameRate: { ideal: 30, max: 60 },
        };

        const videoConstraints: MediaTrackConstraints = nextDeviceId
          ? {
              ...baseHighQualityConstraints,
              deviceId: { exact: nextDeviceId },
            }
          : {
              ...baseHighQualityConstraints,
              facingMode: { ideal: nextFacing },
            };

        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: videoConstraints,
            audio: false,
          });
        } catch {
          // Graceful fallback if device rejects min/max resolution bounds
          const fallbackConstraints: MediaTrackConstraints = nextDeviceId
            ? {
                deviceId: { exact: nextDeviceId },
                width: { ideal: 1920 },
                height: { ideal: 1080 },
              }
            : {
                facingMode: { ideal: nextFacing },
                width: { ideal: 1920 },
                height: { ideal: 1080 },
              };
          stream = await navigator.mediaDevices.getUserMedia({
            video: fallbackConstraints,
            audio: false,
          });
        }

        streamRef.current = stream;

        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack) {
          // Upgrade track to maximum supported hardware resolution & continuous focus/exposure if browser exposes capabilities
          try {
            const rawCaps =
              typeof videoTrack.getCapabilities === 'function'
                ? (videoTrack.getCapabilities() as unknown as Record<
                    string,
                    unknown
                  >)
                : null;

            if (rawCaps) {
              const advanced: Record<string, unknown> = {};
              if (
                Array.isArray(rawCaps.focusMode) &&
                rawCaps.focusMode.includes('continuous')
              ) {
                advanced.focusMode = 'continuous';
              }
              if (
                Array.isArray(rawCaps.exposureMode) &&
                rawCaps.exposureMode.includes('continuous')
              ) {
                advanced.exposureMode = 'continuous';
              }
              if (
                Array.isArray(rawCaps.whiteBalanceMode) &&
                rawCaps.whiteBalanceMode.includes('continuous')
              ) {
                advanced.whiteBalanceMode = 'continuous';
              }
              if (Object.keys(advanced).length > 0) {
                await videoTrack.applyConstraints({
                  advanced: [advanced as unknown as MediaTrackConstraintSet],
                });
              }
            }
          } catch {
            // Ignore unsupported advanced hardware constraints
          }

          videoTrack.onended = () => {
            setIsStreamActive(false);
            setCameraError({
              code: 'NOT_FOUND',
              message:
                'Koneksi perangkat kamera terputus. Silakan hubungkan kembali atau unggah foto.',
            });
          };
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }

        setFacingMode(nextFacing);
        if (options?.targetFacingMode) {
          setMirrorEnabled(options.targetFacingMode === 'user');
        }
        if (nextDeviceId) {
          setSelectedDeviceId(nextDeviceId);
        }

        setIsStreamActive(true);
        setIsRequestingCamera(false);
        await refreshDevices();
        return true;
      } catch (err) {
        setIsRequestingCamera(false);
        setIsStreamActive(false);

        const errorName = err instanceof Error ? err.name : '';
        if (
          errorName === 'NotAllowedError' ||
          errorName === 'PermissionDeniedError'
        ) {
          setCameraError({
            code: 'PERMISSION_DENIED',
            message: 'Izin kamera belum diberikan.',
          });
        } else if (
          errorName === 'NotFoundError' ||
          errorName === 'DevicesNotFoundError'
        ) {
          setCameraError({
            code: 'NOT_FOUND',
            message: 'Kamera tidak ditemukan pada perangkat ini.',
          });
        } else if (
          errorName === 'NotReadableError' ||
          errorName === 'TrackStartError'
        ) {
          setCameraError({
            code: 'IN_USE',
            message: 'Kamera sedang digunakan oleh aplikasi lain.',
          });
        } else {
          setCameraError({
            code: 'GENERIC',
            message:
              'Tidak dapat mengakses kamera saat ini. Anda tetap dapat mencoba lagi atau mengunggah 3 foto dari perangkat.',
          });
        }
        return false;
      }
    },
    [facingMode, refreshDevices, selectedDeviceId, stopCamera]
  );

  const switchCameraFacing = useCallback(async () => {
    const nextFacing: CameraFacingMode =
      facingMode === 'user' ? 'environment' : 'user';
    setSelectedDeviceId(null);
    return startCamera({
      targetFacingMode: nextFacing,
      targetDeviceId: null,
    });
  }, [facingMode, startCamera]);

  const selectCameraDevice = useCallback(
    async (deviceId: string) => {
      setSelectedDeviceId(deviceId);
      return startCamera({ targetDeviceId: deviceId });
    },
    [startCamera]
  );

  const attachVideoElement = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (el && streamRef.current && el.srcObject !== streamRef.current) {
      el.srcObject = streamRef.current;
      el.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => {
          try {
            t.stop();
          } catch {
            // Ignore
          }
        });
        streamRef.current = null;
      }
    };
  }, []);

  return {
    videoRef,
    attachVideoElement,
    isStreamActive,
    isRequestingCamera,
    facingMode,
    devices,
    selectedDeviceId,
    mirrorEnabled,
    setMirrorEnabled,
    cameraError,
    setCameraError,
    startCamera,
    stopCamera,
    switchCameraFacing,
    selectCameraDevice,
  };
}
