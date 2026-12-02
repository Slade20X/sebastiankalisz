import { motion } from 'framer-motion';

const SUIT_SYMBOLS = [
  { symbol: '♠', top: '8%', left: '6%', size: 64, color: 'text-neon-blue', delay: 0, mobile: true },
  { symbol: '♦', top: '22%', left: '88%', size: 48, color: 'text-neon-violet', delay: 0.6, mobile: false },
  { symbol: '♣', top: '68%', left: '4%', size: 56, color: 'text-neon-magenta', delay: 1.1, mobile: false },
  { symbol: '♥', top: '80%', left: '92%', size: 60, color: 'text-neon-blue', delay: 0.4, mobile: true },
  { symbol: '♠', top: '45%', left: '50%', size: 40, color: 'text-neon-violet', delay: 1.6, mobile: false },
  { symbol: '♦', top: '5%', left: '45%', size: 36, color: 'text-neon-magenta', delay: 0.9, mobile: false },
];

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.3 + 4) % 100}%`,
  size: 2 + (i % 3),
  duration: 8 + (i % 5) * 1.5,
  delay: (i % 6) * 0.7,
  mobile: i % 3 === 0,
}));

export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void-950">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 15% 0%, rgba(31, 221, 255, 0.16), transparent 60%), radial-gradient(ellipse 70% 60% at 90% 20rgba(58, 237, 192, 0.18)18), transparent 60%), radial-gradient(ellipse 70% 70% at 50% 100%, rgba(217,27,255,0.12), transparent 60%), linear-gradient(180deg, #08070D 0%, #0B0912 45%, #160D22 100%)',
        }}
      />

      <div
        className="absolute inset-0 bg-grid-pattern opacity-40 [background-size:52px_52px]"
        style={{ maskImage: 'radial-gradient(ellipse 70% 60% at 50% 20%, black 0%, transparent 75%)' }}
      />

      <motion.div
        className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-neon-blue/25 blur-[100px] animate-float-slow"
        aria-hidden
      />
      <motion.div
        className="absolute right-[-6rem] top-1/3 h-96 w-96 rounded-full bg-neon-violet/20 blur-[120px] animate-float"
        aria-hidden
      />
      <motion.div
        className="absolute left-1/3 bottom-10 hidden h-80 w-80 rounded-full bg-neon-magenta/15 blur-[110px] animate-float-slow sm:block"
        aria-hidden
      />

      {SUIT_SYMBOLS.map((suit, index) => (
        <span
          key={index}
          className={`absolute select-none font-bold leading-none ${suit.color} ${
            suit.mobile ? '' : 'hidden sm:inline'
          } animate-float-slow`}
          style={{
            top: suit.top,
            left: suit.left,
            fontSize: suit.size,
            opacity: 0.07,
            animationDelay: `${suit.delay}s`,
          }}
        >
          {suit.symbol}
        </span>
      ))}

      {PARTICLES.map((particle) => (
        <span
          key={particle.id}
          className={`absolute bottom-0 rounded-full bg-neon-blue/50 animate-float ${
            particle.mobile ? '' : 'hidden sm:block'
          }`}
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            boxShadow: '0 0 8px rgba(31, 221, 255, 0.6)',
          }}
        />
      ))}

      <div className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void-950" />
    </div>
  );
}
