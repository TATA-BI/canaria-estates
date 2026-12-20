import {ArrowUpRight} from 'lucide-react';
import {
  ISLAND_FILTERS,
  RESIDENCES,
  type IslandKey,
  type Residence,
  type ViewingFormat,
} from '../data/residences';
import {SafeImage} from './SafeImage';

interface ResidencesSectionProps {
  activeIsland: IslandKey;
  onSelectIsland: (island: IslandKey) => void;
  onBookViewing: (residenceId: string, format?: ViewingFormat) => void;
  onInspectResidence: (residence: Residence) => void;
  onOpenModal: (options?: {
    context?: 'viewing' | 'concierge' | 'portfolio';
    format?: ViewingFormat;
  }) => void;
}

export function ResidencesSection({
  activeIsland,
  onSelectIsland,
  onBookViewing,
  onInspectResidence,
  onOpenModal,
}: ResidencesSectionProps) {
  const filteredResidences =
    activeIsland === 'all'
      ? RESIDENCES
      : RESIDENCES.filter((residence) => residence.island === activeIsland);

  const isFilteredSingle = filteredResidences.length === 1;

  return (
    <section
      id="residences"
      className="relative flex min-h-[100svh] w-full scroll-mt-16 flex-col justify-between overflow-x-hidden bg-[#161514] text-[#F5F2EC]"
    >
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-5 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-14 lg:px-12 lg:pt-28 lg:pb-16">
        {/* Section header & interactive island tabs */}
        <div className="flex flex-col justify-between gap-6 sm:gap-8 border-b border-white/10 pb-8 sm:pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#C69B6D]">
              Signature Residences
            </p>
            <h2 className="mt-3 sm:mt-4 font-serif text-[clamp(2rem,4.2vw,3.9rem)] font-light leading-[1.08] sm:leading-[1.06] tracking-[-0.015em] text-white [text-wrap:balance]">
              Three islands, <em className="italic font-light text-[#C69B6D]">one standard</em> of excellence
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter residences by island"
            className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-7"
          >
            {ISLAND_FILTERS.map((filter) => {
              const isActive = activeIsland === filter.key;
              return (
                <button
                  key={filter.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectIsland(filter.key)}
                  className={`relative pb-2 text-[12px] sm:text-[12.5px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#D6B087] ${
                    isActive
                      ? 'text-[#D6B087] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C69B6D]'
                      : 'text-[#F5F2EC]/60 hover:text-[#F5F2EC]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Residences collection — 1 column on mobile, 3 on tablet/desktop */}
        <div
          className={`mt-10 sm:mt-12 grid gap-10 lg:gap-10 ${
            isFilteredSingle ? 'grid-cols-1 lg:grid-cols-12 items-stretch' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {filteredResidences.map((residence) => (
            <article
              key={residence.id}
              className={`group flex h-full flex-col border-b border-white/12 pb-8 ${
                isFilteredSingle ? 'lg:col-span-7 border-b-0 pb-0' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onInspectResidence(residence)}
                aria-label={`Inspect architectural dossier for ${residence.name}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1D1B19] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
              >
                <SafeImage
                  src={residence.image}
                  alt={residence.alt}
                  fallbackLabel={residence.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              </button>

              <div className="mt-5 sm:mt-6 flex flex-1 flex-col">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C69B6D]">
                  {residence.location}
                </p>

                <button
                  type="button"
                  onClick={() => onInspectResidence(residence)}
                  className="mt-2 text-left cursor-pointer focus-visible:outline-none focus-visible:text-[#D6B087]"
                >
                  <h3 className="font-serif text-[27px] sm:text-[30px] leading-[1.15] font-normal text-white transition-colors duration-200 group-hover:text-[#D6B087]">
                    {residence.name}
                  </h3>
                </button>

                {/* Clean unboxed typographic metadata row */}
                <p className="mt-2.5 sm:mt-3 text-[13.5px] font-normal tracking-[0.02em] text-[#F5F2EC]/88 tabular-nums">
                  {residence.bedrooms} Beds
                  <span aria-hidden="true" className="mx-2 text-[#C69B6D]/75">&bull;</span>
                  {residence.builtArea}
                  <span aria-hidden="true" className="mx-2 text-[#C69B6D]/75">&bull;</span>
                  <span className="text-[#D6B087]">{residence.price}</span>
                </p>

                <p className="mt-3 text-[14px] font-light leading-[1.65] text-[#F5F2EC]/68">
                  {residence.tagline}
                </p>

                <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 pt-6 sm:pt-7">
                  <button
                    type="button"
                    onClick={() => onBookViewing(residence.id, 'in-person')}
                    className="inline-flex w-full sm:w-auto min-h-[48px] sm:min-h-[44px] items-center justify-center border border-[#C69B6D]/65 bg-transparent px-6 py-3 sm:py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#F5F2EC] rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:border-[#C69B6D] hover:bg-[#C69B6D] hover:text-[#161514] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
                  >
                    Book Private Viewing
                  </button>

                  <button
                    type="button"
                    onClick={() => onInspectResidence(residence)}
                    className="inline-flex w-full sm:w-auto min-h-[44px] sm:min-h-0 items-center justify-center sm:justify-start gap-1.5 text-[12px] font-normal tracking-[0.06em] text-[#F5F2EC]/70 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:text-[#D6B087] focus-visible:outline-none focus-visible:text-[#D6B087]"
                  >
                    <span>Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Complementary architectural dossier panel when filtered to a single island */}
          {isFilteredSingle && filteredResidences[0] && (
            <aside className="flex flex-col justify-between border border-white/10 bg-[#1C1A18] p-6 sm:p-10 lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C69B6D]">
                  Architectural Brief &bull; {filteredResidences[0].islandLabel}
                </p>
                <p className="mt-4 sm:mt-5 font-serif text-[23px] sm:text-[25px] font-light leading-[1.35] text-white">
                  {filteredResidences[0].architecturalNote}
                </p>

                <dl className="mt-7 sm:mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 text-[13px]">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Plot Area</dt>
                    <dd className="mt-1 text-[#F5F2EC] tabular-nums">{filteredResidences[0].plotArea}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Bathrooms</dt>
                    <dd className="mt-1 text-[#F5F2EC] tabular-nums">
                      {filteredResidences[0].bathrooms} En-suite
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Orientation</dt>
                    <dd className="mt-1 text-[#F5F2EC]">{filteredResidences[0].orientation}</dd>
                  </div>
                </dl>

                <ul className="mt-7 space-y-2.5 border-t border-white/10 pt-6 text-[13.5px] font-light text-[#F5F2EC]/78">
                  {filteredResidences[0].highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-[#C69B6D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => onBookViewing(filteredResidences[0].id, 'video')}
                  className="inline-flex w-full sm:w-auto min-h-[48px] sm:min-h-[44px] items-center justify-center bg-[#C69B6D] px-6 py-3 sm:py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#161514] rounded-[2px] whitespace-nowrap cursor-pointer transition-colors hover:bg-[#D6B087]"
                >
                  Request Live Video Tour
                </button>
                <button
                  type="button"
                  onClick={() => onSelectIsland('all')}
                  className="min-h-[44px] sm:min-h-0 text-[12px] text-[#F5F2EC]/65 hover:text-[#D6B087] transition-colors whitespace-nowrap cursor-pointer"
                >
                  View all islands
                </button>
              </div>
            </aside>
          )}
        </div>

        {/* Dedicated private viewings invitation strip (#private-viewings anchor) */}
        <div
          id="private-viewings"
          className="mt-14 sm:mt-20 scroll-mt-24 flex flex-col justify-between gap-6 border border-white/12 bg-[#1C1A18] p-6 sm:p-9 lg:flex-row lg:items-center lg:gap-10"
        >
          <div className="max-w-[560px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C69B6D]">
              Private Viewings &amp; Advisory
            </p>
            <h3 className="mt-2.5 font-serif text-[26px] sm:text-[32px] font-light leading-[1.15] text-white [text-wrap:balance]">
              Arrange a discrete <em className="italic font-light text-[#C69B6D]">on-site</em> or live video tour
            </h3>
            <p className="mt-2.5 text-[14px] font-light leading-[1.65] text-[#F5F2EC]/70">
              Speak directly with our island specialists via WhatsApp or Telegram for off-market availability and
              private viewing schedules.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal({context: 'concierge', format: 'video'})}
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center bg-[#C69B6D] px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#161514] rounded-[2px] whitespace-nowrap cursor-pointer transition-colors hover:bg-[#D6B087]"
            >
              AI Property Concierge
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({context: 'portfolio', format: 'in-person'})}
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center border border-white/35 bg-transparent px-7 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white rounded-[2px] whitespace-nowrap cursor-pointer transition-colors hover:border-[#C69B6D] hover:bg-white/5"
            >
              Request Portfolio
            </button>
          </div>
        </div>
      </div>

      {/* Quiet editorial footer */}
      <footer className="w-full border-t border-white/10 bg-[#121110]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 px-5 py-8 sm:px-6 md:flex-row md:items-center lg:px-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <span className="font-serif text-[16px] uppercase tracking-[0.22em] text-white whitespace-nowrap">
              Canaria Estates
            </span>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              /
            </span>
            <span className="text-[12.5px] font-light text-[#F5F2EC]/55">
              Santa Cruz de Tenerife &middot; Arrecife &middot; Las Palmas
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[#F5F2EC]/60">
            <button
              type="button"
              onClick={() => onOpenModal({context: 'concierge', format: 'video'})}
              className="cursor-pointer transition-colors hover:text-[#D6B087] whitespace-nowrap"
            >
              AI Property Concierge
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({context: 'portfolio', format: 'video'})}
              className="cursor-pointer transition-colors hover:text-[#D6B087] whitespace-nowrap"
            >
              Private Portfolio
            </button>
            <span className="text-[#F5F2EC]/40 whitespace-nowrap">&copy; 2026 Canaria Estates</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
