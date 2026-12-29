import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../config/site';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenDownload: () => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'How It Works', route: 'how-it-works' },
  { label: 'Pricing', route: 'pricing' },
  { label: 'Runners', route: 'runners' },
  { label: 'FAQs', route: 'faqs' },
  { label: 'About', route: 'about' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenDownload,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070B12]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded-md"
          aria-label="DashMtaani home"
        >
          <div className="h-9 sm:h-10 w-[166px] sm:w-[196px] overflow-hidden flex items-center justify-start">
            <img
              src={SITE_CONFIG.assets.logoWordmarkDark}
              alt="DashMtaani"
              referrerPolicy="no-referrer"
              className="h-[92px] sm:h-[108px] w-auto max-w-none object-contain mix-blend-lighten select-none"
            />
          </div>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#10B948] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDownload}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#070B12] bg-[#10B948] hover:bg-[#19c953] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Get the App
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/10 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0B111C] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-white/[0.06] text-white'
                      : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                currentRoute === 'contact'
                  ? 'bg-white/[0.06] text-white'
                  : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              Contact &amp; Support
            </button>
            <div className="pt-3 mt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownload();
                }}
                className="w-full py-3 px-4 rounded-lg text-sm font-semibold text-[#070B12] bg-[#10B948] hover:bg-[#19c953] transition-colors min-h-[44px]"
              >
                Get the App
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
