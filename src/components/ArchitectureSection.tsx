import {ArrowUpRight} from 'lucide-react';
import {INTERIOR_IMAGE, PHILOSOPHY_PILLARS, type ViewingFormat} from '../data/residences';
import {SafeImage} from './SafeImage';

interface ArchitectureSectionProps {
  onOpenBriefing: (format?: ViewingFormat) => void;
}

export function ArchitectureSection({onOpenBriefing}: ArchitectureSectionProps) {
  return (
    <section
      id="architecture"
      className="relative w-full scroll-mt-16 overflow-x-hidden bg-[#F5F2EC] text-[#161514]"
    >
      <div className="grid min-h-[100svh] w-full grid-cols-1 items-stretch lg:grid-cols-2">
        {/* Left 50%: Editorial architectural interior overlooking the Atlantic */}
        <div className="relative min-h-[300px] sm:min-h-[440px] lg:min-h-full w-full overflow-hidden bg-[#E7E1D7]">
          <SafeImage
            src={INTERIOR_IMAGE}
            alt="Minimalist contemporary Canary Islands villa living room with volcanic basalt wall, pale oak ceiling, and sliding glass doors opening to the Atlantic Ocean"
            fallbackLabel="Architectural Serenity"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
          />
        </div>

        {/* Right 50%: Architectural philosophy & three bronze-ruled pillars */}
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-24 xl:px-24">
          <div className="mx-auto w-full max-w-[600px] lg:mx-0">
            <p className="text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#856038]">
              Architectural Philosophy
            </p>

            <h2 className="mt-4 sm:mt-5 font-serif text-[clamp(2rem,4.1vw,3.85rem)] font-normal leading-[1.08] sm:leading-[1.06] tracking-[-0.015em] text-[#161514] [text-wrap:balance]">
              Quiet luxury, shaped by <em className="italic font-light text-[#856038]">ocean and stone</em>
            </h2>

            <p className="mt-5 sm:mt-6 max-w-[54ch] text-[14.5px] sm:text-[16px] font-light leading-[1.72] sm:leading-[1.76] text-[#3B3630]">
              Positioned along sun-drenched Atlantic horizons with a perennial 24°C spring climate, every residence
              pairs volcanic permanence with absolute privacy. From curated architectural dossiers to 24/7 digital
              viewing coordination, each acquisition unfolds with effortless discretion.
            </p>

            {/* Three bronze-topped pillars — 1 column on mobile, 3 on tablet/desktop */}
            <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-6 lg:gap-7">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-[#C69B6D] pt-4 sm:pt-5"
                >
                  <p className="text-[12px] font-medium tracking-[0.18em] text-[#856038] tabular-nums">
                    {pillar.index}
                  </p>
                  <h3 className="mt-2 font-serif text-[22px] font-medium leading-[1.18] text-[#161514]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] font-light leading-[1.6] text-[#4E4841]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 sm:mt-12 pt-1">
              <button
                type="button"
                onClick={() => onOpenBriefing('video')}
                className="group inline-flex w-full sm:w-auto min-h-[48px] sm:min-h-0 items-center justify-center sm:justify-start gap-2 border border-[#161514]/25 sm:border-0 sm:border-b sm:border-[#161514]/35 px-5 py-3 sm:px-0 sm:py-0 sm:pb-1.5 text-[12px] font-medium uppercase tracking-[0.11em] text-[#161514] rounded-[2px] sm:rounded-none whitespace-nowrap cursor-pointer transition-colors duration-200 hover:border-[#856038] hover:text-[#856038] focus-visible:outline-none focus-visible:border-[#856038]"
              >
                <span>Schedule Architectural Walkthrough</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
