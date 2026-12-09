import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/eventData';
import { NavbarMascotSVG } from './MascotArtwork';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-purple-200/70 shadow-sm'
          : 'bg-white/60 backdrop-blur-sm border-b border-purple-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mascot + Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] rounded-lg pr-1"
        >
          <NavbarMascotSVG className="w-9 h-9 shrink-0" />
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#32104F]">
            TECH VISTA ’26
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] font-semibold text-[#32104F]/85 hover:text-[#7B2CBF] transition-colors whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] rounded"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#7B2CBF] to-[#EC4899] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
            </a>
          ))}
        </nav>

        {/* Right: Explore Event CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#ug-topics"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#7B2CBF] to-[#EC4899] hover:from-[#6B21A8] hover:to-[#DB2777] shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#32104F]"
          >
            Explore Event
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-purple-200 bg-white/90 text-[#32104F] hover:bg-[#FAF5FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-purple-200 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#32104F] hover:bg-[#FAF5FF] hover:text-[#7B2CBF] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#ug-topics"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#7B2CBF] to-[#EC4899]"
            >
              Explore Event
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
