import { motion } from 'framer-motion';
import { Eye, Radio } from 'lucide-react';
import { streamerConfig, streamOfflineBackground } from '@/config/streamer';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import NeonButton from '@/components/ui/NeonButton';
import { KickIcon } from '@/components/icons/BrandIcons';

export default function Stream() {
  const { isLive, liveViewers, avatar, kickUrl, streamerName } = streamerConfig;

  return (
    <section id="stream" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionLabel>Stream</SectionLabel>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Obserwuj mnie <span className="text-gradient-neon">na żywo</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-void-900/80 backdrop-blur-xl">
            {isLive ? (
              <div className="relative">
                <div className="aspect-video w-full bg-gradient-to-br from-void-700 to-void-900">
                  <div className="flex h-full items-center justify-center">
                    <p className="text-gray-500">Embed streama Kick / Twitch / YouTube</p>
                  </div>
                </div>
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-error-500/50 bg-error-500/20 px-4 py-2 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-error-500 animate-blink" />
                  <span className="text-xs font-bold uppercase tracking-wide text-white">LIVE</span>
                </div>
                <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-4 py-2 backdrop-blur-md">
                  <Eye className="h-4 w-4 text-white" />
                  <span className="text-sm font-bold text-white">{liveViewers.toLocaleString()}</span>
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute inset-0">
                  <img
                    src={streamOfflineBackground}
                    alt="Stream offline"
                    className="h-full w-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-void-900/60 to-void-900" />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative flex flex-col items-center px-6 py-16 text-center sm:py-24"
                >
                  <div className="relative">
                    <div className="absolute inset-0 animate-pulse-glow rounded-full bg-neon-pink/30 blur-lg" />
                    <img
                      src={avatar}
                      alt={streamerName}
                      className="relative h-24 w-24 rounded-full border-2 border-neon-pink/50 object-cover"
                    />
                  </div>

                  <div className="mt-6 flex items-center gap-2 rounded-full border border-gray-500/30 bg-gray-500/10 px-4 py-1.5">
                    <Radio className="h-3.5 w-3.5 text-gray-400" />
                    <span className="text-xs font-bold uppercase tracking-wide text-gray-400">OFFLINE</span>
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">Następny stream już wkrótce</h3>
                  <p className="mt-2 max-w-md text-gray-400">
                    Włącz powiadomienia na Kick, aby nie przegapić kolejnej transmisji.
                  </p>

                  <div className="mt-8">
                    <NeonButton href={kickUrl} target="_blank" rel="noopener noreferrer">
                      <KickIcon className="h-4 w-4" /> Obserwuj na Kick
                    </NeonButton>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
