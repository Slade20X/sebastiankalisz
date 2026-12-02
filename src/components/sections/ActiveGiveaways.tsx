import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { skins } from '@/config/streamer';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { Skin } from '@/config/streamer';

interface ActiveGiveawaysProps {
  onJoin: (skin: Skin) => void;
}

export default function ActiveGiveaways({ onJoin }: ActiveGiveawaysProps) {
  const active = skins.filter((s) => s.status === 'Aktywne').slice(0, 4);

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-center justify-between">
          <div>
            <SectionLabel>
              <span className="h-1.5 w-1.5 rounded-full bg-neon-blue animate-blink" /> Aktywne giveaway
            </SectionLabel>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Trwające <span className="text-gradient-neon">konkursy</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {active.map((skin, index) => (
            <ActiveGiveawayRow key={skin.id} skin={skin} index={index} onJoin={onJoin} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ActiveGiveawayRow({ skin, index, onJoin }: { skin: Skin; index: number; onJoin: (s: Skin) => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onClick={() => onJoin(skin)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-void-800/60 p-4 text-left backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-neon-blue/40 hover:shadow-neon-blue"
    >
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-void-700/30">
          <motion.img
            src={skin.image}
            alt={skin.name}
            loading="lazy"
            className="h-full w-full object-contain p-1"
            animate={{
              y: [0, -4, 0],
              rotate: [0, 2, 0, -2, 0],
            }}
            transition={{
              y: {
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.15,
              },
              rotate: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.1,
              },
            }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-white">{skin.name}</p>
          <p className="text-xs text-gray-500">{skin.weapon}</p>
          <p className="mt-0.5 text-sm font-extrabold text-gradient-neon">{skin.value}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-gray-400 transition-colors group-hover:text-neon-blue">
        Szczegóły
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </motion.button>
  );
}