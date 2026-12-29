import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, CrossEmblem, FloralDivider } from './Ornaments';

interface OpeningEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
  /** Called synchronously inside the click gesture so mobile browsers allow audio */
  onStartMusic?: () => void;
}

export function OpeningEnvelope({
  isOpen,
  onOpen,
  onStartMusic,
}: OpeningEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Always reset envelope animation state when replaying the invitation
  useEffect(() => {
    if (!isOpen) {
      setIsOpening(false);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isOpen]);

  const handleOpen = () => {
    if (isOpening) return;
    onStartMusic?.();
    setIsOpening(true);
    // Let the wax seal and envelope flap animation play smoothly before revealing the hero
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onOpen();
    }, 850);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#3B0E17] px-4 py-6 sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Opening Card"
        >
          {/* Subtle atmospheric backdrop glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(201, 164, 92, 0.2) 0%, rgba(90, 26, 38, 0.55) 45%, rgba(40, 8, 15, 0.96) 100%)',
            }}
          />

          {/* Decorative outer palace lattice texture */}
          <div className="pointer-events-none absolute inset-0 opacity-20 bg-maroon-ornate" />

          {/* Corner gold filigree on viewport frame */}
          <CornerFlourish className="pointer-events-none fixed left-3 top-3 h-20 w-20 text-gold-light/70 sm:left-6 sm:top-6 sm:h-28 sm:w-28" />
          <CornerFlourish className="pointer-events-none fixed right-3 top-3 h-20 w-20 rotate-90 text-gold-light/70 sm:right-6 sm:top-6 sm:h-28 sm:w-28" />
          <CornerFlourish className="pointer-events-none fixed bottom-3 left-3 h-20 w-20 -rotate-90 text-gold-light/70 sm:bottom-6 sm:left-6 sm:h-28 sm:w-28" />
          <CornerFlourish className="pointer-events-none fixed bottom-3 right-3 h-20 w-20 rotate-180 text-gold-light/70 sm:bottom-6 sm:right-6 sm:h-28 sm:w-28" />

          {/* Digital Invitation Card / Envelope Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={
              isOpening
                ? { scale: 1.06, opacity: 0, y: -24 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: isOpening ? 0.72 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[540px] perspective-[1200px]"
          >
            {/* Outer Envelope Backing */}
            <div className="relative rounded-2xl border border-gold/55 bg-[#FBF7F0] p-2.5 shadow-[0_30px_90px_rgba(12,2,5,0.65)] sm:p-3.5">
              {/* Inner letterpress hairline frame */}
              <div className="relative overflow-hidden rounded-xl border border-gold/45 bg-gradient-to-b from-[#FCF9F3] via-[#FBF7F0] to-[#F4E9E3] px-6 py-10 text-center sm:px-12 sm:py-14">
                {/* Envelope Top Triangular Flap Overlay (animates upward on click) */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: 0 }}
                  animate={isOpening ? { rotateX: -165, opacity: 0.25 } : { rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#EFE3D2]/90 via-[#F6EEE2]/65 to-transparent"
                >
                  <svg
                    viewBox="0 0 500 112"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M0 0 L250 100 L500 0"
                      fill="none"
                      stroke="#C9A45C"
                      strokeOpacity="0.48"
                      strokeWidth="1.2"
                    />
                  </svg>
                </motion.div>

                {/* Card corner botanical flourishes */}
                <CornerFlourish className="pointer-events-none absolute left-2 top-2 h-14 w-14 text-gold/80 sm:h-16 sm:w-16" />
                <CornerFlourish className="pointer-events-none absolute right-2 top-2 h-14 w-14 rotate-90 text-gold/80 sm:h-16 sm:w-16" />
                <CornerFlourish className="pointer-events-none absolute bottom-2 left-2 h-14 w-14 -rotate-90 text-gold/80 sm:h-16 sm:w-16" />
                <CornerFlourish className="pointer-events-none absolute bottom-2 right-2 h-14 w-14 rotate-180 text-gold/80 sm:h-16 sm:w-16" />

                {/* Wax Seal Monogram */}
                <motion.div
                  animate={isOpening ? { scale: 0.78, rotate: -10, opacity: 0 } : { scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.42, ease: 'easeOut' }}
                  className="relative z-10 mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-light/70 wax-seal sm:mb-6 sm:h-24 sm:w-24"
                >
                  <div className="flex h-[84%] w-[84%] items-center justify-center rounded-full border border-gold-light/40">
                    <span className="font-serif text-xl italic tracking-wider text-gold-light sm:text-2xl">
                      {weddingConfig.monogram}
                    </span>
                  </div>
                </motion.div>

                {/* Subtle Heirloom Cross */}
                <CrossEmblem className="relative z-10 mx-auto mb-3 h-7 w-5 text-gold-deep/85" />

                {/* Opening Salutation */}
                <p className="relative z-10 mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-maroon/80 sm:text-xs">
                  {weddingConfig.openingText}
                </p>

                {/* Bride & Groom Names */}
                <h1 className="relative z-10 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-maroon-deep sm:text-5xl md:text-[3.5rem]">
                  <span className="block">{weddingConfig.couple.bride.firstName}</span>
                  <span className="my-1 block font-script text-3xl font-normal text-gold-deep sm:my-1.5 sm:text-4xl">
                    &amp;
                  </span>
                  <span className="block">{weddingConfig.couple.groom.firstName}</span>
                </h1>

                <FloralDivider className="relative z-10 my-5 text-gold sm:my-6" />

                {/* Wedding Date & City */}
                <div className="relative z-10 mb-8 space-y-1.5 sm:mb-9">
                  <p className="font-serif text-lg font-medium tracking-[0.12em] uppercase text-maroon sm:text-xl">
                    {weddingConfig.displayDate}
                  </p>
                  <p className="text-xs uppercase tracking-[0.24em] text-muted">
                    {weddingConfig.city}
                  </p>
                </div>

                {/* Primary CTA: Open Invitation */}
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative z-10 inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-gold/80 bg-maroon px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory shadow-[0_12px_30px_rgba(90,26,38,0.28)] transition-colors duration-300 hover:bg-maroon-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:px-10 sm:py-4"
                >
                  <MailOpen className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <span>Open Invitation</span>
                  <Sparkles className="h-3.5 w-3.5 text-gold-light/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </motion.button>

                <p className="relative z-10 mt-5 text-[11px] text-muted/85">
                  Tap to unveil our wedding celebration
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
