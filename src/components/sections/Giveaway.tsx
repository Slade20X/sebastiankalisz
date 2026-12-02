import { useState } from 'react';
import { skins, Skin } from '@/config/streamer';
import GiveawayCard from '@/components/cards/GiveawayCard';
import GiveawayModal from '@/components/sections/GiveawayModal';
import ActiveGiveaways from '@/components/sections/ActiveGiveaways';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';

export default function Giveaway() {
  const [selectedSkin, setSelectedSkin] = useState<Skin | null>(null);

  return (
    <>
      <section id="giveaway" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <SectionLabel>Giveaway</SectionLabel>
            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Skórki dla <span className="text-gradient-neon">społeczności</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
              Regularnie organizuję giveaway ze skinami CS2 dla mojej społeczności.
            </p>
          </Reveal>
        </div>
      </section>

      <ActiveGiveaways onJoin={setSelectedSkin} />

      <section id="skiny" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skins.map((skin, index) => (
              <GiveawayCard key={skin.id} skin={skin} index={index} onJoin={setSelectedSkin} />
            ))}
          </div>
        </div>
      </section>

      <GiveawayModal skin={selectedSkin} onClose={() => setSelectedSkin(null)} />
    </>
  );
}
