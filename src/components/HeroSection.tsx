import { motion } from 'framer-motion';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';

interface HeroSectionProps {
  isRevealed: boolean;
}

export function HeroSection({ isRevealed }: HeroSectionProps) {
  const scrollToNext = () => {
    const el = document.getElementById('countdown');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="welcome"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-maroon-deep px-5 pb-20 pt-14 text-center text-ivory sm:px-8 sm:pb-24 sm:pt-16"
    >
      {/* Full-bleed Couple Hero Photograph */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={isRevealed ? { scale: 1 } : { scale: 1.07 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={weddingConfig.heroImage}
          alt={`${weddingConfig.couple.bride.fullName} and ${weddingConfig.couple.groom.fullName}`}
          className="h-full w-full object-cover object-[50%_46%]"
        />
        {/* Gentle top & bottom vignette so faces remain bright and unobstructed */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(42, 10, 17, 0.62) 0%, rgba(42, 10, 17, 0.28) 28%, rgba(42, 10, 17, 0.14) 50%, rgba(42, 10, 17, 0.52) 74%, rgba(36, 8, 14, 0.90) 100%)',
          }}
        />
      </motion.div>

      {/* Subtle architectural hairline frame inset */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-gold-light/25 sm:inset-7 md:inset-10"
      />

      {/* Upper Block: Salutation & Couple Names (framed over the soft canopy) */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center pt-2 sm:pt-4">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-3 text-[11px] font-medium uppercase tracking-[0.34em] text-gold-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:mb-4 sm:text-xs"
        >
          {weddingConfig.openingText}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl font-light leading-[1.06] tracking-wide text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-7xl md:text-[5.2rem]"
        >
          <span>{weddingConfig.couple.bride.firstName}</span>
          <span className="mx-3 inline-block font-script text-4xl font-normal text-gold-light sm:mx-5 sm:text-6xl md:text-7xl">
            &amp;
          </span>
          <span>{weddingConfig.couple.groom.firstName}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.7 }}
          transition={{ duration: 0.9, delay: 0.48 }}
          className="mt-4 w-full max-w-[220px] sm:mt-5 sm:max-w-xs"
        >
          <FloralDivider className="text-gold-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" />
        </motion.div>
      </div>

      {/* Center Breathing Space so the couple's portrait shines unobstructed */}
      <div className="relative z-10 min-h-[26vh] flex-1 sm:min-h-[30vh]" aria-hidden="true" />

      {/* Lower Block: Romantic Tagline, Date Pill & CTA */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.62 }}
          className="mx-auto max-w-xl font-serif text-lg italic leading-relaxed text-blush-soft drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)] sm:text-2xl"
        >
          {weddingConfig.tagline}
        </motion.p>

        {/* Wedding Date & Venue Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.78 }}
          className="mt-6 flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-gold-light/40 bg-maroon-deep/60 px-6 py-3.5 backdrop-blur-sm sm:mt-7 sm:flex-row sm:gap-6 sm:rounded-full sm:px-8"
        >
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory sm:text-[13px]">
            <Calendar className="h-4 w-4 text-gold-light" />
            <span>
              {weddingConfig.displayDay}, {weddingConfig.displayDate}
            </span>
          </div>
          <span className="hidden h-4 w-px bg-gold-light/40 sm:block" aria-hidden="true" />
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blush-soft sm:text-[13px]">
            <MapPin className="h-4 w-4 text-gold-light" />
            <span>{weddingConfig.heroVenueName}</span>
          </div>
        </motion.div>

        {/* Subtle Explore Schedule Action */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.85, delay: 0.92 }}
          className="mt-6"
        >
          <a
            href="#events"
            className="inline-flex items-center gap-2 rounded-full border border-gold-light/70 bg-gold/25 px-7 py-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory backdrop-blur-sm transition-all duration-300 hover:bg-gold hover:text-maroon-deep"
          >
            View Celebrations
          </a>
        </motion.div>
      </div>

      {/* Elegant Scroll-Down Cue */}
      <motion.button
        type="button"
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 1.15 }}
        aria-label="Scroll to countdown"
        className="group absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-gold-light/90 transition-colors hover:text-ivory sm:bottom-6"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <div className="relative h-7 w-px overflow-hidden bg-gold-light/30">
          <div className="scroll-line absolute inset-0 bg-gold-light" />
        </div>
        <ChevronDown className="-mt-2 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
      </motion.button>
    </section>
  );
}
