import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import type {ViewingFormat} from '../data/residences';

interface HeaderProps {
  onOpenModal: (options?: {
    context?: 'viewing' | 'concierge' | 'portfolio';
    format?: ViewingFormat;
    residenceId?: string;
  }) => void;
}

export function Header({onOpenModal}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#161514]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4 lg:gap-8 lg:px-12 lg:py-5">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="font-serif text-[16px] sm:text-[20px] lg:text-[21px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
        >
          CANARIA ESTATES
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8 text-[13px] font-normal tracking-[0.04em] text-[#F5F2EC]/88"
        >
          <a
            href="#residences"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('residences');
            }}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#D6B087] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C69B6D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#D6B087]"
          >
            Tenerife &amp; Lanzarote
          </a>
          <a
            href="#architecture"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('architecture');
            }}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#D6B087] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C69B6D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#D6B087]"
          >
            Architecture
          </a>
          <a
            href="#private-viewings"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('private-viewings');
            }}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#D6B087] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C69B6D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#D6B087]"
          >
            Private Viewings
          </a>
          <button
            type="button"
            onClick={() => onOpenModal({context: 'concierge', format: 'video'})}
            className="relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:text-[#D6B087] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C69B6D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#D6B087]"
          >
            AI Concierge
          </button>
        </nav>

        {/* Zone 3: Single outlined primary header action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal({context: 'portfolio', format: 'video'})}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-medium tracking-[0.09em] uppercase text-white border border-white/45 rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:border-[#C69B6D] hover:bg-[#C69B6D]/12 hover:text-[#F5F2EC] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
          >
            Request Portfolio
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center text-white border border-white/25 rounded-[2px] cursor-pointer transition-colors duration-200 hover:border-[#C69B6D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C69B6D]"
          >
            {menuOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#161514]/96 backdrop-blur-lg animate-fade-in">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex w-full max-w-[1440px] flex-col px-5 sm:px-6 py-5 divide-y divide-white/8"
          >
            <a
              href="#residences"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('residences');
              }}
              className="py-4 text-left text-[15px] text-[#F5F2EC]/90 hover:text-[#D6B087] transition-colors"
            >
              Tenerife &amp; Lanzarote
            </a>
            <a
              href="#architecture"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('architecture');
              }}
              className="py-4 text-left text-[15px] text-[#F5F2EC]/90 hover:text-[#D6B087] transition-colors"
            >
              Architecture
            </a>
            <a
              href="#private-viewings"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('private-viewings');
              }}
              className="py-4 text-left text-[15px] text-[#F5F2EC]/90 hover:text-[#D6B087] transition-colors"
            >
              Private Viewings
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenModal({context: 'concierge', format: 'video'});
              }}
              className="py-4 text-left text-[15px] text-[#F5F2EC]/90 hover:text-[#D6B087] transition-colors cursor-pointer"
            >
              AI Concierge
            </button>
            <div className="pt-5 pb-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenModal({context: 'portfolio', format: 'video'});
                }}
                className="w-full min-h-[48px] py-3.5 px-6 text-[12px] font-medium uppercase tracking-[0.12em] text-[#161514] bg-[#C69B6D] rounded-[2px] cursor-pointer transition-colors hover:bg-[#D6B087]"
              >
                Request Portfolio
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
