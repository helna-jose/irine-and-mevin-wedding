import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const targetMs = new Date(targetISO).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.weddingDateISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-maroon-ornate px-5 py-20 text-ivory sm:px-8 sm:py-24"
      aria-live="off"
    >
      {/* Top & Bottom subtle gold ornamental hairlines */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="relative mx-auto max-w-4xl text-center">
        {timeLeft.isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-2xl rounded-2xl border border-gold/40 bg-maroon-deep/55 px-6 py-12 backdrop-blur-sm sm:px-12"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-gold/15 text-gold-light">
              <Heart className="h-6 w-6 fill-gold-light/40" />
            </div>
            <h2 className="font-serif text-4xl font-medium text-gold-light sm:text-5xl">
              {weddingConfig.countdown.completedHeading}
            </h2>
            <FloralDivider className="my-5 text-gold" />
            <p className="font-serif text-xl italic leading-relaxed text-blush-soft/95 sm:text-2xl">
              {weddingConfig.countdown.completedMessage}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-gold-light/90">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{weddingConfig.hashtag}</span>
            </div>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-gold-light">
                Save the Date
              </p>
              <h2 className="font-serif text-4xl font-medium text-ivory sm:text-5xl">
                {weddingConfig.countdown.heading}
              </h2>
              <p className="mt-3 font-serif text-lg italic text-blush-soft/90 sm:text-xl">
                {weddingConfig.countdown.subtitle}
              </p>
              <FloralDivider className="my-6 text-gold-light" />
            </motion.div>

            {/* Countdown Timer Grid */}
            <div
              className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:grid-cols-4 sm:gap-6"
              role="timer"
              aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds until the wedding`}
            >
              {units.map((unit, idx) => (
                <motion.div
                  key={unit.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-gold/40 bg-maroon-deep/55 px-4 py-6 shadow-[0_14px_40px_rgba(20,3,7,0.32)] backdrop-blur-sm sm:py-8"
                >
                  <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold-light/15" />
                  <span className="block font-serif text-5xl font-light tabular-nums leading-none text-gold-gradient sm:text-6xl">
                    {unit.value}
                  </span>
                  <span className="mt-3 block text-[11px] font-medium uppercase tracking-[0.26em] text-blush-soft/85">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.26em] text-gold-light/85">
              {weddingConfig.displayDay} &bull; {weddingConfig.displayDate} &bull; {weddingConfig.city}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
