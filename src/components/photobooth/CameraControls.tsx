import React, { useRef } from 'react';
import {
  Camera,
  RefreshCw,
  FlipHorizontal,
  Volume2,
  VolumeX,
  Clock,
  XCircle,
  Upload,
} from 'lucide-react';
import { CountdownDuration } from '../../hooks/usePhotoSession';
import { CameraDeviceOption } from '../../hooks/useCamera';
import { PhotoFilterId } from '../../utils/photoFilters';
import { FilterSelector } from './FilterSelector';

interface CameraControlsProps {
  countdownDuration: CountdownDuration;
  onSelectCountdown: (d: CountdownDuration) => void;
  mirrorEnabled: boolean;
  onToggleMirror: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSwitchCameraFacing: () => void;
  devices: CameraDeviceOption[];
  selectedDeviceId: string | null;
  onSelectDevice: (deviceId: string) => void;
  selectedFilter: PhotoFilterId;
  onSelectFilter: (filterId: PhotoFilterId) => void;
  isCapturingSequence: boolean;
  singleRetakeSlot: number | null;
  onStartCapture: () => void;
  onCancelCapture: () => void;
  onUploadFallback: (files: FileList) => void;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  countdownDuration,
  onSelectCountdown,
  mirrorEnabled,
  onToggleMirror,
  soundEnabled,
  onToggleSound,
  onSwitchCameraFacing,
  devices,
  selectedDeviceId,
  onSelectDevice,
  selectedFilter,
  onSelectFilter,
  isCapturingSequence,
  singleRetakeSlot,
  onStartCapture,
  onCancelCapture,
  onUploadFallback,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 border border-emerald-900/15 shadow-eco-card space-y-5">
      {/* Filter Bar */}
      <FilterSelector
        selectedFilter={selectedFilter}
        onSelectFilter={onSelectFilter}
        disabled={isCapturingSequence}
      />

      {/* Settings Row: Countdown, Camera Switch, Mirror, Sound */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        {/* Countdown Timer Options */}
        <div className="flex items-center gap-1.5 bg-eco-warm p-1 rounded-2xl border border-emerald-900/10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-eco-muted">
            <Clock className="w-3.5 h-3.5 text-eco-secondary" />
            <span>Timer:</span>
          </span>
          {([3, 5, 10] as CountdownDuration[]).map((sec) => (
            <button
              key={sec}
              type="button"
              disabled={isCapturingSequence}
              onClick={() => onSelectCountdown(sec)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                countdownDuration === sec
                  ? 'bg-eco-forest text-white shadow-sm'
                  : 'text-eco-text hover:bg-eco-soft'
              } ${isCapturingSequence ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {sec} dtk
            </button>
          ))}
        </div>

        {/* Utility Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isCapturingSequence}
            onClick={onToggleMirror}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
              mirrorEnabled
                ? 'bg-eco-soft text-eco-forest border-eco-leaf/40'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            } ${isCapturingSequence ? 'opacity-50 cursor-not-allowed' : ''}`}
            title="Cerminkan arah horizontal foto"
          >
            <FlipHorizontal className="w-4 h-4" />
            <span>Mirror: {mirrorEnabled ? 'Aktif' : 'Mati'}</span>
          </button>

          <button
            type="button"
            disabled={isCapturingSequence}
            onClick={onSwitchCameraFacing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-eco-warm text-eco-forest hover:bg-eco-soft border border-emerald-900/10 transition-colors disabled:opacity-50"
            title="Ganti kamera depan / belakang"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Ganti Kamera</span>
          </button>

          {devices.length > 1 && (
            <select
              aria-label="Pilih perangkat kamera"
              disabled={isCapturingSequence}
              value={selectedDeviceId || ''}
              onChange={(e) => {
                if (e.target.value) onSelectDevice(e.target.value);
              }}
              className="px-3 py-2 rounded-xl text-xs font-bold bg-eco-warm text-eco-forest border border-emerald-900/15 max-w-[160px] truncate focus:outline-none focus:border-eco-forest"
            >
              {devices.map((d) => (
                <option key={d.deviceId} value={d.deviceId}>
                  {d.label}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            className="p-2 rounded-xl bg-eco-warm hover:bg-eco-soft text-eco-forest border border-emerald-900/10 transition-colors"
            aria-label={soundEnabled ? 'Matikan suara kamera' : 'Nyalakan suara kamera'}
            title={soundEnabled ? 'Suara Kamera Aktif' : 'Suara Kamera Mati'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </div>
      </div>

      {/* Main Capture Action Bar */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {!isCapturingSequence ? (
          <>
            <button
              type="button"
              onClick={onStartCapture}
              className="flex-1 py-4 px-6 rounded-2xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-base shadow-md transition-all flex items-center justify-center gap-2.5 active:scale-[0.99]"
            >
              <Camera className="w-5 h-5 text-eco-lime" />
              <span>
                {singleRetakeSlot !== null
                  ? `Ambil Ulang Foto #${singleRetakeSlot + 1}`
                  : 'Mulai Sesi Foto (3 Pose Otomatis)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="py-4 px-5 rounded-2xl bg-eco-soft hover:bg-eco-leaf/25 text-eco-forest border border-eco-leaf/40 font-extrabold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>Unggah Foto</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onCancelCapture}
            className="w-full py-4 px-6 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-base shadow-md transition-all flex items-center justify-center gap-2"
          >
            <XCircle className="w-5 h-5" />
            <span>Batalkan Sesi Hitung Mundur</span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple={singleRetakeSlot === null}
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              onUploadFallback(e.target.files);
              e.target.value = '';
            }
          }}
        />
      </div>
    </div>
  );
};
