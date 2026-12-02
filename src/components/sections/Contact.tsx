import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Check, Copy, Mail } from 'lucide-react';
import { streamerConfig } from '@/config/streamer';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { useToast } from '@/context/ToastContext';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(streamerConfig.email);
      setCopied(true);
      showToast('Skopiowano adres email');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Nie udało się skopiować');
    }
  };

  return (
    <section id="kontakt" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionLabel>Współpraca</SectionLabel>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Masz <span className="text-gradient-neon">współpracę?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
            Jeśli chcesz nawiązać współpracę lub masz propozycję biznesową, skontaktuj się ze mną.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12">
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-void-800/60 to-void-900/80 p-8 backdrop-blur-xl sm:p-12">
            <div className="absolute -inset-20 -z-10 animate-pulse-glow bg-gradient-to-r from-neon-blue/10 to-neon-violet/10 blur-3xl" />

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-neon-pink/30 bg-neon-pink/10 text-neon-pink">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Business</p>
                <p className="text-xl font-extrabold text-white">Współpraca i partnerstwa</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary-300" />
                <a
                  href={`mailto:${streamerConfig.email}`}
                  className="text-lg font-bold text-white transition-colors hover:text-neon-pink"
                >
                  {streamerConfig.email}
                </a>
              </div>
              <button
                onClick={handleCopyEmail}
                aria-label="Kopiuj email"
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-300 transition-all hover:border-neon-pink/50 hover:text-neon-pink"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <motion.a
              href={`mailto:${streamerConfig.email}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-pink to-secondary-400 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-neon-pink transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,31,112,0.6)] sm:w-auto sm:px-10"
            >
              Napisz wiadomość <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
