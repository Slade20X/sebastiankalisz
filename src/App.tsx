import { useState } from 'react';
import { ToastProvider } from '@/context/ToastContext';
import BackgroundFX from '@/components/effects/BackgroundFX';
import CursorSpotlight from '@/components/effects/CursorSpotlight';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Partners from '@/components/sections/Partners';
import Giveaway from '@/components/sections/Giveaway';
import Stream from '@/components/sections/Stream';
import Contact from '@/components/sections/Contact';
import AgeGate from '@/components/ui/AgeGate';
import MusicPlayer from '@/components/ui/MusicPlayer';

export default function App() {
  const [isVerified, setIsVerified] = useState(false);

  return (
    <ToastProvider>
      {/* Muzyka odtwarza się OD RAZU, niezależnie od weryfikacji wieku */}
      <MusicPlayer 
        audioSrc="muzykaa.mp3"
        volume={0.6}
        loop={true}
        startDelay={500} // 0.5 sekundy opóźnienia
      />

      {!isVerified && <AgeGate onVerified={() => setIsVerified(true)} />}
      
      {isVerified && (
        <>
          <BackgroundFX />
          <CursorSpotlight />
          <Navbar />
          <main className="relative">
            <Hero />
            <Partners />
            <Giveaway />
            <Stream />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </ToastProvider>
  );
}
