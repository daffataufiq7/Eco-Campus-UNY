import React, { useState, useRef } from 'react';
import {
  Camera,
  Upload,
  Maximize2,
  RotateCcw,
  CheckCircle2,
  FlipHorizontal,
  ZoomIn,
  ZoomOut,
  Move,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { PhotoFrameConfig } from '../../data/photoFrames';
import { CapturedPhotoItem, PhotoAdjustment } from '../../utils/photoComposition';
import { PhotoFilterId, getPhotoFilterById } from '../../utils/photoFilters';
import { FilterSelector } from './FilterSelector';
import { FramePreview } from './FramePreview';
import { FrameSelector } from './FrameSelector';
import { ImageLightbox } from '../common/ImageLightbox';

interface PhotoReviewProps {
  frame: PhotoFrameConfig;
  onSelectFrame: (frame: PhotoFrameConfig) => void;
  photos: (CapturedPhotoItem | null)[];
  selectedFilter: PhotoFilterId;
  onSelectFilter: (filterId: PhotoFilterId) => void;
  mirrorOutput: boolean;
  onToggleMirrorOutput: () => void;
  isComposing: boolean;
  errorMessage: string | null;
  onRetakeSingle: (slotIndex: number) => void;
  onReplaceSingleWithFile: (slotIndex: number, file: File) => void;
  onUpdateAdjustment: (
    slotIndex: number,
    updater: (prev: PhotoAdjustment) => PhotoAdjustment
  ) => void;
  onResetAdjustment: (slotIndex: number) => void;
  onRetakeAll: () => void;
  onFinalizeStrip: () => void;
}

export const PhotoReview: React.FC<PhotoReviewProps> = ({
  frame,
  onSelectFrame,
  photos,
  selectedFilter,
  onSelectFilter,
  mirrorOutput,
  onToggleMirrorOutput,
  isComposing,
  errorMessage,
  onRetakeSingle,
  onReplaceSingleWithFile,
  onUpdateAdjustment,
  onResetAdjustment,
  onRetakeAll,
  onFinalizeStrip,
}) => {
  const [confirmRetakeAll, setConfirmRetakeAll] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const fileInputsRef = useRef<(HTMLInputElement | null)[]>([null, null, null]);
  const filterDef = getPhotoFilterById(selectedFilter);
  const filledCount = photos.filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/15 shadow-eco-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30">
            <Sparkles className="w-3.5 h-3.5 text-eco-secondary" />
            Tahap Review &amp; Penyesuaian Pose
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-2">
            Hasil Fotomu
          </h2>
          <p className="text-xs sm:text-sm text-eco-muted mt-1">
            Periksa ketiga posemu, ganti filter warna, atur posisi foto di dalam frame, atau ambil ulang salah satu foto bila diperlukan.
          </p>
        </div>

        {/* Retake All with Confirmation */}
        <div className="shrink-0">
          {!confirmRetakeAll ? (
            <button
              type="button"
              disabled={isComposing}
              onClick={() => setConfirmRetakeAll(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Semua Foto</span>
            </button>
          ) : (
            <div className="p-2.5 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-2">
              <span className="text-xs font-bold text-red-900">
                Hapus ke-3 foto ini?
              </span>
              <button
                type="button"
                onClick={() => {
                  setConfirmRetakeAll(false);
                  onRetakeAll();
                }}
                className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-extrabold hover:bg-red-700"
              >
                Ya, Ulangi Semua
              </button>
              <button
                type="button"
                onClick={() => setConfirmRetakeAll(false)}
                className="px-3 py-1.5 rounded-xl bg-white text-slate-700 text-xs font-bold border border-slate-200"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-900 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Content Grid: Left 3 Photo Cards + Filter/Mirror Controls (8 cols), Right Complete Strip Preview (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Global Template Frame, Filter & Mirror Output Toolbar */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-900/15 shadow-eco-card space-y-5">
            <FrameSelector
              selectedFrameId={frame.id}
              onSelectFrame={onSelectFrame}
              disabled={isComposing}
            />

            <div className="pt-4 border-t border-slate-100">
              <FilterSelector
                selectedFilter={selectedFilter}
                onSelectFilter={onSelectFilter}
                disabled={isComposing}
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-eco-muted">
                <strong>Orientasi Cermin (Mirror):</strong> Berlaku hanya pada foto, tidak membalik teks atau logo frame EcoCampus.
              </div>
              <button
                type="button"
                onClick={onToggleMirrorOutput}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                  mirrorOutput
                    ? 'bg-eco-soft text-eco-forest border-eco-leaf/40'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <FlipHorizontal className="w-4 h-4" />
                <span>Mirror Foto: {mirrorOutput ? 'Aktif' : 'Normal'}</span>
              </button>
            </div>
          </div>

          {/* 3 Individual Photo Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[0, 1, 2].map((slotIdx) => {
              const photo = photos[slotIdx];
              const adj = photo?.adjustment || {
                offsetX: 0,
                offsetY: 0,
                zoom: 1,
              };

              return (
                <div
                  key={slotIdx}
                  className="bg-white rounded-3xl p-4 border border-emerald-900/15 shadow-eco-card flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest text-xs font-extrabold">
                        Foto #{slotIdx + 1}
                      </span>
                      {photo ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-eco-organic">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Siap
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-amber-700">
                          Belum Diisi
                        </span>
                      )}
                    </div>

                    {/* Photo Preview Container matching frame slot aspect ratio (312 x 241) */}
                    <div
                      className="relative w-full rounded-2xl overflow-hidden bg-slate-900 border border-emerald-900/15"
                      style={{ aspectRatio: '312 / 241' }}
                    >
                      {photo ? (
                        <>
                          <img
                            src={photo.dataUrl}
                            alt={`Pratinjau Foto ${slotIdx + 1}`}
                            className="w-full h-full object-cover transition-transform duration-150"
                            style={{
                              filter: filterDef.cssFilter,
                              transform: `${
                                mirrorOutput ? 'scaleX(-1)' : ''
                              } scale(${adj.zoom}) translate(${
                                adj.offsetX * 15
                              }%, ${adj.offsetY * 15}%)`,
                            }}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxPhoto({
                                url: photo.dataUrl,
                                title: `Foto #${slotIdx + 1} — EcoCampus Photo Booth`,
                              })
                            }
                            className="absolute top-2 right-2 p-1.5 rounded-xl bg-black/60 text-white hover:bg-black/80 transition-colors"
                            aria-label={`Perbesar Foto ${slotIdx + 1}`}
                            title="Lihat Lebih Besar"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-white/70 p-4 text-center">
                          <Camera className="w-6 h-6 mb-1 opacity-60" />
                          <span className="text-xs font-bold">
                            Slot Foto Kosong
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Crop & Reposition Controls */}
                    {photo && (
                      <div className="p-2.5 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-eco-forest">
                          <span className="inline-flex items-center gap-1">
                            <Move className="w-3 h-3 text-eco-secondary" />
                            <span>Atur Posisi &amp; Zoom</span>
                          </span>
                          {(adj.zoom !== 1 ||
                            adj.offsetX !== 0 ||
                            adj.offsetY !== 0) && (
                            <button
                              type="button"
                              onClick={() => onResetAdjustment(slotIdx)}
                              className="text-[10px] font-extrabold text-eco-secondary underline"
                            >
                              Reset Posisi
                            </button>
                          )}
                        </div>

                        {/* Zoom Buttons */}
                        <div className="flex items-center justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateAdjustment(slotIdx, (prev) => ({
                                ...prev,
                                zoom: Math.max(
                                  1,
                                  Number((prev.zoom - 0.1).toFixed(2))
                                ),
                              }))
                            }
                            className="p-1.5 rounded-lg bg-white border border-slate-200 text-eco-forest hover:bg-eco-soft"
                            aria-label="Perkecil zoom"
                          >
                            <ZoomOut className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[11px] font-mono font-bold text-eco-text">
                            {Math.round(adj.zoom * 100)}%
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateAdjustment(slotIdx, (prev) => ({
                                ...prev,
                                zoom: Math.min(
                                  1.6,
                                  Number((prev.zoom + 0.1).toFixed(2))
                                ),
                              }))
                            }
                            className="p-1.5 rounded-lg bg-white border border-slate-200 text-eco-forest hover:bg-eco-soft"
                            aria-label="Perbesar zoom"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Pan X / Y Sliders */}
                        <div className="space-y-1">
                          <label className="flex items-center justify-between text-[10px] font-semibold text-eco-muted">
                            <span>Geser Horizontal</span>
                            <input
                              type="range"
                              min={-1}
                              max={1}
                              step={0.1}
                              value={adj.offsetX}
                              onChange={(e) =>
                                onUpdateAdjustment(slotIdx, (prev) => ({
                                  ...prev,
                                  offsetX: parseFloat(e.target.value),
                                }))
                              }
                              className="w-24 accent-eco-forest"
                            />
                          </label>
                          <label className="flex items-center justify-between text-[10px] font-semibold text-eco-muted">
                            <span>Geser Vertikal</span>
                            <input
                              type="range"
                              min={-1}
                              max={1}
                              step={0.1}
                              value={adj.offsetY}
                              onChange={(e) =>
                                onUpdateAdjustment(slotIdx, (prev) => ({
                                  ...prev,
                                  offsetY: parseFloat(e.target.value),
                                }))
                              }
                              className="w-24 accent-eco-forest"
                            />
                          </label>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Individual Retake & File Replace Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isComposing}
                      onClick={() => onRetakeSingle(slotIdx)}
                      className="py-2 px-2.5 rounded-xl bg-eco-soft hover:bg-eco-leaf/25 text-eco-forest font-extrabold text-xs flex items-center justify-center gap-1.5 border border-eco-leaf/30 transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5 shrink-0" />
                      <span>Ambil Ulang</span>
                    </button>

                    <button
                      type="button"
                      disabled={isComposing}
                      onClick={() => fileInputsRef.current[slotIdx]?.click()}
                      className="py-2 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-eco-text font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5 shrink-0" />
                      <span>Ganti File</span>
                    </button>

                    <input
                      ref={(el) => {
                        fileInputsRef.current[slotIdx] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          onReplaceSingleWithFile(slotIdx, file);
                          e.target.value = '';
                        }
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Complete Strip Live Preview & Finalize CTA (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 sm:p-6 border-2 border-emerald-900/15 shadow-eco-card space-y-5">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              Pratinjau Photo Strip Lengkap
            </span>
            <h3 className="text-lg font-extrabold text-eco-forest mt-0.5">
              {frame.name}
            </h3>
          </div>

          <FramePreview
            frame={frame}
            photos={photos}
            selectedFilter={selectedFilter}
            mirrorOutput={mirrorOutput}
            maxWidthClass="max-w-[220px] sm:max-w-[240px]"
          />

          <button
            type="button"
            disabled={isComposing || filledCount < 3}
            onClick={onFinalizeStrip}
            className="w-full py-4 px-6 rounded-2xl bg-eco-forest hover:bg-eco-secondary disabled:opacity-50 text-white font-extrabold text-base shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            <CheckCircle2 className="w-5 h-5 text-eco-lime" />
            <span>
              {isComposing
                ? 'Menyusun Photo Strip...'
                : 'Selesaikan & Buat Photo Strip'}
            </span>
          </button>

          {filledCount < 3 && (
            <p className="text-xs text-center text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200 font-semibold">
              Lengkapi ketiga slot foto ({filledCount}/3 terisi) untuk membuat photo strip.
            </p>
          )}
        </div>
      </div>

      {lightboxPhoto && (
        <ImageLightbox
          isOpen={Boolean(lightboxPhoto)}
          onClose={() => setLightboxPhoto(null)}
          imageUrl={lightboxPhoto.url}
          title={lightboxPhoto.title}
        />
      )}
    </div>
  );
};
