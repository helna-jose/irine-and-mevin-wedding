import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photos = weddingConfig.gallery;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % photos.length
    );
  }, [photos.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  if (!photos.length) return null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-ivory px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center sm:mb-14"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-deep">
            Cherished Moments
          </p>
          <h2 className="font-serif text-4xl font-medium text-maroon-deep sm:text-5xl md:text-[3.4rem]">
            Photo Album
          </h2>
          <FloralDivider className="mt-5 text-gold" />
        </motion.div>

        {/* Clean Responsive Grid (no category filters, full uncropped 3:4 framing) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (index % 2) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-gold/35 bg-parchment/45 p-2 shadow-[0_14px_38px_rgba(90,26,38,0.08)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photo ${index + 1}: ${photo.alt}`}
                className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Subtle Hover Expand Affordance */}
                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-maroon-deep/45 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/55 bg-maroon-deep/60 text-ivory backdrop-blur-sm">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Accessible Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F070C]/92 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold-light/45 bg-maroon-deep/75 text-ivory transition-colors hover:bg-maroon sm:right-7 sm:top-7"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold-light/45 bg-maroon-deep/75 text-ivory transition-colors hover:bg-maroon sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Photo Stage */}
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[78vh] w-auto rounded-xl border border-gold/45 object-contain shadow-2xl"
              />
              <p className="mt-4 text-xs uppercase tracking-[0.26em] text-gold-light/90">
                {lightboxIndex + 1} / {photos.length}
              </p>
            </motion.div>

            {/* Next Button */}
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold-light/45 bg-maroon-deep/75 text-ivory transition-colors hover:bg-maroon sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
