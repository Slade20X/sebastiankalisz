import { ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export default function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (overlayRef.current) {
      overlayRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(255,31,112,0.16), rgba(124,58,237,0.08) 45%, transparent 70%)`;
    }
  };

  const handleMouseLeave = () => {
    if (overlayRef.current) {
      overlayRef.current.style.background = 'transparent';
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative isolate overflow-hidden ${className}`}
    >
      <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
