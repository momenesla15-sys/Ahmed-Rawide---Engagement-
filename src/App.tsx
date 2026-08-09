import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { PetalCanvas } from './components/PetalCanvas';
import { AudioPlayer } from './components/AudioPlayer';
import { EnvelopeModal } from './components/EnvelopeModal';
import { LanguageToggle } from './components/LanguageToggle';
import { HeroSection } from './components/HeroSection';
import { PhotoShowcase } from './components/PhotoShowcase';
import { CountdownCalendar } from './components/CountdownCalendar';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { GuestbookSection } from './components/GuestbookSection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#f5f2ed] text-[#3d2b1f] font-cormorant selection:bg-[#c5a059]/30 selection:text-[#3d2b1f] overflow-x-hidden">
        {/* Background Falling Petals Particle Effect */}
        <PetalCanvas active={true} />

        {/* Opening Envelope Modal Overlay */}
        <EnvelopeModal onOpen={handleOpenInvitation} />

        {/* Floating Language Switcher Toggle */}
        {isOpened && <LanguageToggle />}

        {/* Floating Audio Controller */}
        <AudioPlayer autoStart={isOpened} />

        {/* Main Single-Page Content Flow */}
        <main className={`relative z-10 transition-opacity duration-1000 ${isOpened ? 'opacity-100' : 'opacity-90'}`}>
          <HeroSection />
          <PhotoShowcase />
          <CountdownCalendar />
          <VenueSection />
          <RsvpSection />
          <GuestbookSection />
          <FooterSection />
        </main>
      </div>
    </LanguageProvider>
  );
}

