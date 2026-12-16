'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  ASSESSMENT_WEIGHTS,
  CAPSTONE_OPTIONS,
  CRM_PIPELINE_STAGES,
  CROSS_INDUSTRY_EXAMPLES,
  PROGRAMME_OVERVIEW,
  PROGRAMME_WEEKS,
  RECOMMENDED_TOOL_STACK,
  RESPONSIBLE_AI_RULES,
} from '@/data/webinarData';
import type { WebinarConfig } from '@/types/webinar';
import { Navbar } from './Navbar';

interface ProgrammeSyllabusClientProps {
  config: WebinarConfig;
}

export function ProgrammeSyllabusClient({ config }: ProgrammeSyllabusClientProps) {
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const currentWeek =
    PROGRAMME_WEEKS.find((w) => w.weekNumber === selectedWeek) || PROGRAMME_WEEKS[0];

  return (
    <div className="min-h-screen bg-white text-[#0B1120]">
      <Navbar config={config} />

      {/* Top Executive Programme Masthead */}
      <section className="bg-gradient-to-br from-[#163A8C] via-[#0B193D] to-[#050811] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Launch Webinar Home
            </Link>
            <span className="rounded-full border border-[#93C5FD]/40 bg-[#2563EB]/30 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#BFDBFE]">
              {PROGRAMME_OVERVIEW.brandHeader}
            </span>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              {PROGRAMME_OVERVIEW.title}
            </h1>
            <p className="text-base sm:text-lg font-medium text-blue-100/90 leading-relaxed">
              {PROGRAMME_OVERVIEW.summary}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {PROGRAMME_OVERVIEW.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#93C5FD]">
                  {m.label}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-extrabold text-white">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/checkout"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#1D4ED8] transition-colors shadow-lg"
            >
              Start With the ₹{config.offerPriceInr} Launch Webinar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#client-projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-white/20 transition-colors"
            >
              Real Client Projects Track
            </Link>
          </div>
        </div>
      </section>

      {/* Complete 8-Week / 24-Class Interactive Syllabus Explorer */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              All 8 Weeks · 24 Live Classes
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0B1120]">
              Week-by-Week Syllabus &amp; Live Practicals
            </h2>
          </div>

          {/* Week Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {PROGRAMME_WEEKS.map((w) => {
              const active = w.weekNumber === selectedWeek;
              return (
                <button
                  key={w.weekNumber}
                  type="button"
                  onClick={() => setSelectedWeek(w.weekNumber)}
                  className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#2563EB] bg-[#0B1120] text-white shadow-md'
                      : 'border-[#E2E8F0] bg-white text-[#0B1120] hover:border-[#2563EB]/60'
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] font-extrabold ${
                      active ? 'text-[#93C5FD]' : 'text-[#2563EB]'
                    }`}
                  >
                    WEEK 0{w.weekNumber}
                  </div>
                  <div className="mt-1 font-display text-xs font-extrabold leading-snug line-clamp-2">
                    {w.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Week Detailed Class Cards */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
              <div>
                <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                  Week 0{currentWeek.weekNumber} · {currentWeek.phaseLabel}
                </span>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#0B1120]">
                  {currentWeek.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#475569]">
                  <strong>Weekly objective:</strong> {currentWeek.objective}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] px-4 py-2 text-xs font-extrabold text-[#2563EB]">
                <Clock className="h-4 w-4" aria-hidden="true" />3 Classes · 6 Guided Hours
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {currentWeek.classes.map((cls) => (
                <article
                  key={cls.classNumber}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-[#0B1120] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                        CLASS {cls.classNumber}
                      </span>
                      <span className="text-[11px] font-bold text-[#64748B]">2 Hours Live</span>
                    </div>

                    <h4 className="font-display text-lg font-extrabold text-[#0B1120] leading-snug">
                      {cls.title}
                    </h4>

                    <p className="text-xs font-semibold text-[#2563EB]">
                      Outcome: {cls.learningOutcome}
                    </p>

                    <ul className="space-y-1.5">
                      {cls.topics.map((t) => (
                        <li
                          key={t}
                          className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] space-y-2 text-xs">
                    <div>
                      <strong className="text-[#0B1120]">Live practical:</strong>{' '}
                      <span className="text-[#475569]">{cls.livePractical}</span>
                    </div>
                    <div>
                      <strong className="text-[#0B1120]">Assignment:</strong>{' '}
                      <span className="text-[#475569]">{cls.assignment}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cls.suggestedTools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-white border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-extrabold text-[#0B1120]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capstone Projects & CRM Pipeline */}
      <section id="capstones" className="py-14 sm:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Capstone Portfolio Builds &amp; CRM Spec
            </div>
            <h2 className="font-display text-3xl font-extrabold text-[#0B1120]">
              8 Capstone Project Tracks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAPSTONE_OPTIONS.map((cap, idx) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#2563EB]">
                    CAPSTONE 0{idx + 1}
                  </span>
                  <span className="rounded bg-white border border-[#E2E8F0] px-2 py-0.5 text-[10px] font-bold text-[#475569]">
                    {cap.weekFocus}
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold text-[#0B1120]">{cap.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{cap.expectedBuild}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#14378A] via-[#0B193D] to-[#060912] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#93C5FD]">
                Section 5 · CRM &amp; Lead Management Pipeline
              </div>
              <h3 className="font-display text-2xl font-extrabold">
                Capture, Qualify, Route &amp; Follow Up Leads Safely
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                Students prototype form capture, duplicate checks, transparent lead scoring, task
                queues, and conversion dashboards while enforcing human review before external messages.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CRM_PIPELINE_STAGES.map((stage, i) => (
                <div key={stage} className="flex items-center gap-1.5">
                  <span className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-extrabold">
                    {stage}
                  </span>
                  {i < CRM_PIPELINE_STAGES.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Industry Use Cases & Tool Stack */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              11 Cross-Industry Productivity Examples
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CROSS_INDUSTRY_EXAMPLES.map((item) => (
                <div
                  key={item.industry}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-1.5"
                >
                  <div className="font-display text-sm font-extrabold text-[#0B1120]">
                    {item.industry}
                  </div>
                  <p className="text-xs font-medium text-[#475569]">{item.useCase}</p>
                  <div className="text-[11px] font-bold text-[#2563EB]">{item.benefit}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                Recommended Tool Stack (Disclosed Before Each Cohort)
              </div>
              <span className="text-xs font-semibold text-[#64748B]">
                Tools are examples; free-tier vs optional paid credits are clarified upfront.
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RECOMMENDED_TOOL_STACK.map((group) => (
                <div
                  key={group.area}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-2.5"
                >
                  <div className="font-display text-sm font-extrabold text-[#0B1120] flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    {group.area}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] px-2.5 py-1 text-[11px] font-bold text-[#0B1120]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assessment + Responsible AI + Honest AIT Course Promise */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                <Award className="h-4 w-4" aria-hidden="true" />
                Assessment &amp; Certificate Criteria
              </div>
              <p className="text-xs font-medium text-[#475569]">
                Recommended at least 80% attendance, weekly practicals, a practical portfolio, and
                capstone presentation.
              </p>
              <div className="space-y-3">
                {ASSESSMENT_WEIGHTS.map((w) => (
                  <div key={w.component} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-[#0B1120]">
                      <span>{w.component}</span>
                      <span className="text-[#2563EB]">{w.weightPercent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2563EB]"
                        style={{ width: `${w.weightPercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#0B1120]/15 bg-[#0B1120] text-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#93C5FD]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Responsible AI &amp; AIT Course Promise
              </div>
              <ul className="space-y-2">
                {RESPONSIBLE_AI_RULES.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-xs text-blue-100/85">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-4 text-xs text-white/90 leading-relaxed">
                <strong className="text-[#93C5FD]">AIT Course Promise:</strong>{' '}
                {PROGRAMME_OVERVIEW.coursePromise}
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#2563EB] to-[#0B193D] p-7 sm:p-9 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                Attend the ₹{config.offerPriceInr} Live Launch Webinar This Weekend
              </h3>
              <p className="text-sm text-blue-100">
                Experience the curriculum live, collect ₹10,000 free perks, and set up your Student
                LMS login in 60 seconds.
              </p>
            </div>
            <Link
              href="/checkout"
              className="animate-cta-shake inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1120] hover:bg-blue-50 transition-colors shrink-0"
            >
              Reserve My Seat · ₹{config.offerPriceInr}
              <ArrowRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
