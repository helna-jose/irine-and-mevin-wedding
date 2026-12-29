import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, FloralDivider, RoyalFloralCrest } from './Ornaments';

interface ClosingSectionProps {
  onReplayOpening: () => void;
}

export function ClosingSection({ onReplayOpening }: ClosingSectionProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="blessings"
      className="relative overflow-hidden bg-maroon-ornate px-5 py-24 text-center text-ivory sm:px-8 sm:py-32"
    >
      {/* Top ornamental hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

      {/* Subtle corner flourishes */}
      <CornerFlourish className="pointer-events-none absolute left-4 top-4 h-16 w-16 text-gold-light/35 sm:left-8 sm:top-8 sm:h-24 sm:w-24" />
      <CornerFlourish className="pointer-events-none absolute right-4 top-4 h-16 w-16 rotate-90 text-gold-light/35 sm:right-8 sm:top-8 sm:h-24 sm:w-24" />
      <CornerFlourish className="pointer-events-none absolute bottom-4 left-4 h-16 w-16 -rotate-90 text-gold-light/35 sm:bottom-8 sm:left-8 sm:h-24 sm:w-24" />
      <CornerFlourish className="pointer-events-none absolute bottom-4 right-4 h-16 w-16 rotate-180 text-gold-light/35 sm:bottom-8 sm:right-8 sm:h-24 sm:w-24" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        {/* Ornamental Floral Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mx-auto mb-6 w-44 text-gold-light sm:w-52"
        >
          <RoyalFloralCrest />
        </motion.div>

        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.32em] text-gold-light/90">
          {weddingConfig.closing.blessingLine}
        </p>

        {/* Required Exact Closing Message */}
        <h2 className="font-serif text-3xl font-light italic leading-snug text-ivory sm:text-4xl md:text-[2.75rem]">
          {weddingConfig.closing.message}
        </h2>

        <FloralDivider className="my-8 text-gold-light" />

        {/* Couple Names */}
        <p className="font-serif text-4xl font-medium tracking-wide text-gold-gradient sm:text-5xl">
          {weddingConfig.couple.bride.firstName}{' '}
          <span className="font-script text-3xl font-normal text-gold-light sm:text-4xl">
            &amp;
          </span>{' '}
          {weddingConfig.couple.groom.firstName}
        </p>

        {/* Wedding Date & Venue */}
        <p className="mt-4 text-xs uppercase tracking-[0.28em] text-blush-soft/90 sm:text-[13px]">
          {weddingConfig.displayDate} &bull; {weddingConfig.city}
        </p>

        <p className="mt-2 font-serif text-lg italic text-gold-light/85">
          {weddingConfig.closing.familiesSignature}
        </p>

        <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-blush-soft/65">
          {weddingConfig.hashtag}
        </p>

        {/* Closing Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-light/45 bg-maroon-deep/55 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-sm transition-colors hover:border-gold-light hover:bg-maroon-light/60"
          >
            <ArrowUp className="h-3.5 w-3.5 text-gold-light" />
            <span>Back to Top</span>
          </button>

          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-light/30 bg-transparent px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light/90 transition-colors hover:border-gold-light/70 hover:text-ivory"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Replay Invitation</span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
