'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Code2,
  GraduationCap,
  Layers,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { COHORT_HUMAN_AVATARS, LEARNING_MODULES } from '@/data/webinarData';
import type { WebinarConfig } from '@/types/webinar';

interface OpportunityAndCurriculumSectionProps {
  config: WebinarConfig;
}

const WHO_SHOULD_JOIN = [
  {
    title: 'Students & Fresh Graduates',
    personaLabel: COHORT_HUMAN_AVATARS[0].name,
    avatarUrl: COHORT_HUMAN_AVATARS[0].imageUrl,
    desc: 'Study productivity, digital workflows, AI-assisted websites, and portfolio capstones.',
    icon: GraduationCap,
  },
  {
    title: 'Employees & Professionals',
    personaLabel: COHORT_HUMAN_AVATARS[2].name,
    avatarUrl: COHORT_HUMAN_AVATARS[2].imageUrl,
    desc: 'Research, reporting, SOPs, spreadsheet analysis, task coordination, and workflow automation.',
    icon: Code2,
  },
  {
    title: 'Freelancers & Consultants',
    personaLabel: COHORT_HUMAN_AVATARS[3].name,
    avatarUrl: COHORT_HUMAN_AVATARS[3].imageUrl,
    desc: 'Brand kits, short video workflows, landing pages, n8n automations, and client delivery.',
    icon: Briefcase,
  },
  {
    title: 'Founders & Business Teams',
    personaLabel: COHORT_HUMAN_AVATARS[1].name,
    avatarUrl: COHORT_HUMAN_AVATARS[1].imageUrl,
    desc: 'Lead capture, CRM qualification pipelines, enquiry workflows, marketing, and operations.',
    icon: Rocket,
  },
];

const MODULE_META: Record<string, { duration: string; deliverable: string }> = {
  '01': { duration: 'Week 1 Focus · Live Overview', deliverable: 'Use-Case Map & Weekly SOP Playbook' },
  '02': { duration: 'Week 2 Focus · Live Lab', deliverable: 'Role Prompt Library + Custom AI Assistant' },
  '03': { duration: 'Weeks 3–4 Focus · Creative Stack', deliverable: 'Mini Brand Kit, Slide Deck & Short Reel Plan' },
  '04': { duration: 'Week 5 Focus · n8n & APIs', deliverable: 'Form-to-Sheets Workflow + Webhook Routing' },
  '05': { duration: 'Week 6 Focus · CRM & Agents', deliverable: 'Supervised AI Lead Management Prototype' },
  '06': { duration: 'Week 7 Focus · Web & Databases', deliverable: 'Responsive Landing Page + DB Intake Form' },
  '07': { duration: 'Week 8 Focus · Capstone & Client Track', deliverable: 'Tested Portfolio Case Study + AutoNeural Merit Path' },
};

