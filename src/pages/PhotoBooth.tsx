import React, { useState, useRef, useEffect } from 'react';
import { Maximize2, Minimize2, Camera } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { usePhotoSession } from '../hooks/usePhotoSession';
import { PhotoBoothLobby } from '../components/photobooth/PhotoBoothLobby';
import { PhotoBoothStudio } from '../components/photobooth/PhotoBoothStudio';
import { PhotoReview } from '../components/photobooth/PhotoReview';
import { PhotoStripResult } from '../components/photobooth/PhotoStripResult';
import { CameraPermissionError } from '../components/photobooth/CameraPermissionError';

export const PhotoBooth: React.FC = () => {
  const {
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
  } = usePhotoSession();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const boothContainerRef = useRef<HTMLDivElement | null>(null);

  const handleToggleFullscreen = () => {
    const el = boothContainerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const isStudioState =
    sessionState === 'READY' ||
    sessionState === 'COUNTDOWN' ||
    sessionState === 'CAPTURING' ||
    sessionState === 'PREPARING_NEXT_PHOTO';

  return (
    <PageLayout pageTitle="EcoCampus Photo Booth — Abadikan Momen Hijau">
      <div
        ref={boothContainerRef}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${
          isFullscreen ? 'bg-eco-canvas min-h-screen overflow-y-auto' : ''
        }`}
      >
        {/* Optional Fullscreen Exhibition Toggle Bar when inside active session */}
        {sessionState !== 'IDLE' && (
          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-eco-soft text-eco-forest border border-emerald-900/15 text-xs font-extrabold shadow-sm transition-colors"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Keluar Layar Penuh</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Mode Layar Penuh Pameran</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* 1. IDLE LOBBY */}
        {sessionState === 'IDLE' && (
          <PhotoBoothLobby
            frame={selectedFrame}
            onSelectFrame={setSelectedFrame}
            onStartCamera={enterStudioWithCamera}
            onUploadFallback={uploadFallbackPhotos}
          />
        )}

        {/* 2. REQUESTING CAMERA PERMISSION */}
        {sessionState === 'REQUESTING_CAMERA' && (
          <div
            className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-emerald-900/15 shadow-eco-card text-center space-y-4 my-10"
            role="status"
            aria-live="polite"
          >
            <div className="w-14 h-14 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center mx-auto animate-pulse">
              <Camera className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-extrabold text-eco-forest">
              Meminta Izin Akses Kamera...
            </h2>
            <p className="text-xs sm:text-sm text-eco-muted leading-relaxed">
              Silakan klik <strong>Izinkan (Allow)</strong> pada pemberitahuan browser Anda untuk memulai pratinjau langsung EcoCampus Photo Booth.
            </p>
          </div>
        )}

        {/* 3. STUDIO (READY / COUNTDOWN / CAPTURING / PREPARING_NEXT_PHOTO) */}
        {isStudioState && (
          <PhotoBoothStudio
            frame={selectedFrame}
            onSelectFrame={setSelectedFrame}
            photos={photos}
            sessionState={sessionState}
            activeSlotIndex={activeSlotIndex}
            singleRetakeSlot={singleRetakeSlot}
            countdownDuration={countdownDuration}
            onSelectCountdown={setCountdownDuration}
            countdownValue={countdownValue}
            flashActive={flashActive}
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            attachVideoElement={camera.attachVideoElement}
            isStreamActive={camera.isStreamActive}
            mirrorEnabled={camera.mirrorEnabled}
            onToggleMirror={() =>
              camera.setMirrorEnabled((prev) => !prev)
            }
            onSwitchCameraFacing={camera.switchCameraFacing}
            devices={camera.devices}
            selectedDeviceId={camera.selectedDeviceId}
            onSelectDevice={camera.selectCameraDevice}
            onStartCapture={startCaptureSequence}
            onCancelCapture={cancelAutoSequence}
            onUploadFallback={uploadFallbackPhotos}
            onBackToLobby={resetSessionToIdle}
            onReturnToReview={
              singleRetakeSlot !== null
                ? () => {
                    camera.stopCamera();
                    setSessionState('REVIEW');
                  }
                : undefined
            }
          />
        )}

        {/* 4. REVIEW & COMPOSING */}
        {(sessionState === 'REVIEW' || sessionState === 'COMPOSING') && (
          <PhotoReview
            frame={selectedFrame}
            onSelectFrame={setSelectedFrame}
            photos={photos}
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
            mirrorOutput={camera.mirrorEnabled}
            onToggleMirrorOutput={() =>
              camera.setMirrorEnabled((prev) => !prev)
            }
            isComposing={sessionState === 'COMPOSING'}
            errorMessage={errorMessage}
            onRetakeSingle={startSinglePhotoRetake}
            onReplaceSingleWithFile={replaceSinglePhotoWithFile}
            onUpdateAdjustment={updatePhotoAdjustment}
            onResetAdjustment={resetPhotoAdjustment}
            onRetakeAll={retakeAllPhotos}
            onFinalizeStrip={finalizePhotoStrip}
          />
        )}

        {/* 5. RESULT SCREEN */}
        {sessionState === 'RESULT' && (
          <PhotoStripResult
            composedCanvas={composedCanvas}
            composedPreviewUrl={composedPreviewUrl}
            onTakePhotosAgain={retakeAllPhotos}
            onStartNewVisitorSession={resetSessionToIdle}
          />
        )}

        {/* 6. ERROR / FALLBACK SCREEN */}
        {sessionState === 'ERROR' && (
          <CameraPermissionError
            error={camera.cameraError}
            customMessage={errorMessage}
            onRetryCamera={enterStudioWithCamera}
            onUploadFallback={uploadFallbackPhotos}
            onBackToLobby={resetSessionToIdle}
          />
        )}
      </div>
    </PageLayout>
  );
};
