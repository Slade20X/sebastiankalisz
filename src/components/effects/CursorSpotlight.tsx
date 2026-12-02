import { useEffect, useRef, useState } from 'react';

export default function CursorSpotlight() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    setEnabled(isFinePointer);
    if (!isFinePointer) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`;
      }
    };

    window.addEventListener('mousemove', handleMove);

    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Ukrycie klasycznego kursora na całej stronie */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
      
      {/* Tylko kropka - bez glow i bez ring */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[60] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-pink shadow-neon-pink"
      />
    </>
  );
}