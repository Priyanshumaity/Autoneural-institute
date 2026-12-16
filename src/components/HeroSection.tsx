'use client';

import Link from 'next/link';
import {
  Award,
  Calendar,
  Clock,
  Cpu,
  Gift,
  GraduationCap,
  Star,
  TerminalSquare,
  Zap,
} from 'lucide-react';
import { HERO_BACKGROUND_IMAGE_URL } from '@/data/webinarData';
import type { WebinarConfig } from '@/types/webinar';
import { formatInrNumber } from '@/utils/webinarLogic';
import { OriginalBrandLogo } from './CompanyLogoMark';
import { CountdownTimer } from './CountdownTimer';
import { CourseToolBadge, CourseToolGlyph, type CourseToolKey } from './CourseToolLogo';
import { CrazySeatButton } from './CrazySeatButton';
import { HumanAvatarCluster } from './HumanAvatarCluster';

interface HeroSectionProps {
  config: WebinarConfig;
  initialNowMs: number;
  serverOffsetMs: number;
}

const FLAGSHIP_TOOLS_LOGOS: Array<{ key: CourseToolKey; label: string }> = [
  { key: 'chatgpt', label: 'ChatGPT' },
  { key: 'claude', label: 'Claude' },
  { key: 'gemini', label: 'Gemini' },
  { key: 'perplexity', label: 'Perplexity' },
  { key: 'canva', label: 'Canva' },
  { key: 'runway', label: 'Runway' },
  { key: 'elevenlabs', label: 'ElevenLabs' },
  { key: 'sheets', label: 'Sheets & Excel' },
  { key: 'n8n', label: 'n8n' },
  { key: 'api', label: 'REST APIs & Webhooks' },
  { key: 'hubspot', label: 'HubSpot CRM' },
  { key: 'figma', label: 'Figma' },
  { key: 'lovable', label: 'Lovable' },
  { key: 'supabase', label: 'Supabase' },
  { key: 'vercel', label: 'Vercel' },
  { key: 'github', label: 'GitHub' },
];

const LIVE_STACK_TOOLS: Array<{
  label: string;
  sub: string;
  logos: CourseToolKey[];
}> = [
  {
    label: 'ChatGPT, Claude & Gemini',
    sub: 'Weeks 1–2 · Prompting & Projects',
    logos: ['chatgpt', 'claude', 'gemini'],
  },
  {
    label: 'Canva, Runway & Voice',
    sub: 'Weeks 3–4 · Visual, Video & Audio',
    logos: ['canva', 'runway', 'elevenlabs'],
  },
  {
    label: 'n8n, APIs & Sheets',
    sub: 'Week 5 · Automation & Webhooks',
    logos: ['n8n', 'api', 'sheets'],
  },
  {
    label: 'AI Agents & HubSpot CRM',
    sub: 'Week 6 · Lead Pipeline Ops',
    logos: ['hubspot', 'n8n', 'claude'],
  },
  {
    label: 'Figma, Lovable & Deploy',
    sub: 'Weeks 7–8 · Web Apps & Client Sprint',
    logos: ['figma', 'lovable', 'supabase'],
  },
];

const HERO_POWER_HIGHLIGHTS = [
  {
    title: 'Zero Coding Required',
    subtitle: 'Beginner-Friendly · Live Step-by-Step',
    badge: 'OPEN TO ALL',
    icon: TerminalSquare,
  },
  {
    title: '₹10,000 Perks FREE',
    subtitle: '5 Playbooks, Templates & Roadmap',
    badge: 'INCLUDED FREE',
    icon: Gift,
  },
  {
    title: 'Official Certificate',
    subtitle: 'Verified Credential + LMS Portal',
    badge: 'AIT CERTIFIED',
    icon: Award,
  },
];

