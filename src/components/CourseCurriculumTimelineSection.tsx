'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Video,
  Wrench,
} from 'lucide-react';
import {
  ASSESSMENT_WEIGHTS,
  CAPSTONE_OPTIONS,
  CRM_PIPELINE_STAGES,
  PROGRAMME_OVERVIEW,
  PROGRAMME_WEEKS,
} from '@/data/webinarData';
import type { WebinarConfig } from '@/types/webinar';
import { HumanAvatarCluster } from './HumanAvatarCluster';

interface CourseCurriculumTimelineSectionProps {
  config: WebinarConfig;
}

const WEEK_ICONS = [
  Sparkles,
  Bot,
  ImageIcon,
  Video,
  FileSpreadsheet,
  GitBranch,
  Code2,
  Briefcase,
];

export function CourseCurriculumTimelineSection({
  config,
}: CourseCurriculumTimelineSectionProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const weekCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [visibleWeeks, setVisibleWeeks] = useState<Record<number, boolean>>({
    1: true,
    2: true,
  });
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const [scrollProgress, setScrollProgress] = useState<number>(0.18);

  useEffect(() => {
    const cards = weekCardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const weekNum = Number(entry.target.getAttribute('data-week-number') || '0');
          if (!weekNum) return;
          if (entry.isIntersecting) {
            setVisibleWeeks((prev) => ({ ...prev, [weekNum]: true }));
            if (entry.intersectionRatio >= 0.35) {
              setActiveWeek(weekNum);
            }
          }
        });
      },
      { threshold: [0.12, 0.35, 0.65], rootMargin: '-40px 0px -60px 0px' }
    );

    cards.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const container = timelineRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const totalTravel = Math.max(1, rect.height - viewportH * 0.45);
      const passed = viewportH * 0.55 - rect.top;
      const ratio = Math.min(1, Math.max(0.08, passed / totalTravel));
      setScrollProgress(ratio);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const selectedWeekObj =
    PROGRAMME_WEEKS.find((w) => w.weekNumber === activeWeek) || PROGRAMME_WEEKS[0];

  return (
    <section
      id="roadmap"
      className="scroll-mt-16 bg-white py-16 sm:py-24 border-b border-[#E2E8F0] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header Introducing the 8-Week Main Programme */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Complete 8-Week Flagship Curriculum
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B1120] leading-[1.08]">
              Graphical Roadmap:{' '}
              <span className="text-[#2563EB]">
                AI Productivity, Development &amp; Business Automation
              </span>
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
              {PROGRAMME_OVERVIEW.summary} Your ₹{config.offerPriceInr} weekend launch webinar gives
              you a live interactive preview + hands-on demo of this complete 8-week learning journey.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4 shrink-0">
            <HumanAvatarCluster
              variant="mentors"
              size="sm"
              label="Guided Live Across All 8 Weeks"
              sublabel="Microsoft, Jio, McKinsey, EXL & IIT KGP Faculty"
            />
            <Link
              href="/programme"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B1120] bg-[#0B1120] px-5 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors self-start lg:self-end"
            >
              <BookOpen className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              Explore Full 24-Class Syllabus
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Key Programme Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {PROGRAMME_OVERVIEW.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-1"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B]">
                {m.label}
              </div>
              <div className="font-display text-sm sm:text-base font-extrabold text-[#0B1120]">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Graphical Scroll-Animated 8-Week Timeline & Live Week Inspector */}
        <div ref={timelineRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Vertical Scroll-Animated 8-Week Progress Rail */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-10 space-y-4">
            {/* Background Track Line */}
            <div
              className="absolute left-3 sm:left-4 top-4 bottom-4 w-1 rounded-full bg-[#E2E8F0]"
              aria-hidden="true"
            />
            {/* GPU Scroll-Driven Progress Beam */}
            <div
              className="absolute left-3 sm:left-4 top-4 bottom-4 w-1 origin-top rounded-full bg-gradient-to-b from-[#2563EB] via-[#3B82F6] to-[#0B1120] transition-transform duration-150 ease-out"
              style={{ transform: `scaleY(${scrollProgress})` }}
              aria-hidden="true"
            />

            {PROGRAMME_WEEKS.map((week, idx) => {
              const Icon = WEEK_ICONS[idx % WEEK_ICONS.length];
              const isVisible = Boolean(visibleWeeks[week.weekNumber]);
              const isActive = activeWeek === week.weekNumber;

              return (
                <div
                  key={week.weekNumber}
                  ref={(el) => {
                    weekCardRefs.current[idx] = el;
                  }}
                  data-week-number={week.weekNumber}
                  data-testid={`roadmap-week-${week.weekNumber}`}
                  onClick={() => setActiveWeek(week.weekNumber)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveWeek(week.weekNumber);
                    }
                  }}
                  className={`relative rounded-2xl border p-5 transition-all duration-500 cursor-pointer ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-40 translate-y-3'
                  } ${
                    isActive
                      ? 'border-[#2563EB] bg-gradient-to-br from-[#0B193D] to-[#060B17] text-white shadow-[0_20px_44px_-20px_rgba(37,99,235,0.55)]'
                      : 'border-[#E2E8F0] bg-white text-[#0B1120] hover:border-[#2563EB]/60'
                  }`}
                >
                  {/* Node Marker on Vertical Rail */}
                  <span
                    className={`absolute -left-[25px] sm:-left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                      isActive
                        ? 'border-[#93C5FD] bg-[#2563EB] text-white scale-110'
                        : 'border-[#2563EB] bg-white text-[#2563EB]'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          isActive
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                              isActive ? 'text-[#93C5FD]' : 'text-[#2563EB]'
                            }`}
                          >
                            WEEK 0{week.weekNumber}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                              isActive
                                ? 'bg-white/10 text-blue-100'
                                : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]'
                            }`}
                          >
                            {week.phaseLabel}
                          </span>
                        </div>
                        <h3
                          className={`mt-1 font-display text-base sm:text-lg font-extrabold ${
                            isActive ? 'text-white' : 'text-[#0B1120]'
                          }`}
                        >
                          {week.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`text-[11px] font-bold ${
                        isActive ? 'text-[#93C5FD]' : 'text-[#64748B]'
                      }`}
                    >
                      3 Live Classes
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 text-xs sm:text-sm font-medium leading-relaxed ${
                      isActive ? 'text-blue-100/90' : 'text-[#475569]'
                    }`}
                  >
                    {week.objective}
                  </p>

                  {/* Compact Class Titles Strip inside each Week */}
                  <div className="mt-3 pt-3 border-t border-current/10 flex flex-wrap gap-1.5">
                    {week.classes.map((cls) => (
                      <span
                        key={cls.classNumber}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          isActive
                            ? 'bg-white/10 text-white'
                            : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B1120]'
                        }`}
                      >
                        C{cls.classNumber}: {cls.title}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Graphical Inspector for Active Week + Standard Class Format + CRM Flow */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
            {/* Active Week Classes Breakdown */}
            <div
              data-testid="active-week-inspector"
              className="rounded-3xl border-[1.5px] border-[#0B1120]/15 bg-[#F8FAFC] p-6 space-y-5 shadow-[0_20px_50px_-28px_rgba(11,17,32,0.2)]"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                <div>
                  <span className="font-mono text-xs font-extrabold text-[#2563EB]">
                    WEEK 0{selectedWeekObj.weekNumber} DEEP DIVE
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#0B1120] mt-0.5">
                    {selectedWeekObj.title}
                  </h3>
                </div>
                <span className="rounded-lg bg-[#0B1120] px-2.5 py-1 text-[11px] font-extrabold text-white shrink-0">
                  6 Guided Hours
                </span>
              </div>

              <div className="space-y-3">
                {selectedWeekObj.classes.map((cls) => (
                  <div
                    key={cls.classNumber}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#EFF6FF] border border-[#DBEAFE] px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#2563EB]">
                        CLASS {cls.classNumber}
                      </span>
                      <div className="flex flex-wrap gap-1 justify-end">
                        {cls.suggestedTools.slice(0, 3).map((tool) => (
                          <span
                            key={tool}
                            className="rounded bg-[#F8FAFC] border border-[#E2E8F0] px-1.5 py-0.5 text-[10px] font-bold text-[#475569]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="font-display text-sm font-extrabold text-[#0B1120]">
                      {cls.title}
                    </div>
                    <p className="text-xs font-medium text-[#475569] leading-relaxed">
                      <strong className="text-[#0B1120]">Live practical:</strong> {cls.livePractical}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Graphical 2-Hour Class Cadence Bar */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1120]">
                  <Clock className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  Standard 2-Hour Class Cadence
                </div>
                <span className="font-mono text-xs font-extrabold text-[#2563EB]">120 MINS</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {PROGRAMME_OVERVIEW.classCadence.map((seg, i) => (
                  <div
                    key={seg.segment}
                    className={`rounded-xl p-2.5 text-center ${
                      i === 2
                        ? 'bg-[#2563EB] text-white'
                        : i === 1
                          ? 'bg-[#0B193D] text-white'
                          : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B1120]'
                    }`}
                  >
                    <div className="font-mono text-xs font-extrabold">{seg.minutes}</div>
                    <div className="mt-0.5 text-[10px] font-bold leading-tight opacity-90">
                      {seg.segment}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-semibold text-[#475569]">
                Teaching rule: {PROGRAMME_OVERVIEW.teachingRule}
              </p>
            </div>

            {/* Graphical CRM Lead Pipeline Visual */}
            <div className="rounded-2xl bg-gradient-to-br from-[#14378A] via-[#0B193D] to-[#060912] text-white p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#93C5FD]">
                  <Database className="h-3.5 w-3.5" aria-hidden="true" />
                  CRM &amp; Lead System Pipeline (Week 6)
                </span>
                <span className="text-[10px] font-bold text-blue-200">Human-Approved</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {CRM_PIPELINE_STAGES.map((stage, i) => (
                  <div key={stage} className="flex items-center gap-1">
                    <span className="rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-extrabold text-white">
                      {stage}
                    </span>
                    {i < CRM_PIPELINE_STAGES.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 8 Capstone Options + Assessment Weight Visual Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
          <div className="lg:col-span-8 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                  Week 8 Capstone Build Options
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0B1120]">
                  8 Real-World Capstone Prototypes Students Can Ship
                </h3>
              </div>
              <Link
                href="/programme#capstones"
                className="text-xs font-extrabold text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                Full Capstone Specs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CAPSTONE_OPTIONS.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display text-xs sm:text-sm font-extrabold text-[#0B1120]">
                      {cap.title}
                    </div>
                    <span className="rounded bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-extrabold text-[#2563EB] shrink-0">
                      {cap.weekFocus}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#475569] leading-relaxed">
                    {cap.expectedBuild}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-[#0B1120]/15 bg-[#0B1120] text-white p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#93C5FD]">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                Assessment Breakdown
              </div>
              <div className="space-y-3">
                {ASSESSMENT_WEIGHTS.map((item) => (
                  <div key={item.component} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-white/90">{item.component}</span>
                      <span className="font-mono text-[#93C5FD]">{item.weightPercent}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                        style={{ width: `${item.weightPercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/12 space-y-3">
              <div className="flex items-start gap-2 text-xs text-blue-100/80">
                <CheckCircle2 className="h-4 w-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <span>
                  Experience the live webinar preview first for ₹{config.offerPriceInr}, then decide
                  if you want the full 8-week cohort.
                </span>
              </div>
              <Link
                href="/checkout"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#1D4ED8] transition-colors"
              >
                Register for Launch Webinar · ₹{config.offerPriceInr}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
