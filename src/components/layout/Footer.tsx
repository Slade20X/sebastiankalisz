import { Instagram, Youtube } from 'lucide-react';
import { streamerConfig } from '@/config/streamer';
import Wordmark from '@/components/ui/Wordmark';
import { DiscordIcon, KickIcon, TiktokIcon } from '@/components/icons/BrandIcons';

const FOOTER_LINKS = [
  { label: 'Partnerzy', href: '#partnerzy' },
  { label: 'Bonusy', href: '#bonusy' },
  { label: 'Giveaway', href: '#giveaway' },
  { label: 'Skiny', href: '#skiny' },
  { label: 'Kick', href: '#stream' },
  { label: 'Kontakt', href: '#kontakt' },
];

const FOOTER_SOCIALS = [
  { icon: DiscordIcon, url: streamerConfig.discordUrl, label: 'Discord' },
  { icon: KickIcon, url: streamerConfig.kickUrl, label: 'Kick' },
  { icon: Youtube, url: streamerConfig.youtubeUrl, label: 'YouTube' },
  { icon: Instagram, url: streamerConfig.instagramUrl, label: 'Instagram' },
  { icon: TiktokIcon, url: streamerConfig.tiktokUrl, label: 'TikTok' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-void-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-3">
              <img
                src={streamerConfig.avatar}
                alt={streamerConfig.streamerName}
                className="h-10 w-10 rounded-full border-2 border-neon-blue/50 object-cover"
              />
              <Wordmark name={streamerConfig.streamerName} className="text-xl" />
            </div>
            <p className="max-w-xs text-sm text-gray-500">
              Strona fanowska / partnerzy / informacje
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-gray-400 transition-colors hover:text-neon-blue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {FOOTER_SOCIALS.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:text-neon-blue hover:drop-shadow-[0_0_8px_rgba(31,136,255,0.6)]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
            <p>
              &copy; 2026 {streamerConfig.streamerName}. Wszystkie prawa zastrzeżone.
            </p>
            
            {/* ============================================ */}
            {/* MADE BY MKT - MKT CAŁY CZAS ŚWIECI NA NIEBIESKO */}
            {/* ============================================ */}
<p className="text-base font-medium tracking-wide text-gray-400">
  made by{' '}
  <a
    href="https://mktlab.pl/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-2xl font-extrabold transition-all duration-300 hover:scale-110 inline-block"
    style={{
      background: 'linear-gradient(90deg, #1f88ff, #3a7fff, #1f88ff)',
      backgroundSize: '200% auto',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textShadow: '0 0 30px rgba(31, 136, 255, 0.4)',
      animation: 'shimmer 3s linear infinite'
    }}
  >
    MKT
  </a>
</p>
            {/* ============================================ */}
          </div>
        </div>
      </div>
    </footer>
  );
}