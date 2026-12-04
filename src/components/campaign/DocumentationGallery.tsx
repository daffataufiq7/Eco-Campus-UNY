import React, { useState } from 'react';
import { MapPin, Calendar, Camera, AlertCircle, Maximize2 } from 'lucide-react';
import { INSTALLATION_DOCS, InstallationDocumentation } from '../../data/campaignActivities';
import { ImageLightbox } from '../common/ImageLightbox';

export const DocumentationGallery: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<InstallationDocumentation | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
            C. Dokumentasi Implementasi Lapangan
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
            Pemasangan Poster pada 4 Papan Informasi Kampus
          </h2>
          <p className="text-sm text-eco-muted mt-1">
            Dokumentasi pemasangan fisik poster edukasi EcoCampus pada empat papan informasi di lingkungan kampus (DPTEI, DPTSP, Taman Media, dan Gedung RE DPTEI).
          </p>
        </div>
      </div>

      {/* Honest Verification Notice */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>Komitmen Keaslian Dokumentasi:</strong> Sesuai standar integritas akademik, kami tidak menggunakan foto hasil rekayasa AI sebagai bukti implementasi lapangan dan tidak mengarang tanggal pemasangan. Nama pasti keempat papan informasi dan foto dokumentasi asli dikelola secara terpusat di{' '}
          <code>src/data/campaignActivities.ts</code>.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {INSTALLATION_DOCS.map((doc) => {
          const hasPhoto = doc.isPhotoAvailable && !failedImages[doc.id];

          return (
            <div
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden border border-emerald-900/10 shadow-eco-card flex flex-col justify-between"
            >
              <div>
                {/* Photo Area or Honest Pending State */}
                <div className="relative aspect-[4/3] bg-eco-soft border-b border-emerald-900/10 flex items-center justify-center overflow-hidden">
                  {hasPhoto ? (
                    <>
                      <img
                        src={doc.photoPath}
                        alt={doc.verifiedLocationName || doc.locationPlaceholderTitle}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [doc.id]: true }))
                        }
                        className="w-full h-full object-cover cursor-zoom-in"
                        loading="lazy"
                        onClick={() => setSelectedDoc(doc)}
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedDoc(doc)}
                        className="absolute bottom-3 right-3 p-2 rounded-xl bg-black/60 text-white hover:bg-black/80 transition-colors"
                        aria-label="Perbesar foto dokumentasi"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="p-6 text-center space-y-2">
                      <div className="w-12 h-12 rounded-2xl bg-white text-eco-forest flex items-center justify-center mx-auto shadow-sm border border-eco-leaf/30">
                        <Camera className="w-6 h-6" />
                      </div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900">
                        Titik Pemasangan #{doc.cardNumber}
                      </span>
                      <p className="text-xs font-bold text-eco-forest">
                        Menunggu Unggahan Foto Dokumentasi Asli
                      </p>
                      <p className="text-[11px] text-eco-muted leading-snug">
                        <code>{doc.photoPath}</code>
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Details */}
                <div className="p-5 space-y-3">
                  <div className="flex items-start gap-2 lg:min-h-[68px]">
                    <MapPin className="w-4 h-4 text-eco-secondary shrink-0 mt-1" />
                    <div>
                      <span className="text-[11px] font-bold uppercase text-eco-muted block">
                        Lokasi Papan Informasi #{doc.cardNumber}
                      </span>
                      <h3 className="font-extrabold text-eco-forest text-sm sm:text-base leading-snug">
                        {doc.verifiedLocationName || doc.locationPlaceholderTitle}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-eco-muted font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-eco-secondary shrink-0" />
                    <span>
                      Tanggal Pemasangan:{' '}
                      <strong className="text-eco-text">
                        {doc.installationDate || 'Menunggu konfirmasi catatan tim'}
                      </strong>
                    </span>
                  </div>

                  <p className="text-xs text-eco-muted leading-relaxed">
                    {doc.activityDescription}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3 bg-eco-warm border-t border-slate-100 text-[11px] text-slate-500">
                {doc.verificationNote}
              </div>
            </div>
          );
        })}
      </div>

      {selectedDoc && (
        <ImageLightbox
          isOpen={Boolean(selectedDoc)}
          onClose={() => setSelectedDoc(null)}
          imageUrl={selectedDoc.photoPath}
          title={
            selectedDoc.verifiedLocationName || selectedDoc.locationPlaceholderTitle
          }
          caption={selectedDoc.activityDescription}
        />
      )}
    </div>
  );
};
