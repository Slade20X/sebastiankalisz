import { motion } from 'framer-motion';
import { ArrowRight, Eye, Play } from 'lucide-react';
import { youtubeVideos } from '@/config/streamer';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { streamerConfig } from '@/config/streamer';

export default function Gallery() { // Zmieniona nazwa z YouTube na Gallery
  return (
    <section id="gallery" className="relative py-24 sm:py-32"> {/* Zmienione id */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionLabel>Galeria zdjęć</SectionLabel> {/* Zmieniony tekst */}
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Moje <span className="text-gradient-neon">zdjęcia</span> {/* Zmieniony tekst */}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {youtubeVideos.map((photo, index) => ( // Zmienione video na photo
            <motion.a
              key={photo.id} // Zmienione video na photo
              href={photo.url} // Zmienione video na photo
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-void-800/60 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-neon-pink/40 hover:shadow-neon-pink"
            >
              <div className="relative h-48 overflow-hidden sm:h-56">
                <img
                  src={photo.thumbnail} // Zmienione video na photo
                  alt={photo.title} // Zmienione video na photo
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-900 via-void-900/20 to-transparent" />

                {/* Opcjonalnie: Usuń lub zmień ikonę odtwarzania na lupę */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/20 bg-black/40 backdrop-blur-md transition-all duration-400 group-hover:scale-110 group-hover:border-neon-pink/60 group-hover:bg-neon-pink/20 group-hover:shadow-neon-pink">
                    <Eye className="h-6 w-6 text-white group-hover:text-neon-pink" /> {/* Zmienione Play na Eye */}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-primary-200">
                  {photo.title} // Zmienione video na photo
                </h3>
                <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5" /> {photo.views} // Zmienione video na photo
                  </span>
                  <span>{photo.date}</span> {/* Zmienione video na photo */}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <a
            href={streamerConfig.youtubeUrl} // Tutaj zmień na link do galerii lub portfolio
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-400 transition-colors hover:text-neon-pink"
          >
            Zobacz wszystkie zdjęcia {/* Zmieniony tekst */}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}