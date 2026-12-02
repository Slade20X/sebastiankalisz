import { partners } from '@/config/streamer';
import PartnerCard from '@/components/cards/PartnerCard';
import Reveal from '@/components/effects/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';

export default function Partners() {
  return (
    <section id="partnerzy" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <SectionLabel>Partnerzy</SectionLabel>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Bonusy, które <span className="text-gradient-neon">warto odebrać</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
            Skorzystaj z kodu twórcy i odbierz bonusy u naszych partnerów.
          </p>
        </Reveal>

        {/* Zmiana z grid na flex z wyśrodkowaniem */}
        <div id="bonusy" className="mt-14 flex flex-wrap justify-center gap-6">
          {partners.map((partner, index) => (
            <PartnerCard key={partner.id} partner={partner} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}