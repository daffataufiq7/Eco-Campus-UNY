import React from 'react';
import { ArrowLeft, CheckCircle2, Camera } from 'lucide-react';
import { PhotoFrameConfig } from '../../data/photoFrames';
import { CapturedPhotoItem } from '../../utils/photoComposition';
import { PhotoFilterId } from '../../utils/photoFilters';
import { CountdownDuration, PhotoBoothState } from '../../hooks/usePhotoSession';
import { CameraDeviceOption } from '../../hooks/useCamera';
import { CameraPreview } from './CameraPreview';
import { CameraControls } from './CameraControls';
import { FramePreview } from './FramePreview';
import { FrameSelector } from './FrameSelector';

interface PhotoBoothStudioProps {
  frame: PhotoFrameConfig;
  onSelectFrame: (frame: PhotoFrameConfig) => void;
  photos: (CapturedPhotoItem | null)[];
  sessionState: PhotoBoothState;
  activeSlotIndex: number;
  singleRetakeSlot: number | null;
  countdownDuration: CountdownDuration;
  onSelectCountdown: (d: CountdownDuration) => void;
  countdownValue: number | 'CHEESE' | null;
  flashActive: boolean;
  selectedFilter: PhotoFilterId;
  onSelectFilter: (f: PhotoFilterId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  attachVideoElement: (el: HTMLVideoElement | null) => void;
  isStreamActive: boolean;
  mirrorEnabled: boolean;
  onToggleMirror: () => void;
  onSwitchCameraFacing: () => void;
  devices: CameraDeviceOption[];
  selectedDeviceId: string | null;
  onSelectDevice: (id: string) => void;
  onStartCapture: () => void;
  onCancelCapture: () => void;
  onUploadFallback: (files: FileList) => void;
  onBackToLobby: () => void;
  onReturnToReview?: () => void;
}

export const PhotoBoothStudio: React.FC<PhotoBoothStudioProps> = ({
  frame,
  onSelectFrame,
  photos,
  sessionState,
  activeSlotIndex,
  singleRetakeSlot,
  countdownDuration,
  onSelectCountdown,
  countdownValue,
  flashActive,
  selectedFilter,
  onSelectFilter,
  soundEnabled,
  onToggleSound,
  attachVideoElement,
  isStreamActive,
  mirrorEnabled,
  onToggleMirror,
  onSwitchCameraFacing,
  devices,
  selectedDeviceId,
  onSelectDevice,
  onStartCapture,
  onCancelCapture,
  onUploadFallback,
  onBackToLobby,
  onReturnToReview,
}) => {
  const isCapturingSequence =
    sessionState === 'COUNTDOWN' ||
    sessionState === 'CAPTURING' ||
    sessionState === 'PREPARING_NEXT_PHOTO';

  const completedCount = photos.filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={
            singleRetakeSlot !== null && onReturnToReview
              ? onReturnToReview
              : onBackToLobby
          }
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-eco-forest hover:text-eco-secondary"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>
            {singleRetakeSlot !== null
              ? 'Batal & Kembali ke Review Foto'
              : 'Kembali ke Pengantar Photo Booth'}
          </span>
        </button>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-900/15 text-xs font-extrabold text-eco-forest shadow-sm">
          <span>
            {singleRetakeSlot !== null
              ? `Mode Ambil Ulang: Foto ${singleRetakeSlot + 1} dari 3`
              : `Progres Sesi: ${completedCount} / 3 Foto Selesai`}
          </span>
        </div>
      </div>

      {/* Main Studio Grid: Left Live Camera + Controls (8 cols), Right Strip Preview (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Camera Preview + Controls */}
        <div className="lg:col-span-8 space-y-4">
          <CameraPreview
            attachVideoElement={attachVideoElement}
            isStreamActive={isStreamActive}
            mirrorEnabled={mirrorEnabled}
            selectedFilter={selectedFilter}
            countdownValue={countdownValue}
            activeSlotIndex={activeSlotIndex}
            isPreparingNext={sessionState === 'PREPARING_NEXT_PHOTO'}
            flashActive={flashActive}
            completedCount={completedCount}
          />

          {/* Mobile 3-Photo Thumbnail Strip (Quick visual feedback on smartphones) */}
          <div className="grid grid-cols-3 gap-2.5 lg:hidden">
            {[0, 1, 2].map((idx) => {
              const item = photos[idx];
              const isCurrent = activeSlotIndex === idx;
              return (
                <div
                  key={idx}
                  className={`aspect-[4/3] rounded-2xl overflow-hidden border-2 relative flex items-center justify-center ${
                    item
                      ? 'border-eco-organic bg-slate-900'
                      : isCurrent
                      ? 'border-eco-forest bg-eco-soft'
                      : 'border-emerald-900/15 bg-white'
                  }`}
                >
                  {item ? (
                    <>
                      <img
                        src={item.dataUrl}
                        alt={`Thumbnail Foto ${idx + 1}`}
                        className="w-full h-full object-cover"
                        style={{
                          transform: mirrorEnabled ? 'scaleX(-1)' : 'none',
                        }}
                      />
                      <span className="absolute top-1.5 right-1.5 bg-eco-forest text-eco-lime rounded-full p-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    </>
                  ) : (
                    <div className="text-center text-xs font-extrabold text-eco-forest/70">
                      <Camera className="w-4 h-4 mx-auto mb-0.5 opacity-60" />
                      <span>Foto {idx + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <CameraControls
            countdownDuration={countdownDuration}
            onSelectCountdown={onSelectCountdown}
            mirrorEnabled={mirrorEnabled}
            onToggleMirror={onToggleMirror}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onSwitchCameraFacing={onSwitchCameraFacing}
            devices={devices}
            selectedDeviceId={selectedDeviceId}
            onSelectDevice={onSelectDevice}
            selectedFilter={selectedFilter}
            onSelectFilter={onSelectFilter}
            isCapturingSequence={isCapturingSequence}
            singleRetakeSlot={singleRetakeSlot}
            onStartCapture={onStartCapture}
            onCancelCapture={onCancelCapture}
            onUploadFallback={onUploadFallback}
          />
        </div>

        {/* Right Column: Live Vertical Photo Strip Preview */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 sm:p-6 border border-emerald-900/15 shadow-eco-card space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-eco-secondary block">
                Live Strip Preview
              </span>
              <h3 className="text-base font-extrabold text-eco-forest">
                {frame.name}
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest text-xs font-extrabold">
              {completedCount}/3 Foto
            </span>
          </div>

          <FramePreview
            frame={frame}
            photos={photos}
            selectedFilter={selectedFilter}
            mirrorOutput={mirrorEnabled}
            activeSlotIndex={activeSlotIndex}
            maxWidthClass="max-w-[200px] sm:max-w-[220px]"
          />

          {/* Quick Template Switcher in Studio */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-eco-forest block text-center">
              Ganti Template Frame:
            </span>
            <FrameSelector
              selectedFrameId={frame.id}
              onSelectFrame={onSelectFrame}
              disabled={isCapturingSequence}
              compact
            />
          </div>

          <p className="text-[11px] text-center text-eco-muted leading-relaxed">
            Setiap pose yang berhasil diambil langsung terpasang secara otomatis ke dalam slot frame EcoCampus.
          </p>
        </div>
      </div>
    </div>
  );
};
