import {useEffect} from 'react';
import {X} from 'lucide-react';
import type {Residence, ViewingFormat} from '../data/residences';
import {SafeImage} from './SafeImage';

interface DossierDrawerProps {
  residence: Residence | null;
  onClose: () => void;
  onBookViewing: (residenceId: string, format: ViewingFormat) => void;
}

export function DossierDrawer({
  residence,
  onClose,
  onBookViewing,
}: DossierDrawerProps) {
  useEffect(() => {
    if (!residence) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [residence, onClose]);

  if (!residence) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-drawer-title"
      className="fixed inset-0 z-50 flex justify-end animate-fade-in"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0C0B0A]/76 backdrop-blur-sm"
      />

      <aside className="relative z-10 flex h-full w-full max-w-[540px] flex-col overflow-y-auto border-l border-[#C69B6D]/25 bg-[#181614] text-[#F5F2EC] shadow-2xl animate-drawer-slide">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#121110]">
          <SafeImage
            src={residence.image}
            alt={residence.alt}
            fallbackLabel={residence.name}
            className="h-full w-full object-cover object-center"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architectural dossier"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-[#100F0E]/70 text-white backdrop-blur-sm rounded-[2px] cursor-pointer transition-colors hover:border-[#C69B6D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
          >
            <X className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>

        <div className="flex flex-1 flex-col px-6 py-8 sm:px-9">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C69B6D]">
            Architectural Dossier &bull; {residence.location}
          </p>

          <h2
            id="dossier-drawer-title"
            className="mt-2.5 font-serif text-[34px] font-normal leading-[1.12] text-white"
          >
            {residence.name}
          </h2>

          <p className="mt-2.5 text-[14px] tracking-[0.02em] text-[#D6B087] tabular-nums">
            {residence.bedrooms} Beds &bull; {residence.bathrooms} Baths &bull; {residence.builtArea} &bull;{' '}
            {residence.price}
          </p>

          <p className="mt-6 text-[15px] font-light leading-[1.72] text-[#F5F2EC]/82">
            {residence.architecturalNote}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 text-[13px]">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.15em] text-[#F5F2EC]/50">Plot Size</dt>
              <dd className="mt-1 text-white tabular-nums">{residence.plotArea}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.15em] text-[#F5F2EC]/50">Orientation</dt>
              <dd className="mt-1 text-white">{residence.orientation}</dd>
            </div>
          </dl>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C69B6D]">
              Material Palette
            </h3>
            <p className="mt-2.5 text-[14px] font-light text-[#F5F2EC]/80">
              {residence.materials.join('  ·  ')}
            </p>
          </div>

          <div className="mt-7 border-t border-white/10 pt-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C69B6D]">
              Residence Highlights
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[14px] font-light text-[#F5F2EC]/80">
              {residence.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-[#C69B6D]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto grid grid-cols-1 gap-3 border-t border-white/10 pt-8 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookViewing(residence.id, 'in-person');
              }}
              className="min-h-[48px] bg-[#C69B6D] px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#161514] rounded-[2px] whitespace-nowrap cursor-pointer transition-colors hover:bg-[#D6B087]"
            >
              Book Private Viewing
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookViewing(residence.id, 'video');
              }}
              className="min-h-[48px] border border-white/35 bg-transparent px-5 py-3 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white rounded-[2px] whitespace-nowrap cursor-pointer transition-colors hover:border-[#C69B6D] hover:bg-white/5"
            >
              Live Video Tour
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