export function HeroSection({ config, initialNowMs, serverOffsetMs }: HeroSectionProps) {
  const isActive = config.offerStatus === 'active';

  return (
    <section className="relative bg-[#050A18] border-b border-[#E2E8F0]">
      {/* Compact Blue-to-Black Launch Strip */}
      <div className="bg-gradient-to-r from-[#173B8F] via-[#0B193D] to-[#060912] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-1.5 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[11px] sm:text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
            <span className="uppercase tracking-wider text-white">
              8-Week Flagship Launch Webinar · Pick {config.saturdayDate} OR {config.sundayDate}
            </span>
          </div>
          <div className="flex items-center gap-3 text-blue-100/90">
            <span className="tabular-nums">
              {config.scheduleTime} · {config.durationLabel} Live ({config.meetingPlatform})
            </span>
            <span className="hidden md:inline text-[#60A5FA]">|</span>
            <span className="hidden md:inline text-[#93C5FD] font-extrabold">
              Real AutoNeural Client Projects + ₹10,000 Perks
            </span>
          </div>
        </div>
      </div>

      {/* Zero-Scroll Above-the-Fold Hero Stage */}
      <div className="relative overflow-hidden lg:min-h-[calc(100svh-86px)] lg:max-h-[820px] flex items-center">
        {/* Background Photo — Unobstructed on the Right */}
        <img
          src={HERO_BACKGROUND_IMAGE_URL}
          alt="AutoNeural AI student looking forward against a modern glass campus"
          className="absolute inset-0 h-full w-full object-cover object-[76%_22%] sm:object-[72%_20%] lg:object-right"
        />

        {/* Smooth Blue-to-Black Left Readability Scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040814] via-[#071534]/93 via-[48%] to-[#050C1F]/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814] via-transparent to-[#040814]/40 lg:via-transparent lg:to-transparent"
          aria-hidden="true"
        />

        {/* Compact High-Impact Content Fitted Within Viewport Height */}
        <div
          data-testid="hero-fit-container"
          className="relative z-10 mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-3"
        >
          <div className="max-w-2xl space-y-2.5">
            {/* Flagship Launch Context Row */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/40 bg-[#1D4ED8]/35 backdrop-blur-md px-3 py-0.5 text-[11px] font-extrabold text-[#BFDBFE] tracking-wide uppercase">
                <Cpu className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
                Launch Webinar · 8-Week / 24-Class AI Programme
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                <Star className="h-3 w-3 fill-[#60A5FA] text-[#60A5FA]" aria-hidden="true" />
                <span>48 Hours Curriculum Preview</span>
              </div>
            </div>

            {/* Tight Editorial Display Headline */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.06]">
              AI Productivity, Development &amp;{' '}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#93C5FD] to-[#3B82F6] bg-clip-text text-transparent">
                Business Automation
              </span>
              .
            </h1>

            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-xl font-semibold">
              Join our live ₹{config.offerPriceInr} weekend overview of AIT&apos;s 24-class flagship
              programme led by mentors from{' '}
              <strong className="text-white font-extrabold">
                Microsoft, Jio, McKinsey, EXL, Yum! Brands, FYND &amp; IIT Kharagpur
              </strong>
              . Watch a live n8n &amp; AI CRM workflow demo and qualify for{' '}
              <strong className="text-white font-extrabold underline decoration-[#3B82F6] decoration-2 underline-offset-4">
                real client projects at AutoNeural
              </strong>
              .
            </p>

            {/* Compact Highlighted 3-Pillar Cards: Zero Coding / ₹10,000 Perks / Official Certificate */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {HERO_POWER_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                const isCenter = idx === 1;
                return (
                  <div
                    key={item.title}
                    className={`rounded-xl p-2.5 sm:p-3 backdrop-blur-md border transition-all ${
                      isCenter
                        ? 'bg-gradient-to-br from-[#2563EB]/92 via-[#1D4ED8]/85 to-[#0B193D]/95 border-[#93C5FD]/65 shadow-[0_10px_24px_-10px_rgba(37,99,235,0.75)]'
                        : 'bg-gradient-to-br from-[#0F2457]/85 to-[#060B17]/92 border-[#60A5FA]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-md ${
                          isCenter
                            ? 'bg-white text-[#1D4ED8]'
                            : 'bg-[#2563EB]/30 border border-[#60A5FA]/40 text-[#93C5FD]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                          isCenter
                            ? 'bg-[#070E22]/65 text-white'
                            : 'bg-[#2563EB]/25 text-[#93C5FD]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div className="font-display text-xs sm:text-sm font-extrabold text-white leading-tight">
                      {item.title}
                    </div>
                    <div
                      className={`mt-0.5 text-[10px] sm:text-[11px] font-semibold leading-tight ${
                        isCenter ? 'text-blue-100' : 'text-blue-200/80'
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Pricing + Countdown + Session Bar */}
            <div className="rounded-2xl border border-[#60A5FA]/30 bg-[#071129]/85 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3 space-y-2 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)]">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-200/80">
                        Launch Pass
                      </span>
                      <span className="rounded bg-[#2563EB] px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-white">
                        99% OFF
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                        ₹{config.offerPriceInr}
                      </span>
                      {config.gstLabel && (
                        <span className="text-xs font-extrabold text-[#93C5FD]">
                          {config.gstLabel}
                        </span>
                      )}
                      <span className="text-sm font-bold text-slate-400 line-through tabular-nums">
                        ₹{formatInrNumber(config.originalPriceInr)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-0.5">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#93C5FD]">
                    Cohort Closes In
                  </span>
                  <CountdownTimer
                    deadlineIso={config.countdownDeadlineIso}
                    initialNowMs={initialNowMs}
                    serverOffsetMs={serverOffsetMs}
                    compact
                    dark
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-white/12 text-[11px] font-bold text-white">
                <div className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1">
                  <Calendar className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Pick 1 Day: {config.saturdayDate} or {config.sundayDate}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] border border-white/10 px-2.5 py-1">
                  <Clock className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {config.scheduleTime} · {config.durationLabel} Live ({config.meetingPlatform})
                  </span>
                </div>
              </div>
            </div>

            {/* Primary CTA + Secondary Syllabus & Portal Links */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-0.5">
              <CrazySeatButton
                href="/checkout"
                disabled={!isActive}
                priceInr={config.offerPriceInr}
                label={
                  isActive
                    ? `Reserve Launch Seat · ₹${config.offerPriceInr}`
                    : 'Registrations Closed'
                }
                sublabel="Create LMS Login → Razorpay Checkout → Instant Access"
                size="md"
                variant="blue"
              />
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/programme"
                  className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#60A5FA]/45 bg-[#1D4ED8]/25 backdrop-blur-md px-4 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#1D4ED8]/45 transition-colors"
                >
                  8-Week Syllabus
                </Link>
                <Link
                  href="/portal"
                  className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-4 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-white/20 hover:border-[#93C5FD] transition-colors"
                >
                  <GraduationCap className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  Student Portal
                </Link>
              </div>
            </div>

            <div className="pt-0.5">
              <HumanAvatarCluster
                variant="mixed"
                size="xs"
                dark
                label="Led by 6 Industry Engineers & Built for All Cohorts"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Crisp White 8-Week Syllabus Tools Logo Wall & Pillars Immediately Below Hero */}
      <div className="bg-white border-t border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B1120] flex items-center gap-2">
              <Zap className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              What Our Flagship 8-Week (24-Class · 48-Hour) Syllabus Covers
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <OriginalBrandLogo name="Microsoft" size="xs" />
              <OriginalBrandLogo name="McKinsey & Company" size="xs" />
              <OriginalBrandLogo name="Jio" size="xs" />
              <OriginalBrandLogo name="EXL" size="xs" />
              <OriginalBrandLogo name="IIT Kharagpur" size="xs" />
            </div>
          </div>

          {/* Real Brand Logos for All Flagship Course Platforms & APIs */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              {FLAGSHIP_TOOLS_LOGOS.map((tool) => (
                <CourseToolBadge key={tool.key} tool={tool.key} label={tool.label} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {LIVE_STACK_TOOLS.map((tool) => (
              <div
                key={tool.label}
                className="flex flex-col gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 hover:border-[#2563EB]/40 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  {tool.logos.map((logoKey) => (
                    <CourseToolGlyph
                      key={`${tool.label}-${logoKey}`}
                      tool={logoKey}
                      className="h-6 w-6 shrink-0"
                    />
                  ))}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs font-extrabold text-[#0B1120] truncate">
                    {tool.label}
                  </div>
                  <div className="text-[11px] font-semibold text-[#64748B] truncate">
                    {tool.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
