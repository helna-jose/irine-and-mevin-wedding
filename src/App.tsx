import { useState } from 'react';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { FloatingPetals } from './components/Ornaments';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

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
      </main>

      {isInvitationOpen && <ClosingSection onReplayOpening={handleReplayOpening} />}

      {/* Optional Persistent Background Music Control (Never Autoplays) */}
      <MusicPlayer visible={isInvitationOpen} />
    </div>
  );
}
