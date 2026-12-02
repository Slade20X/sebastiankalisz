import { motion } from 'framer-motion';
import { ArrowRight, Gamepad2, Instagram, Youtube } from 'lucide-react';
import { streamerConfig } from '@/config/streamer';
import NeonButton from '@/components/ui/NeonButton';
import Wordmark from '@/components/ui/Wordmark';
import { DiscordIcon, KickIcon } from '@/components/icons/BrandIcons';

const STATS = [
  { label: `${streamerConfig.stats.mainGame} ` },
  { label: `${streamerConfig.stats.community} SPOŁECZNOŚĆ` },
];

const PROFILE_SOCIALS = [
  { icon: DiscordIcon, url: streamerConfig.discordUrl, label: 'Discord' },
  { icon: KickIcon, url: streamerConfig.kickUrl, label: 'Kick' },
  { icon: Youtube, url: streamerConfig.youtubeUrl, label: 'YouTube' },
  { icon: Instagram, url: streamerConfig.instagramUrl, label: 'Instagram' },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-neon-pink/30 bg-neon-pink/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-300"
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            • STREAMER •
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]"
          >
            Streamer
            <br />
             <Wordmark name={streamerConfig.streamerName} className="text-[inherit]" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400"
          >
            Bonusy, giveaway ze skinami, streamy i najnowsze informacje — wszystko w jednym miejscu.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <NeonButton href="#partnerzy" className="w-full sm:w-auto">
              Odbierz bonus <ArrowRight className="h-4 w-4" />
            </NeonButton>
            <NeonButton href="#skiny" variant="ghost" className="w-full sm:w-auto">
              Zobacz giveaway
            </NeonButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-4"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-pink shadow-neon-pink" />
                <span className="text-sm font-bold uppercase tracking-wide text-gray-300">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-10 -z-10 animate-pulse-glow rounded-[2.5rem] bg-gradient-to-br from-neon-pink/25 via-secondary-500/15 to-transparent blur-3xl" />

          <div className="border-gradient-neon glass-panel relative rounded-[2rem] p-8 shadow-glass">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <div className="absolute inset-0 animate-spin-slow rounded-full bg-gradient-to-tr from-neon-pink via-secondary-400 to-neon-violet p-[3px]" />
                <img
                  src={streamerConfig.avatar}
                  alt={streamerConfig.streamerName}
                  className="relative z-10 h-28 w-28 rounded-full border-4 border-void-950 object-cover"
                />
                <span
                  className={`absolute bottom-1 right-1 z-20 flex items-center gap-1.5 rounded-full border-2 border-void-950 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                    streamerConfig.isLive ? 'bg-error-500 text-white' : 'bg-void-700 text-gray-300'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      streamerConfig.isLive ? 'bg-white animate-blink' : 'bg-gray-400'
                    }`}
                  />
                  {streamerConfig.isLive ? 'ONLINE' : 'OFFLINE'}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-white">{streamerConfig.streamerName}</h3>
              <p className="text-sm text-gray-400">{streamerConfig.username}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-300">
                {streamerConfig.tagline}
              </p>

              <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-6">
                {PROFILE_SOCIALS.map(({ icon: Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-neon-pink/50 hover:text-neon-pink hover:shadow-neon-pink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
