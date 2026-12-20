import {ArrowDownRight} from 'lucide-react';
import {HERO_IMAGE, HERO_SPECS, type ViewingFormat} from '../data/residences';
import {SafeImage} from './SafeImage';

interface HeroSectionProps {
  onOpenConcierge: (format?: ViewingFormat) => void;
}

export function HeroSection({onOpenConcierge}: HeroSectionProps) {
  const scrollToResidences = () => {
    const el = document.getElementById('residences');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#100F0E]"
    >
      {/* Full-bleed architectural sunset background */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Modern cliffside volcanic stone villa with infinity pool overlooking the Atlantic Ocean at sunset in Tenerife"
          loading="eager"
          fallbackLabel="Canaria Estates"
          className="h-full w-full object-cover object-[68%_center] sm:object-[62%_center]"
        />
        {/* Required left-to-right gradient scrim for crisp white editorial text */}
        <div aria-hidden="true" className="hero-scrim absolute inset-0" />
        {/* Subtle vertical edge scrims for navigation & bottom parameter bar contrast */}
        <div aria-hidden="true" className="hero-scrim-top absolute inset-x-0 top-0 h-32" />
        <div aria-hidden="true" className="hero-scrim-bottom absolute inset-x-0 bottom-0 h-48" />
      </div>

      {/* Main hero editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pt-24 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:px-12 lg:pt-36 lg:pb-20">
        <div className="w-full max-w-[700px]">
          <p className="mb-4 sm:mb-6 text-[10.5px] sm:text-[12px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#D6B087] leading-relaxed">
            Tenerife <span aria-hidden="true" className="mx-1.5 sm:mx-2 text-[#C69B6D]/80">&bull;</span> Lanzarote{' '}
            <span aria-hidden="true" className="mx-1.5 sm:mx-2 text-[#C69B6D]/80">&bull;</span> Gran Canaria
          </p>

          <h1 className="font-serif text-[clamp(2.25rem,5.4vw,5.1rem)] font-light leading-[1.06] sm:leading-[1.03] tracking-[-0.015em] text-white [text-wrap:balance]">
            Where volcanic <em className="italic font-light text-white">silence</em> meets the endless Atlantic
          </h1>

          <p className="mt-5 sm:mt-7 max-w-[540px] text-[14.5px] sm:text-[17px] font-light leading-[1.65] sm:leading-[1.68] text-[#F5F2EC]/86">
            Architectural oceanfront villas and private cliffside sanctuaries in the Canary Islands — curated for
            timeless living.
          </p>

          <div className="mt-8 sm:mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={scrollToResidences}
              className="inline-flex w-full sm:w-auto min-h-[50px] sm:min-h-[48px] items-center justify-center gap-2.5 bg-[#C69B6D] px-7 sm:px-8 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#161514] rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-[#D6B087] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Villas</span>
              <ArrowDownRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onOpenConcierge('video')}
              className="inline-flex w-full sm:w-auto min-h-[50px] sm:min-h-[48px] items-center justify-center border border-white/70 bg-transparent px-7 sm:px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:border-[#C69B6D] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B6D]"
            >
              AI Property Concierge
            </button>
          </div>
        </div>
      </div>

      {/* Bottom translucent parameter bar */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#100F0E]/68 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 lg:grid-cols-4 divide-y divide-white/10 lg:divide-y-0 lg:divide-x lg:divide-white/15">
          {HERO_SPECS.map((spec, index) => (
            <div
              key={spec}
              className={`flex items-center justify-center lg:justify-start px-3 py-3.5 sm:px-6 sm:py-5 lg:px-8 ${
                index % 2 === 1 ? 'border-l border-white/10 lg:border-l-0' : ''
              }`}
            >
              <span className="text-center lg:text-left text-[11.5px] sm:text-[13px] lg:text-[13.5px] font-light leading-snug tracking-[0.03em] sm:tracking-[0.04em] text-[#F5F2EC]/92 tabular-nums sm:whitespace-nowrap">
                {spec}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
