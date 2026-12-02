import { motion } from 'framer-motion';
import { Instagram, Youtube } from 'lucide-react';
import { streamerConfig } from '@/config/streamer';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { DiscordIcon, KickIcon, TiktokIcon } from '@/components/icons/BrandIcons';

const ICON_MAP = {
  discord: DiscordIcon,
  kick: KickIcon,
  youtube: Youtube,
  instagram: Instagram,
  tiktok: TiktokIcon,
};

const GRADIENTS: Record<string, string> = {
  discord: 'from-[#5865F2] to-neon-violet',
  kick: 'from-[#53FC18] to-neon-pink',
  youtube: 'from-[#FF0000] to-neon-pink',
  instagram: 'from-neon-pink to-secondary-400',
  tiktok: 'from-neon-violet to-secondary-400',
};

export default function Social() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionLabel>Społeczność</SectionLabel>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Dołącz do <span className="text-gradient-neon">społeczności</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {streamerConfig.socialStats.map((stat, index) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <motion.a
                key={stat.id}
                href={stat.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-void-800/60 p-6 text-center backdrop-blur-xl transition-colors hover:border-neon-pink/40"
              >
                <div
                  className={`absolute -inset-10 -z-10 bg-gradient-to-br ${GRADIENTS[stat.icon]} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`}
                />

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${GRADIENTS[stat.icon]} text-white shadow-lg transition-transform duration-500 group-hover:scale-110`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <p className="mt-4 text-2xl font-extrabold text-white">{stat.followers}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{stat.label}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
