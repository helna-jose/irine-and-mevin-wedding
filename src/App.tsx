import { useCallback, useRef, useState } from 'react';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { FloatingPetals } from './components/Ornaments';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { WishesSection } from './components/WishesSection';
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';
import { weddingConfig } from './config/weddingConfig';

const MUSIC_START_TIME = weddingConfig.music.startTimeSeconds ?? 0;

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  // Shared audio state so music starts synchronously on "Open Invitation" click
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasSeekedInitialRef = useRef(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);

  const seekToStartIfNeeded = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasSeekedInitialRef.current || MUSIC_START_TIME <= 0) return;
    if (audio.readyState >= 1) {
      const target =
        Number.isFinite(audio.duration) && audio.duration > MUSIC_START_TIME
          ? MUSIC_START_TIME
          : 0;
      audio.currentTime = target;
      hasSeekedInitialRef.current = true;
    }
  }, []);

  const handleAudioLoadedMetadata = useCallback(() => {
    seekToStartIfNeeded();
  }, [seekToStartIfNeeded]);

  const handleAudioEnded = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const target =
      Number.isFinite(audio.duration) && audio.duration > MUSIC_START_TIME
        ? MUSIC_START_TIME
        : 0;
    audio.currentTime = target;
    audio
      .play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => setIsMusicPlaying(false));
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    setHasAudioError(false);
    audio.volume = 0.45;
    seekToStartIfNeeded();
    audio
      .play()
      .then(() => {
        seekToStartIfNeeded();
        setIsMusicPlaying(true);
      })
      .catch(() => {
        setIsMusicPlaying(false);
      });
  }, [seekToStartIfNeeded]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsMusicPlaying(false);
      return;
    }
    setHasAudioError(false);
    seekToStartIfNeeded();
    audio
      .play()
      .then(() => {
        seekToStartIfNeeded();
        setIsMusicPlaying(true);
      })
      .catch(() => {
        setHasAudioError(true);
        setIsMusicPlaying(false);
      });
  }, [seekToStartIfNeeded]);

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayOpening = () => {
    // Jump cleanly to top so the reopened card displays cleanly and resets animation state
    window.scrollTo({ top: 0, behavior: 'auto' });
    setReplayCount((count) => count + 1);
    setIsInvitationOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-ivory text-ink">
      {/* Full-Screen Digital Wedding Invitation Opening Experience */}
      <OpeningEnvelope
        key={replayCount}
        isOpen={isInvitationOpen}
        onOpen={handleOpenInvitation}
        onStartMusic={startMusic}
      />

      {/* Subtle Floating Ivory & Blush Rose Petals */}
      {isInvitationOpen && <FloatingPetals />}

      {/* Main Wedding Invitation */}
      <main
        className={
          isInvitationOpen ? 'opacity-100' : 'h-screen overflow-hidden opacity-0'
        }
        aria-hidden={!isInvitationOpen}
      >
        <HeroSection isRevealed={isInvitationOpen} />
        <CountdownSection />
        <EventsSection />
        <GallerySection />
        <WishesSection />
      </main>

      {isInvitationOpen && <ClosingSection onReplayOpening={handleReplayOpening} />}

      {/* Persistent Background Music Control (starts on Open Invitation click at 20s) */}
      <MusicPlayer
        audioRef={audioRef}
        visible={isInvitationOpen}
        isPlaying={isMusicPlaying}
        hasError={hasAudioError}
        onToggle={toggleMusic}
        onPlayStateChange={setIsMusicPlaying}
        onLoadedMetadata={handleAudioLoadedMetadata}
        onEnded={handleAudioEnded}
        onError={() => {
          setHasAudioError(true);
          setIsMusicPlaying(false);
        }}
      />
    </div>
  );
}
