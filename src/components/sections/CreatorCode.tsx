import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { streamerConfig } from '@/config/streamer';
import { useToast } from '@/context/ToastContext';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';

export default function CreatorCode() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(streamerConfig.creatorCode);
      setCopied(true);
      showToast(`Skopiowano kod: ${streamerConfig.creatorCode}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Nie udało się skopiować kodu');
    }
  };

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-void-800/60 to-void-900/80 p-10 text-center backdrop-blur-xl sm:p-16">
          <div className="absolute -inset-20 -z-10 animate-pulse-glow bg-gradient-to-r from-neon-pink/15 via-secondary-500/10 to-neon-violet/15 blur-3xl" />

          <SectionLabel>Kod twórcy</SectionLabel>

          <div className="relative mx-auto mt-10 flex w-fit items-center justify-center">
            <div className="absolute -inset-6 animate-spin-slow rounded-full bg-gradient-to-tr from-neon-pink via-secondary-400 to-neon-violet opacity-30 blur-2xl" />
            <div className="absolute -inset-2 rounded-3xl border border-neon-pink/30" />
            <motion.h2
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative px-10 py-6 text-6xl font-extrabold tracking-tight text-gradient-neon sm:text-8xl"
            >
              {streamerConfig.creatorCode}
            </motion.h2>
          </div>

          <p className="mx-auto mt-8 max-w-xl text-lg text-gray-400">
            Użyj mojego kodu u partnerów i odbierz dostępne bonusy.
          </p>

          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-neon-pink to-secondary-400 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-neon-pink transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,31,112,0.6)]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" /> Skopiowano
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Kopiuj kod
              </>
            )}
          </motion.button>
        </Reveal>
      </div>
    </section>
  );
}