export function OpportunityAndCurriculumSection({
  config,
}: OpportunityAndCurriculumSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

  const activeModule = LEARNING_MODULES[selectedIndex] || LEARNING_MODULES[0];
  const activeMeta = MODULE_META[activeModule.number] || {
    duration: 'Live Session Module',
    deliverable: 'Hands-On Practical Artifact',
  };

  const handlePrevModule = () => {
    setSelectedIndex((prev) => (prev - 1 + LEARNING_MODULES.length) % LEARNING_MODULES.length);
  };

  const handleNextModule = () => {
    setSelectedIndex((prev) => (prev + 1) % LEARNING_MODULES.length);
  };

  return (
    <section
      id="curriculum"
      className="scroll-mt-16 bg-[#F8F8F9] py-16 sm:py-22 border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Who Should Join Strip (GrowthSchool / Be10x Audience Relevance Block) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
                Built For Every Ambitious Learner
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111318]">
                Who Is This Live Workshop Designed For?
              </h2>
            </div>
            <span className="text-xs font-bold text-[#4B5563]">
              Zero prior AI or coding background required
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHO_SHOULD_JOIN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5 hover:border-[#2563EB]/50 transition-colors shadow-[0_6px_18px_-14px_rgba(17,19,24,0.2)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-12 w-12 shrink-0 rounded-full overflow-hidden border-2 border-[#2563EB]/25 bg-[#EFF6FF] shadow-xs">
                        <img
                          src={item.avatarUrl}
                          alt={item.personaLabel}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#2563EB] leading-tight">
                        {item.personaLabel}
                      </span>
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-extrabold text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#4B5563] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 7 Structured Modules — Interactive Curriculum Explorer (NextLeap / Inttrvu Style) */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                7 Webinar Preview Modules
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#111318] leading-tight">
                What the Launch Webinar <span className="text-[#2563EB]">Demonstrates Live</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#4B5563]">
                Preview every stage of our 8-Week &quot;AI Productivity, Development &amp; Business
                Automation&quot; programme before rolling smoothly into the graphical week-by-week
                roadmap below.
              </p>
            </div>
            <Link
              href="/programme"
              className="inline-flex items-center gap-2 rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-extrabold text-white self-start lg:self-auto hover:bg-[#2563EB] transition-colors"
            >
              <Sparkles className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              View Full 24-Class Syllabus →
            </Link>
          </div>

          {/* DESKTOP INTERACTIVE SPLIT SYLLABUS EXPLORER */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
            {/* Left Module Selector List */}
            <div
              className="lg:col-span-5 space-y-2.5"
              role="tablist"
              aria-label="7 Structured Curriculum Modules"
            >
              {LEARNING_MODULES.map((mod, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={mod.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between gap-3.5 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#111318] bg-[#111318] text-white shadow-[0_14px_34px_-16px_rgba(17,19,24,0.45)]'
                        : 'border-[#E5E7EB] bg-white text-[#111318] hover:border-[#2563EB]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold ${
                          isSelected
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#F3F4F6] text-[#111318]'
                        }`}
                      >
                        {mod.number}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base font-extrabold truncate">
                          {mod.title}
                        </div>
                        <div
                          className={`text-xs font-semibold truncate mt-0.5 ${
                            isSelected ? 'text-white/70' : 'text-[#6B7280]'
                          }`}
                        >
                          {mod.toolsCovered.join(' · ')}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected ? 'text-[#93C5FD] translate-x-0.5' : 'text-[#9CA3AF]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Module Deep-Dive Detail Card */}
            <div
              className="lg:col-span-7 sticky top-24 rounded-[28px] border-[1.5px] border-[#111318]/15 bg-white p-7 xl:p-8 shadow-[0_24px_60px_-28px_rgba(17,19,24,0.22)]"
              role="tabpanel"
              aria-label={`Module ${activeModule.number}: ${activeModule.title}`}
              data-testid="active-module-panel"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-lg bg-[#2563EB] px-3 py-1 font-mono text-xs font-extrabold text-white">
                    MODULE {activeModule.number} OF 07
                  </span>
                  <span className="rounded-lg bg-[#F8F8F9] border border-[#E5E7EB] px-3 py-1 text-xs font-bold text-[#4B5563]">
                    {activeMeta.duration}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevModule}
                    aria-label="Previous module"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextModule}
                    aria-label="Next module"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318] tracking-tight">
                    {activeModule.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base font-medium text-[#4B5563] leading-relaxed">
                    {activeModule.summary}
                  </p>
                </div>

                {/* Outcomes List */}
                <div className="space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#111318]">
                    Key Learning Outcomes
                  </div>
                  <ul className="space-y-2.5">
                    {activeModule.outcomes.map((out) => (
                      <li
                        key={out}
                        className="flex items-start gap-3 rounded-xl border border-[#F3F4F6] bg-[#F8F8F9] px-4 py-3 text-sm font-semibold text-[#111318]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverable + Tools Covered */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#111318] text-white p-4">
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">
                      Live Build Takeaway
                    </div>
                    <div className="mt-1.5 font-display text-sm font-extrabold text-white leading-snug">
                      {activeMeta.deliverable}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#4B5563]">
                      <Layers className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      Tools &amp; Concepts Covered
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeModule.toolsCovered.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg bg-white border border-[#E5E7EB] px-2.5 py-1 text-xs font-bold text-[#111318]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-[#4B5563]">
                    All 7 modules + templates included in your 1-day pass
                  </span>
                  <Link
                    href="/checkout"
                    className="animate-cta-shake inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#1D4ED8] transition-colors shrink-0"
                  >
                    Reserve My Seat · ₹{config.offerPriceInr}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE / TABLET INTERACTIVE ACCORDION LIST */}
          <div className="lg:hidden space-y-3">
            {LEARNING_MODULES.map((mod, idx) => {
              const isOpen = mobileOpenIndex === idx;
              const meta = MODULE_META[mod.number];
              return (
                <div
                  key={`mob-${mod.number}`}
                  className={`rounded-2xl border bg-white transition-colors ${
                    isOpen ? 'border-[#2563EB] shadow-sm' : 'border-[#E5E7EB]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 p-4 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold ${
                          isOpen ? 'bg-[#2563EB] text-white' : 'bg-[#111318] text-white'
                        }`}
                      >
                        {mod.number}
                      </span>
                      <span className="block min-w-0">
                        <span className="block font-display text-base font-extrabold text-[#111318]">
                          {mod.title}
                        </span>
                        <span className="block text-[11px] font-semibold text-[#6B7280] truncate">
                          {mod.toolsCovered.join(' · ')}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : 'text-[#4B5563]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 pt-2 border-t border-[#F3F4F6] space-y-3.5">
                      {meta && (
                        <div className="inline-flex items-center rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-extrabold text-[#2563EB]">
                          {meta.duration}
                        </div>
                      )}
                      <p className="text-sm font-medium text-[#4B5563] leading-relaxed">
                        {mod.summary}
                      </p>
                      <ul className="space-y-2">
                        {mod.outcomes.map((out) => (
                          <li
                            key={out}
                            className="flex items-start gap-2 text-xs font-semibold text-[#111318]"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                      {meta && (
                        <div className="rounded-xl bg-[#111318] text-white px-3.5 py-3">
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#93C5FD]">
                            Live Takeaway
                          </div>
                          <div className="text-xs font-bold text-white mt-0.5">
                            {meta.deliverable}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
