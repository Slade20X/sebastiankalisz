import { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-neon-pink/25 bg-neon-pink/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-300 ${className}`}
    >
      {children}
    </span>
  );
}
