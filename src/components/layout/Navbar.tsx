import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X, Youtube } from 'lucide-react';
import { streamerConfig } from '@/config/streamer';
import Wordmark from '@/components/ui/Wordmark';
import NeonButton from '@/components/ui/NeonButton';
import { DiscordIcon, KickIcon } from '@/components/icons/BrandIcons';

const NAV_LINKS = [
  { label: 'Partnerzy', href: '#partnerzy' },
  { label: 'Giveaway', href: '#giveaway' },
  { label: 'Skiny', href: '#skiny' },
  { label: 'Kick', href: '#stream' },
  { label: 'Kontakt', href: '#kontakt' },
];

const SOCIAL_ICONS = [
  { icon: DiscordIcon, url: streamerConfig.discordUrl, label: 'Discord' },
  { icon: KickIcon, url: streamerConfig.kickUrl, label: 'Kick' },
  { icon: Youtube, url: streamerConfig.youtubeUrl, label: 'YouTube' },
  { icon: Instagram, url: streamerConfig.instagramUrl, label: 'Instagram' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div
        className={`mx-3 flex max-w-[1280px] items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-6 md:mx-auto ${
          scrolled
            ? 'border-white/10 bg-void-950/80 py-2.5 shadow-glass backdrop-blur-xl'
            : 'border-white/5 bg-void-950/40 py-3 backdrop-blur-md'
        }`}
      >
        <a href="#" className="flex items-center gap-3">
          <div className="relative h-10 w-10 flex-shrink-0 rounded-full">
            <div className="absolute inset-0 animate-pulse-glow rounded-full bg-neon-pink/40 blur-md" />
            <img
              src={streamerConfig.avatar}
              alt={streamerConfig.streamerName}
              className="relative h-10 w-10 rounded-full border-2 border-neon-pink/60 object-cover"
            />
          </div>
          <Wordmark name={streamerConfig.streamerName} className="text-xl" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                activeSection === link.href.slice(1) ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-neon-pink to-secondary-400 transition-all duration-300 ${
                  activeSection === link.href.slice(1) ? 'opacity-100 shadow-neon-pink' : 'opacity-0 group-hover:opacity-70'
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {SOCIAL_ICONS.map(({ icon: Icon, url, label }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-gray-400 transition-all duration-300 hover:text-neon-pink hover:drop-shadow-[0_0_8px_rgba(255,31,112,0.7)]"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <NeonButton href="#partnerzy" className="px-5 py-2.5 text-xs">
            Partnerzy
          </NeonButton>
        </div>

        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Otwórz menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-void-950/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <Wordmark name={streamerConfig.streamerName} className="text-xl" />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Zamknij menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <motion.nav
              initial="closed"
              animate="open"
              variants={{ open: { transition: { staggerChildren: 0.06 } } }}
              className="flex flex-1 flex-col items-center justify-center gap-2 px-6"
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  variants={{
                    closed: { opacity: 0, y: 16 },
                    open: { opacity: 1, y: 0 },
                  }}
                  className="w-full rounded-xl px-6 py-4 text-center text-xl font-bold uppercase tracking-wide text-white transition-colors hover:bg-white/5 hover:text-neon-pink"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>

            <div className="flex items-center justify-center gap-6 border-t border-white/10 px-6 py-8">
              {SOCIAL_ICONS.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-gray-400 transition-colors hover:text-neon-pink"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
