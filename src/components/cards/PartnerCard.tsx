import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Partner } from '@/config/streamer';
import SpotlightCard from '@/components/effects/SpotlightCard';
import { useToast } from '@/context/ToastContext';

interface PartnerCardProps {
  partner: Partner;
  index: number;
}

export default function PartnerCard({ partner, index }: PartnerCardProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopyCode = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(partner.code);
      setCopied(true);
      showToast(`Skopiowano kod: ${partner.code}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Nie udało się skopiować kodu');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full justify-center"
    >
      <SpotlightCard className="w-full max-w-2xl rounded-3xl">
        <div
          className="group relative w-full overflow-hidden rounded-3xl border-2 border-white/10 bg-gradient-to-b from-void-800/80 to-void-900/90 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-neon-pink/60 hover:shadow-2xl hover:shadow-neon-pink/20"
          style={{
            boxShadow: 'inset 0 0 80px rgba(255,31,112,0.05)',
          }}
        >
          {/* Tło z efektem glow */}
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at 50% 0%, ${partner.accentFrom}33, transparent 70%)`,
            }}
          />

          {/* ============================================================ */}
          {/* ŁADNA RAMKA */}
          {/* ============================================================ */}
          
          {/* Górna linia z gradientem */}
          <div className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-neon-pink to-transparent opacity-80" />
          
          {/* Dolna linia z gradientem */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-neon-pink/50 to-transparent opacity-60" />
          
          {/* Lewa linia pionowa */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-pink/30 via-neon-pink/10 to-transparent" />
          
          {/* Prawa linia pionowa */}
          <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-neon-pink/10 to-neon-pink/30" />

          {/* Rogi - lewy górny */}
          <div className="absolute left-0 top-0 h-10 w-10 border-l-[3px] border-t-[3px] border-neon-pink/40 rounded-tl-2xl" />
          
          {/* Rogi - prawy górny */}
          <div className="absolute right-0 top-0 h-10 w-10 border-r-[3px] border-t-[3px] border-neon-pink/40 rounded-tr-2xl" />
          
          {/* Rogi - lewy dolny */}
          <div className="absolute bottom-0 left-0 h-10 w-10 border-b-[3px] border-l-[3px] border-neon-pink/40 rounded-bl-2xl" />
          
          {/* Rogi - prawy dolny */}
          <div className="absolute bottom-0 right-0 h-10 w-10 border-b-[3px] border-r-[3px] border-neon-pink/40 rounded-br-2xl" />

          {/* Świecące kropki w rogach */}
          <div className="absolute -left-1 -top-1 h-3 w-3 rounded-full bg-neon-pink shadow-lg shadow-neon-pink/50" />
          <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-neon-pink shadow-lg shadow-neon-pink/50" />
          <div className="absolute -bottom-1 -left-1 h-3 w-3 rounded-full bg-neon-pink/60 shadow-lg shadow-neon-pink/30" />
          <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-neon-pink/60 shadow-lg shadow-neon-pink/30" />

          {/* ============================================================ */}
          {/* KONIEC RAMKI */}
          {/* ============================================================ */}

          <div className="relative flex flex-col items-center text-center">
            {/* ============================================================ */}
            {/* LOGO / ZDJĘCIE - PROSTE MIEJSCE */}
            {/* ============================================================ */}
            <div className="relative -mt-2 mb-4">
              <div
                className="relative h-28 w-28 overflow-hidden rounded-2xl border-2 border-white/10 transition-all duration-500 group-hover:border-neon-pink/50 group-hover:shadow-lg group-hover:shadow-neon-pink/20"
                style={{
                  background: `linear-gradient(135deg, ${partner.accentFrom}40, ${partner.accentTo}40)`,
                }}
              >
                {/* ============================================================ */}
                {/* 🔽🔽🔽 WPISZ ŚCIEŻKĘ DO SWOJEGO LOGO 🔽🔽🔽 */}
                {/* ============================================================ */}
                <img
                  src="https://i.imgur.com/JlB55z7.png"  // <--- ZMIEŃ NA SWOJĄ ŚCIEŻKĘ
                  alt={partner.name}
                  className="h-full w-full object-contain p-2"
                />
                {/* ============================================================ */}
                {/* 🔼🔼🔼 KONIEC MIEJSCA NA LOGO 🔼🔼🔼 */}
                {/* ============================================================ */}
              </div>
              
              {/* Ozdobny pierścień wokół logo */}
              <div className="absolute -inset-1.5 rounded-2xl border-2 border-neon-pink/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              {/* Mały błysk w tle logo */}
              <div className="absolute -inset-4 rounded-2xl bg-neon-pink/5 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            {/* ============================================================ */}
            {/* KONIEC MIEJSCA NA LOGO */}
            {/* ============================================================ */}

            {/* Nagłówek z kategorią */}
            <div className="flex w-full items-center justify-center gap-3">
              <span
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-gray-300"
              >
                {partner.category}
              </span>
              {partner.ageRestricted && (
                <span className="rounded-full border border-warning-500/30 bg-warning-500/10 px-2.5 py-0.5 text-[10px] font-bold text-warning-400">
                  18+
                </span>
              )}
            </div>

            {/* Nazwa i opis */}
            <h3 className="relative mt-4 text-3xl font-extrabold text-white">
              {partner.name}
            </h3>
            <p className="relative mt-2 max-w-md text-sm leading-relaxed text-gray-400">
              {partner.description}
            </p>

            {/* Lista bonusów */}
            <ul className="relative mt-5 flex w-full max-w-md flex-col items-start space-y-2">
              {partner.bonuses.map((bonus) => (
                <li key={bonus} className="flex w-full items-center gap-2.5 text-sm text-gray-300">
                  <span
                    className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ background: `${partner.accentFrom}25` }}
                  >
                    <Check className="h-3 w-3" style={{ color: partner.accentFrom }} />
                  </span>
                  <span className="text-left">{bonus}</span>
                </li>
              ))}
            </ul>

            {/* Kod twórcy */}
            <div className="relative mt-6 flex w-full max-w-md items-center justify-between rounded-xl border border-white/10 bg-black/40 px-5 py-3.5 backdrop-blur-sm">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500">Kod twórcy</p>
                <p className="text-xl font-extrabold text-gradient-neon tracking-wider">{partner.code}</p>
              </div>
              <button
                onClick={handleCopyCode}
                aria-label="Kopiuj kod"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-300 transition-all hover:border-neon-pink/50 hover:bg-neon-pink/10 hover:text-neon-pink"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            {/* Przycisk CTA */}
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-6 flex w-full max-w-md items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-neon-pink to-secondary-400 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-neon-pink/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,31,112,0.5)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Odbierz bonus <ArrowRight className="h-4 w-4" />
              </span>
              {/* Efekt błysku na przycisku */}
              <div className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}