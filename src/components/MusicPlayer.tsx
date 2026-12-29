import { useEffect, useState, type RefObject } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface MusicPlayerProps {
  /** Shared audio element so playback can start synchronously on "Open Invitation" click */
  audioRef: RefObject<HTMLAudioElement | null>;
  /** Only show floating player once the main invitation is revealed */
  visible: boolean;
  isPlaying: boolean;
  hasError: boolean;
  onToggle: () => void;
  onPlayStateChange: (playing: boolean) => void;
  onError: () => void;
  onLoadedMetadata?: () => void;
  onEnded?: () => void;
}

export function MusicPlayer({
  audioRef,
  visible,
  isPlaying,
  hasError,
  onToggle,
  onPlayStateChange,
  onError,
  onLoadedMetadata,
  onEnded,
}: MusicPlayerProps) {
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowHint(false), 7500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;
  }, [audioRef]);

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.music.audioUrl}
        preload="metadata"
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
        onError={onError}
        onPause={() => onPlayStateChange(false)}
        onPlay={() => onPlayStateChange(true)}
      />

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 sm:bottom-7 sm:right-7"
          >
            {/* Subtle temporary hint pill */}
            <AnimatePresence>
              {(showHint || hasError) && !isPlaying && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="hidden rounded-full border border-gold/45 bg-ivory/95 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-maroon shadow-md backdrop-blur-sm sm:inline-block"
                >
                  {hasError ? 'Audio unavailable' : 'Play music'}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Play / Pause Floating Royal Control */}
            <button
              type="button"
              onClick={() => {
                setShowHint(false);
                onToggle();
              }}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              aria-pressed={isPlaying}
              title={
                isPlaying
                  ? `Pause: ${weddingConfig.music.title}`
                  : `Play: ${weddingConfig.music.title}`
              }
              className="group relative flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-gold/70 bg-maroon text-gold-light shadow-[0_12px_32px_rgba(59,14,23,0.38)] backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-maroon-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:h-14 sm:w-14"
            >
              {/* Soft outer ring when playing */}
              {isPlaying && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-gold-light/60 animate-ping opacity-35"
                />
              )}

              {hasError ? (
                <VolumeX className="h-5 w-5" />
              ) : isPlaying ? (
                <div className="flex items-center gap-0.5">
                  <span
                    className="eq-bar h-3.5 w-0.5 rounded-full bg-gold-light"
                    style={{ animationDelay: '0s' }}
                  />
                  <span
                    className="eq-bar h-4 w-0.5 rounded-full bg-gold-light"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <span
                    className="eq-bar h-3 w-0.5 rounded-full bg-gold-light"
                    style={{ animationDelay: '0.4s' }}
                  />
                  <Pause className="ml-1 h-3.5 w-3.5 fill-gold-light" />
                </div>
              ) : (
                <div className="flex items-center">
                  <Music className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <Play className="ml-0.5 h-3 w-3 fill-gold-light" />
                </div>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
