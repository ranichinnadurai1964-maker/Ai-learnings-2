import { useState } from 'react';
import { AppView } from '../data/academyData';

interface HeaderProps {
  activeView: AppView;
  activeSection: string;
  bagCount: number;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onOpenBag: () => void;
}

export function Header({
  activeView,
  activeSection,
  bagCount,
  onNavigate,
  onOpenBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (activeView === 'checkout') {
    return (
      <header className="sticky top-0 z-40 bg-charcoal text-on-charcoal border-b border-light-outline/30">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('academy')}
            className="shrink-0 inline-flex items-center gap-gutter-xs min-h-10 px-gutter-sm py-1 rounded text-on-charcoal/90 hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-lg">Back to Academy</span>
          </button>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-accent text-on-accent shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                sports_soccer
              </span>
            </span>
            <span className="font-display text-headline-md uppercase tracking-tight text-on-charcoal whitespace-nowrap">
              Apex Pitch Checkout
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-gutter-xs text-accent font-label text-label-sm shrink-0 whitespace-nowrap">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              lock
            </span>
            <span>Encrypted Booking</span>
          </div>
        </div>
      </header>
    );
  }

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-charcoal text-on-charcoal border-b border-light-outline/30">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => handleLinkClick('academy', 'academy-hero')}
          className="flex items-center gap-gutter-sm shrink-0 text-left"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-accent text-on-accent shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              sports_soccer
            </span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-headline-md tracking-tight uppercase text-on-charcoal whitespace-nowrap">
              Apex Pitch
            </span>
            <span className="font-label text-label-sm text-accent uppercase tracking-wider whitespace-nowrap">
              Academy &amp; Gear
            </span>
          </div>
        </button>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => handleLinkClick('coach', 'bio-hero')}
            aria-current={activeView === 'coach' ? 'page' : undefined}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeView === 'coach'
                ? 'text-accent'
                : 'text-on-charcoal/90 hover:text-accent'
            }`}
          >
            Coach
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('academy', 'schedule')}
            aria-current={activeView === 'academy' && activeSection === 'schedule' ? 'page' : undefined}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeView === 'academy' && activeSection === 'schedule'
                ? 'text-accent'
                : 'text-on-charcoal/90 hover:text-accent'
            }`}
          >
            Schedule
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('academy', 'store')}
            aria-current={activeView === 'academy' && activeSection === 'store' ? 'page' : undefined}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeView === 'academy' && activeSection === 'store'
                ? 'text-accent'
                : 'text-on-charcoal/90 hover:text-accent'
            }`}
          >
            Gear Store
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('academy', 'results')}
            aria-current={activeView === 'academy' && activeSection === 'results' ? 'page' : undefined}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
              activeView === 'academy' && activeSection === 'results'
                ? 'text-accent'
                : 'text-on-charcoal/90 hover:text-accent'
            }`}
          >
            Results
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('checkout')}
            className="hidden sm:inline-flex items-center justify-center min-h-10 px-gutter-md py-gutter-xs rounded bg-accent text-on-accent font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>Book Session</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open gear bag with ${bagCount} items`}
            className="relative inline-flex items-center justify-center gap-gutter-xs min-h-10 px-gutter-md py-gutter-xs rounded border border-on-charcoal/25 bg-light-inverse-surface text-on-charcoal font-label text-label-lg hover:border-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="hidden sm:inline">Bag</span>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-accent text-on-accent font-mono text-label-sm tabular-nums"
            >
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-inverse-surface text-on-charcoal"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline/30 bg-charcoal px-gutter-md py-gutter-md">
          <nav className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleLinkClick('coach', 'bio-hero')}
              className={`py-gutter-xs text-left font-label text-label-lg ${
                activeView === 'coach' ? 'text-accent' : 'text-on-charcoal hover:text-accent'
              }`}
            >
              Coach Credentials
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('academy', 'schedule')}
              className="py-gutter-xs text-left font-label text-label-lg text-on-charcoal hover:text-accent"
            >
              Training Schedule
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('academy', 'store')}
              className="py-gutter-xs text-left font-label text-label-lg text-on-charcoal hover:text-accent"
            >
              Custom Gear Store
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('academy', 'results')}
              className="py-gutter-xs text-left font-label text-label-lg text-on-charcoal hover:text-accent"
            >
              Player Results
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('checkout')}
              className="mt-gutter-xs min-h-11 px-gutter-md rounded bg-accent text-on-accent font-label text-label-lg text-center"
            >
              Book Session
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
