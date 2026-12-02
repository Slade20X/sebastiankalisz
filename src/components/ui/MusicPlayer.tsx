import { useEffect, useRef, useState } from 'react';

interface MusicPlayerProps {
  audioSrc: string;
  volume?: number;
  loop?: boolean;
  startDelay?: number;
}

export default function MusicPlayer({ 
  audioSrc, 
  volume = 0.001, 
  loop = true,
  startDelay = 0
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Tworzymy element audio
    const audio = new Audio(audioSrc);
    audio.loop = loop;
    audio.volume = volume;
    audioRef.current = audio;

    // Próba odtworzenia z opóźnieniem
    const startAudio = () => {
      if (hasStarted) return;
      
      audio.play()
        .then(() => {
          setHasStarted(true);
          console.log('🎵 Muzyka odtwarzana');
        })
        .catch((error) => {
          console.log('⚠️ Autoplay zablokowany, czekam na interakcję...', error);
          // Czekamy na interakcję użytkownika
        });
    };

    // Opóźnione odtwarzanie
    const timer = setTimeout(startAudio, startDelay);

    // Nasłuchiwanie na interakcję użytkownika (jeśli autoplay nie zadziałał)
    const handleInteraction = () => {
      if (!hasStarted && audioRef.current) {
        audioRef.current.play()
          .then(() => {
            setHasStarted(true);
            console.log('🎵 Muzyka odtworzona po interakcji');
          })
          .catch((e) => console.log('❌ Błąd odtwarzania:', e));
      }
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);
    document.addEventListener('keydown', handleInteraction);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, [audioSrc, volume, loop, startDelay, hasStarted]);

  return null;
}