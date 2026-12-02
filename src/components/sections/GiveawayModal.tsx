import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Sparkles, Trophy, X } from 'lucide-react';
import { useEffect } from 'react';
import { Skin } from '@/config/streamer';

interface GiveawayModalProps {
  skin: Skin | null;
  onClose: () => void;
}

export default function GiveawayModal({ skin, onClose }: GiveawayModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (skin) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [skin, onClose]);

  if (!skin) return null;

  return (
    <AnimatePresence>
      {skin && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-neon-blue/30 bg-gradient-to-b from-void-800 to-void-900 shadow-neon-blue"
          >
            <div className="absolute -inset-20 -z-10 animate-pulse-glow bg-gradient-to-r from-neon-blue/15 to-neon-violet/15 blur-3xl" />

            <button
              onClick={onClose}
              aria-label="Zamknij"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-gray-300 transition-all hover:border-neon-blue/50 hover:text-neon-blue"
            >
              <X className="h-5 w-5" />
            </button>

            {/* image - lewitowanie + obracanie */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-b from-void-700/50 to-void-900 sm:h-56">
              <div className="absolute inset-0 bg-gradient-to-t from-void-900 via-void-900/20 to-transparent z-10" />
              <motion.img
                src={skin.image}
                alt={skin.name}
                className="h-full w-full object-contain p-6"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{
                  y: {
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              />
              <div className="absolute bottom-4 left-6 z-10">
                <p className="text-sm font-bold uppercase tracking-wide text-primary-300">{skin.weapon}</p>
                <h2 className="text-2xl font-extrabold text-white">{skin.name}</h2>
                <div className="mt-2 flex items-center gap-3">
                  <span className="rounded-full border border-success-500/40 bg-success-500/10 px-3 py-0.5 text-[10px] font-bold uppercase text-success-400">
                    {skin.condition}
                  </span>
                  <span className="text-xl font-extrabold text-gradient-neon">{skin.value}</span>
                </div>
              </div>
            </div>

            <div className="max-h-[40vh] overflow-y-auto p-6">
              <p className="text-sm leading-relaxed text-gray-300">{skin.description}</p>

              {/* rules */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-5">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white">
                  <Trophy className="h-4 w-4 text-neon-blue" /> Zasady udziału
                </h4>
                <ol className="mt-3 space-y-2">
                  {skin.rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-neon-blue/30 text-[10px] font-bold text-neon-blue">
                        {i + 1}
                      </span>
                      {rule}
                    </li>
                  ))}
                </ol>
              </div>

              <a
                href={skin.entryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-blue to-primary-400 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-neon-blue transition-all duration-300 hover:shadow-[0_0_40px_rgba(31,136,255,0.6)]"
              >
                {skin.status === 'Wkrótce' ? (
                  <>
                    <Sparkles className="h-4 w-4" /> Powiadom mnie o starcie
                  </>
                ) : (
                  <>
                    Weź udział <ArrowRight className="h-4 w-4" />
                  </>
                )}
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}