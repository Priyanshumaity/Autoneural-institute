'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GraduationCap, Menu, Shield, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '@/data/webinarData';
import type { WebinarConfig } from '@/types/webinar';

interface NavbarProps {
  config: WebinarConfig;
}

export function Navbar({ config }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Mentors', href: '/#mentors' },
    { label: '8-Week Roadmap', href: '/#roadmap' },
    { label: 'Full Syllabus', href: '/programme' },
    { label: 'Client Projects', href: '/#client-projects' },
    { label: 'Certificate', href: '/#certificate' },
    { label: 'Perks', href: '/#bonuses' },
    { label: 'FAQ', href: '/#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md"
          aria-label="AutoNeural Institute of Technology Home"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="AutoNeural Institute of Technology"
            className="h-8 sm:h-9 w-auto"
          />
        </Link>

        <nav className="hidden xl:flex items-center gap-4 shrink-0" aria-label="Main navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-bold text-[#475569] hover:text-[#2563EB] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-extrabold text-[#0B1120] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
          >
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
            Student Portal
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#475569] hover:text-[#0B1120] hover:border-[#0B1120]/40 transition-colors"
          >
            <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Admin
          </Link>
          <Link
            href="/checkout"
            className="animate-cta-shake inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-3.5 py-1.5 text-xs font-extrabold text-white hover:from-[#3B82F6] hover:to-[#1D4ED8] transition-all shadow-sm"
          >
            Reserve Seat · ₹{config.offerPriceInr}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#0B1120] hover:bg-[#EFF6FF]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-bold text-[#0B1120] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E2E8F0]">
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-xs font-extrabold text-[#0B1120]"
            >
              <GraduationCap className="h-3.5 w-3.5 text-[#2563EB]" />
              Student Portal
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-xs font-bold text-[#475569]"
            >
              <Shield className="h-3.5 w-3.5" />
              Master Admin
            </Link>
          </div>
          <Link
            href="/checkout"
            onClick={() => setMobileOpen(false)}
            className="block w-full rounded-lg bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-3 text-center text-sm font-extrabold text-white"
          >
            Reserve My Seat for ₹{config.offerPriceInr}
          </Link>
        </div>
      )}
    </header>
  );
}
