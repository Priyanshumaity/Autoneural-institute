import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/webinarData';
import { CrazySeatButton } from './CrazySeatButton';

interface NavbarProps {
  offerPriceInr: number;
  onRegisterClick: (source: string) => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#companies', label: 'Companies' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#bonuses', label: 'Perks' },
  { href: '#faqs', label: 'FAQs' },
];

export function Navbar({ offerPriceInr, onRegisterClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Slim Non-Sticky Announcement Bar */}
      <div className="bg-[#11131A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-3 text-center">
          <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-slate-100">
            Live Weekend AI Masterclass —{' '}
            <span className="text-[#C8FF2E] font-extrabold">Just ₹{offerPriceInr}</span>{' '}
            <span className="line-through text-slate-400 font-mono">₹5,000</span>
          </p>
          <span aria-hidden="true" className="hidden sm:inline text-white/30">·</span>
          <button
            type="button"
            onClick={() => onRegisterClick('announcement_bar')}
            className="hidden sm:inline text-xs font-extrabold text-[#C8FF2E] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Grab Seat
          </button>
        </div>
      </div>

      {/* Sticky 3-Zone Warm White Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Official AutoNeural Brand Mark */}
          <a
            href="#home"
            className="flex items-center shrink-0 rounded-lg bg-white px-2.5 py-1 border border-[#E5DEC9]/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0057FF]"
            aria-label="AutoNeural Institute of Technology Home"
          >
            <img
              src={BRAND_LOGO_URL}
              alt="AutoNeural Institute of Technology"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#525666]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#11131A] hover:underline underline-offset-8 decoration-[#0057FF] decoration-2 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Gen-Z CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <CrazySeatButton
              label={`Seat for ₹${offerPriceInr}`}
              offerPriceInr={offerPriceInr}
              onClick={() => onRegisterClick('navbar_cta')}
              variant="volt"
              size="md"
            />

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-[#E5DEC9] bg-white text-[#11131A] hover:bg-[#F3EFE6] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#E5DEC9] bg-[#FAF8F3] px-4 py-4 space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#11131A] hover:bg-[#F3EFE6]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
