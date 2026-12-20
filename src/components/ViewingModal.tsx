import {useEffect, useState, type FormEvent} from 'react';
import {Check, MapPin, Video, X} from 'lucide-react';
import {
  RESIDENCES,
  VIEWING_TIME_SLOTS,
  type SavedInquiry,
  type ViewingFormat,
} from '../data/residences';

export type ModalContext = 'viewing' | 'concierge' | 'portfolio';

interface ViewingModalProps {
  isOpen: boolean;
  context: ModalContext;
  initialFormat: ViewingFormat;
  initialResidenceId: string;
  onClose: () => void;
}

const STORAGE_KEY = 'canaria_estates_inquiries';

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiry(entry: SavedInquiry): void {
  try {
    const existing = loadSavedInquiries();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing].slice(0, 5)));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function generateReference(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `CE-${digits}`;
}

export function ViewingModal({
  isOpen,
  context,
  initialFormat,
  initialResidenceId,
  onClose,
}: ViewingModalProps) {
  const [format, setFormat] = useState<ViewingFormat>(initialFormat);
  const [residenceId, setResidenceId] = useState<string>(initialResidenceId);
  const [timeSlot, setTimeSlot] = useState<string>(VIEWING_TIME_SLOTS[2]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<{name?: string; contact?: string}>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<SavedInquiry | null>(null);
  const [recentCount, setRecentCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setFormat(initialFormat);
    setResidenceId(initialResidenceId);
    setErrors({});
    setSubmittedInquiry(null);
    setRecentCount(loadSavedInquiries().length);
  }, [isOpen, initialFormat, initialResidenceId, context]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedResidenceName =
    residenceId === 'portfolio'
      ? 'Full Private Portfolio (All Islands)'
      : RESIDENCES.find((r) => r.id === residenceId)?.name ?? 'Private Collection';

  const kicker =
    context === 'portfolio'
      ? 'Private Portfolio Access'
      : context === 'concierge'
      ? 'AI Property Concierge'
      : 'Private Viewing Request';

  const heading =
    context === 'portfolio'
      ? 'Receive the off-market '
      : context === 'concierge'
      ? 'Arrange your bespoke '
      : 'Reserve a private ';

  const headingEmphasis =
    context === 'portfolio'
      ? 'collection'
      : context === 'concierge'
      ? 'walkthrough'
      : 'viewing';

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: {name?: string; contact?: string} = {};

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const phonePattern = /^\+?[\d\s\-()]{7,20}$/;
    const handlePattern = /^@[a-zA-Z0-9_]{3,32}$/;
    if (!phonePattern.test(trimmedContact) && !handlePattern.test(trimmedContact)) {
      nextErrors.contact = 'Enter a WhatsApp number (e.g. +34 600 123 456) or Telegram handle (e.g. @username).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const entry: SavedInquiry = {
      reference: generateReference(),
      residenceName: selectedResidenceName,
      format,
      name: trimmedName,
      contact: trimmedContact,
      timeSlot,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    saveInquiry(entry);
    setRecentCount(loadSavedInquiries().length);
    setSubmittedInquiry(entry);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewing-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
    >
      {/* Dimmed backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#0C0B0A]/80 backdrop-blur-sm"
      />

      {/* Modal sheet */}
      <div className="relative z-10 max-h-[92svh] w-full max-w-[560px] overflow-y-auto border border-[#C69B6D]/30 bg-[#1A1816] text-[#F5F2EC] shadow-2xl animate-modal-rise">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-6 sm:px-9 sm:pt-8 sm:pb-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C69B6D]">
              {kicker}
            </p>
            <h2
              id="viewing-modal-title"
              className="mt-2 font-serif text-[31px] sm:text-[34px] font-light leading-[1.1] text-white"
            >
              {heading}
              <em className="italic font-light text-[#C69B6D]">{headingEmphasis}</em>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-[#F5F2EC]/75 rounded-[2px] cursor-pointer transition-colors hover:border-[#C69B6D] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
          >
            <X className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-9 sm:py-8">
          {submittedInquiry ? (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-start gap-4 border-b border-white/10 pb-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C69B6D] text-[#C69B6D]">
                  <Check className="h-5 w-5 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C69B6D]">
                    Request Confirmed &bull; <span className="tabular-nums">{submittedInquiry.reference}</span>
                  </p>
                  <p className="mt-2 font-serif text-[25px] leading-[1.2] text-white">
                    Thank you, {submittedInquiry.name}.
                  </p>
                  <p className="mt-2 text-[14px] font-light leading-[1.6] text-[#F5F2EC]/75">
                    Our Canary Islands private advisory desk will reach out via{' '}
                    <span className="text-white">{submittedInquiry.contact}</span> within minutes to finalize your
                    session details.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 text-[13.5px] sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Residence</dt>
                  <dd className="mt-1 text-white">{submittedInquiry.residenceName}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Format</dt>
                  <dd className="mt-1 text-white">
                    {submittedInquiry.format === 'video' ? 'Live Video Tour' : 'In-Person Viewing'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Preferred Time</dt>
                  <dd className="mt-1 text-white tabular-nums">{submittedInquiry.timeSlot}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/50">Scheduled Date</dt>
                  <dd className="mt-1 text-white tabular-nums">{submittedInquiry.createdAt}</dd>
                </div>
              </dl>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedInquiry(null);
                    setName('');
                    setContact('');
                  }}
                  className="min-h-[44px] sm:min-h-0 text-[12px] tracking-[0.06em] text-[#C69B6D] cursor-pointer hover:text-[#D6B087] transition-colors"
                >
                  Book another residence
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto min-h-[48px] sm:min-h-[44px] bg-[#C69B6D] px-7 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#161514] rounded-[2px] cursor-pointer transition-colors hover:bg-[#D6B087]"
                >
                  Return to Showcase
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Format Toggle: Live Video Tour / In-Person Viewing */}
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F2EC]/65 mb-3">
                  Viewing Format
                </span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={format === 'video'}
                    onClick={() => setFormat('video')}
                    className={`flex min-h-[48px] items-center justify-center gap-2.5 border px-4 py-3 text-[12.5px] font-medium tracking-[0.04em] rounded-[2px] whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                      format === 'video'
                        ? 'border-[#C69B6D] bg-[#C69B6D] text-[#161514]'
                        : 'border-white/15 bg-transparent text-[#F5F2EC]/80 hover:border-[#C69B6D]/60 hover:text-white'
                    }`}
                  >
                    <Video className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                    <span>Live Video Tour</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={format === 'in-person'}
                    onClick={() => setFormat('in-person')}
                    className={`flex min-h-[48px] items-center justify-center gap-2.5 border px-4 py-3 text-[12.5px] font-medium tracking-[0.04em] rounded-[2px] whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                      format === 'in-person'
                        ? 'border-[#C69B6D] bg-[#C69B6D] text-[#161514]'
                        : 'border-white/15 bg-transparent text-[#F5F2EC]/80 hover:border-[#C69B6D]/60 hover:text-white'
                    }`}
                  >
                    <MapPin className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                    <span>In-Person Viewing</span>
                  </button>
                </div>
              </div>

              {/* Residence selection */}
              <div>
                <label
                  htmlFor="residence-select"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F2EC]/65 mb-2.5"
                >
                  Residence of Interest
                </label>
                <select
                  id="residence-select"
                  value={residenceId}
                  onChange={(e) => setResidenceId(e.target.value)}
                  className="w-full min-h-[46px] border border-white/18 bg-[#121110] px-4 py-2.5 text-[14px] text-white rounded-[2px] focus:border-[#C69B6D] focus:outline-none focus:ring-1 focus:ring-[#C69B6D]"
                >
                  <option value="portfolio">Full Private Portfolio — Tenerife, Lanzarote &amp; Gran Canaria</option>
                  {RESIDENCES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.location} ({r.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred time window */}
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F2EC]/65 mb-2.5">
                  Preferred Time (Canary Islands)
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {VIEWING_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={timeSlot === slot}
                      onClick={() => setTimeSlot(slot)}
                      className={`min-h-[44px] sm:min-h-[40px] border px-2 sm:px-3 py-2 text-[11px] sm:text-[12px] leading-snug tracking-[0.02em] rounded-[2px] tabular-nums cursor-pointer transition-colors duration-200 ${
                        timeSlot === slot
                          ? 'border-[#C69B6D] bg-[#C69B6D]/15 text-[#D6B087]'
                          : 'border-white/12 bg-transparent text-[#F5F2EC]/68 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name field */}
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F2EC]/65 mb-2"
                >
                  Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                  }}
                  placeholder="Elena Morales"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                  className="w-full min-h-[46px] border border-white/18 bg-[#121110] px-4 py-2.5 text-[14px] text-white placeholder:text-white/30 rounded-[2px] focus:border-[#C69B6D] focus:outline-none focus:ring-1 focus:ring-[#C69B6D]"
                />
                {errors.name && (
                  <p id="inquiry-name-error" className="mt-1.5 text-[12px] text-[#E6A28B]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* WhatsApp / Telegram field */}
              <div>
                <label
                  htmlFor="inquiry-contact"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F2EC]/65 mb-2"
                >
                  WhatsApp / Telegram
                </label>
                <input
                  id="inquiry-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) setErrors((prev) => ({...prev, contact: undefined}));
                  }}
                  placeholder="+34 600 123 456 or @username"
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? 'inquiry-contact-error' : undefined}
                  className="w-full min-h-[46px] border border-white/18 bg-[#121110] px-4 py-2.5 text-[14px] text-white placeholder:text-white/30 rounded-[2px] focus:border-[#C69B6D] focus:outline-none focus:ring-1 focus:ring-[#C69B6D]"
                />
                {errors.contact && (
                  <p id="inquiry-contact-error" className="mt-1.5 text-[12px] text-[#E6A28B]">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full min-h-[50px] bg-[#C69B6D] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#161514] rounded-[2px] cursor-pointer transition-colors duration-200 hover:bg-[#D6B087] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Confirm {format === 'video' ? 'Live Video Tour' : 'Private Viewing'}
                </button>
                <p className="mt-3 text-center text-[12px] font-light text-[#F5F2EC]/50">
                  Private response within minutes via WhatsApp or Telegram.
                  {recentCount > 0 ? ` (${recentCount} saved on this device)` : ''}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
