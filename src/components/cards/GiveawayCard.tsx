import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Trophy } from 'lucide-react';
import { Skin } from '@/config/streamer';
import SpotlightCard from '@/components/effects/SpotlightCard';

interface GiveawayCardProps {
  skin: Skin;
  index: number;
  onJoin: (skin: Skin) => void;
}

const CONDITION_STYLES: Record<string, string> = {
  'Factory New': 'border-success-500/40 bg-success-500/10 text-success-400',
  'Minimal Wear': 'border-primary-300/40 bg-primary-300/10 text-primary-300',
  'Field-Tested': 'border-warning-500/40 bg-warning-500/10 text-warning-400',
  'Well-Worn': 'border-orange-500/40 bg-orange-500/10 text-orange-400',
  'Battle-Scarred': 'border-error-500/40 bg-error-500/10 text-error-400',
};

const STATUS_STYLES: Record<string, string> = {
  Aktywne: 'border-neon-green/40 bg-neon-green/10 text-neon-green',
  Wkrótce: 'border-secondary-400/40 bg-secondary-400/10 text-secondary-400',
  Zakończone: 'border-gray-500/40 bg-gray-500/10 text-gray-400',
};

export default function GiveawayCard({ skin, index, onJoin }: GiveawayCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard className="h-full rounded-3xl">
        <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-void-800/80 to-void-900/90 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-neon-violet/40 hover:shadow-neon-violet">
          {/* top badges */}
          <div className="absolute left-4 top-4 z-20 flex flex-col gap-2">
            <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${CONDITION_STYLES[skin.condition]}`}>
              {skin.condition}
            </span>
            <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLES[skin.status]}`}>
              {skin.status === 'Aktywne' ? 'Giveaway' : skin.status}
            </span>
          </div>

          {skin.minDeposit && (
            <div className="absolute right-4 top-4 z-20 rounded-full border border-warning-500/30 bg-warning-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-warning-400">
              Min. wpłata {skin.minDeposit}
            </div>
          )}

          {/* image area - lewitowanie + obracanie */}
          <div className="relative h-44 overflow-hidden bg-gradient-to-b from-void-700/50 to-void-900 sm:h-52">
            <div className="absolute inset-0 bg-gradient-to-t from-void-900 via-transparent to-transparent z-10" />
            <motion.img
              src={skin.image}
              alt={skin.name}
              loading="lazy"
              className="h-full w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110"
              animate={{
                y: [0, -8, 0],
                rotate: [0, 1.5, 0, -1.5, 0],
              }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                },
                rotate: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.15,
                },
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/10 via-transparent to-neon-violet/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>

          {/* content */}
          <div className="relative p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-primary-300">{skin.weapon}</p>
                <h3 className="mt-1 text-base font-extrabold leading-tight text-white line-clamp-1">{skin.name}</h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500">Wartość</p>
                <p className="text-lg font-extrabold text-gradient-neon">{skin.value}</p>
              </div>
            </div>

            {/* Kod streamera */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wide text-gray-500">Kod streamera</span>
              <span className="text-sm font-extrabold text-gradient-neon">{skin.isKnife ? '★ ' : ''}WACKIJA</span>
            </div>

            <button
              onClick={() => onJoin(skin)}
              disabled={skin.status === 'Zakończone'}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon-pink to-secondary-400 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-neon-pink transition-all duration-300 hover:shadow-[0_0_35px_rgba(255,31,112,0.6)] disabled:opacity-40 disabled:pointer-events-none"
            >
              {skin.status === 'Wkrótce' ? (
                <>
                  <Sparkles className="h-4 w-4" /> Wkrótce
                </>
              ) : skin.status === 'Zakończone' ? (
                <>
                  <Trophy className="h-4 w-4" /> Zakończone
                </>
              ) : (
                <>
                  Weź udział <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}