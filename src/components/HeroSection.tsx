import { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CountdownTimer } from './CountdownTimer';
import { CollegeCrestSvg, CompanyLogoMark, isCollegeAffiliation } from './CompanyLogoMark';
import { CrazySeatButton } from './CrazySeatButton';
import type { TrainerProfile, WebinarConfig } from '../types/webinar';

interface HeroSectionProps {
  config: WebinarConfig;
  trainers: TrainerProfile[];
  serverOffsetMs: number;
  onRegisterClick: (source: string) => void;
}

export function HeroSection({
  config,
  trainers,
  serverOffsetMs,
  onRegisterClick,
}: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeTrainers = trainers.length > 0 ? trainers : [];
  const activeTrainer = safeTrainers[activeIdx % Math.max(safeTrainers.length, 1)];

  useEffect(() => {
    if (safeTrainers.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % safeTrainers.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [safeTrainers.length, isPaused]);

  const handlePrev = () => {
    if (safeTrainers.length === 0) return;
    setActiveIdx((prev) => (prev - 1 + safeTrainers.length) % safeTrainers.length);
  };

  const handleNext = () => {
    if (safeTrainers.length === 0) return;
    setActiveIdx((prev) => (prev + 1) % safeTrainers.length);
  };

  const quickHighlights = [
    'Pick Saturday OR Sunday · 3:00 PM IST (1-Day Pass)',
    'Free Perks Worth ₹10,000 Included at ₹0 Extra',
    'Build your first AI Agent live — zero coding needed',
  ];

  const activeColleges = activeTrainer
    ? activeTrainer.affiliations.filter((aff) => isCollegeAffiliation(aff))
    : [];
  const activeCompanies = activeTrainer
    ? activeTrainer.affiliations.filter((aff) => !isCollegeAffiliation(aff))
    : [];

  return (
    <section
      id="home"
      className="relative bg-[#FAF8F3] text-[#11131A] overflow-hidden border-b border-[#E5DEC9]"
    >
      {/* Subtle warm editorial grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E5DEC9 1px, transparent 1px), linear-gradient(to bottom, #E5DEC9 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT COLUMN (7 cols): High-Impact Headline, Price Hook, Gen-Z Crazy CTA & Live Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              {/* Crisp Kicker */}
              <p className="text-xs sm:text-sm font-bold text-[#0057FF] tracking-wide">
                AutoNeural Institute of Technology · Live Weekend AI Masterclass
              </p>

              {/* Bold Multi-Color Highlighted Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-[#11131A]">
                Master{' '}
                <span className="text-[#0057FF]">AI Agents</span> &amp;{' '}
                <span className="underline decoration-[#FF4D2A] decoration-4 underline-offset-4">
                  Real Automation
                </span>{' '}
                — for{' '}
                <span className="inline-block bg-[#C8FF2E] text-[#11131A] px-3 py-0.5 rounded-xl border-2 border-[#11131A] shadow-[3px_3px_0px_#11131A] mt-1">
                  Just ₹{config.offerPriceInr}.
                </span>
              </h1>

              {/* Short, Easy-to-Understand Subheadline */}
              <p className="text-base sm:text-lg text-[#525666] leading-relaxed max-w-xl">
                Learn practical AI hands-on from builders at{' '}
                <strong className="font-extrabold text-[#11131A]">Microsoft</strong>,{' '}
                <strong className="font-extrabold text-[#11131A]">McKinsey</strong>,{' '}
                <strong className="font-extrabold text-[#11131A]">Jio</strong>,{' '}
                <strong className="font-extrabold text-[#11131A]">Deloitte</strong> &amp;{' '}
                <strong className="font-extrabold text-[#11131A]">IIT Kharagpur</strong>.
              </p>

              {/* Price Anchor + Schedule Strip (Immediately Visible Above the Fold on Mobile & Desktop) */}
              <div className="rounded-2xl bg-white border-2 border-[#11131A] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[4px_4px_0px_#E5DEC9]">
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-3xl sm:text-4xl font-black text-[#11131A] tabular-nums">
                      ₹{config.offerPriceInr}
                    </span>
                    <span className="text-xs font-extrabold text-[#FF4D2A] tracking-wide">
                      ONLY (1-DAY PASS)
                    </span>
                    <span className="font-mono text-base sm:text-lg text-[#525666] line-through decoration-[#FF4D2A] decoration-2 tabular-nums">
                      ₹{config.originalPriceInr.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs text-[#525666]">
                    Includes <strong className="text-[#11131A]">₹10,000 free perks</strong> · {config.gstNote}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col gap-2 sm:gap-1 sm:text-right border-t sm:border-t-0 sm:border-l border-[#E5DEC9] pt-3 sm:pt-0 sm:pl-5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#11131A] sm:justify-end">
                    <Calendar className="h-3.5 w-3.5 text-[#0057FF]" aria-hidden="true" />
                    {config.scheduleDays}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#525666] sm:justify-end">
                    <Clock className="h-3.5 w-3.5 text-[#FF4D2A]" aria-hidden="true" />
                    {config.scheduleTime}
                  </span>
                  {config.nextSessionDate && (
                    <span className="text-[11px] font-bold text-[#0057FF]">
                      Next: {config.nextSessionDate}
                    </span>
                  )}
                </div>
              </div>

              {/* Crazy Gen-Z Primary CTA + Clean Secondary Link */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                <CrazySeatButton
                  label={`Secure My Seat for ₹${config.offerPriceInr}`}
                  offerPriceInr={config.offerPriceInr}
                  originalPriceInr={config.originalPriceInr}
                  showPriceStrike
                  onClick={() => onRegisterClick('hero_primary_cta')}
                  variant="volt"
                  size="xl"
                />
                <a
                  href="#companies"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-[#E5DEC9] bg-white hover:border-[#11131A] text-[#11131A] font-bold text-sm sm:text-base px-5 py-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Companies &amp; Colleges
                </a>
              </div>

              {/* 3 Ultra-Short Scannable Wins */}
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {quickHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-[13px] font-semibold text-[#11131A] leading-snug"
                  >
                    <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded bg-[#0057FF] text-white shrink-0">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Synchronized IST Countdown Bar */}
            <CountdownTimer
              deadlineIso={config.countdownDeadlineIso}
              serverOffsetMs={serverOffsetMs}
              offerStatus={config.offerStatus}
              expiredMessage={config.expiredMessage}
              variant="warm"
            />
          </motion.div>

          {/* RIGHT COLUMN (5 cols): Super Cool Catchy "Your Live Industry Trainers" Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-5 relative overflow-hidden flex flex-col rounded-3xl bg-[#11131A] text-white border-2 border-[#11131A] shadow-[8px_8px_0px_#0057FF] p-5 sm:p-6 justify-between gap-4"
            data-testid="hero-trainer-showcase"
          >
            {/* Subtle top animated rotation progress line */}
            <div aria-hidden="true" className="absolute top-0 inset-x-0 h-1 bg-white/10">
              {!isPaused && activeTrainer && (
                <motion.div
                  key={`progress-${activeTrainer.id}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 4.5, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#C8FF2E] via-[#0057FF] to-[#FF4D2A]"
                />
              )}
            </div>

            {/* Top Bar: Catchy Heading + Prev/Next Controls */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-black text-[#C8FF2E] tracking-wide">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Your Live Industry Trainers</span>
                </p>
                <p className="text-[11px] text-slate-300 font-mono tabular-nums mt-0.5">
                  Spotlight {String(activeIdx + 1).padStart(2, '0')} / {String(safeTrainers.length).padStart(2, '0')} · Real Builders
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous trainer"
                  className="h-9 w-9 rounded-xl border border-white/15 bg-white/8 hover:bg-[#C8FF2E] hover:text-[#11131A] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next trainer"
                  className="h-9 w-9 rounded-xl border border-white/15 bg-white/8 hover:bg-[#C8FF2E] hover:text-[#11131A] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Smooth Animated Trainer Card with Big Picture + College & Company Highlights */}
            {activeTrainer && (
              <div className="flex-1 flex flex-col justify-center min-h-[370px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrainer.id}
                    initial={{ opacity: 0, x: 26, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -26, scale: 0.98 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    {/* BIG Portrait Frame + Name + Role + Experience */}
                    <div className="flex items-center gap-4">
                      <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl overflow-hidden border-2 border-[#C8FF2E] shadow-[4px_4px_0px_#0057FF] bg-[#1C2133] shrink-0">
                        <img
                          src={activeTrainer.imageUrl}
                          alt={activeTrainer.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover scale-[1.08]"
                        />
                      </div>

                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-block rounded-md bg-[#FF4D2A] text-white px-2 py-0.5 text-[10px] font-extrabold tracking-wide">
                            {activeTrainer.featuredLabel}
                          </span>
                          <span className="inline-block rounded-md bg-[#C8FF2E] text-[#11131A] px-2 py-0.5 font-mono text-[10px] font-black">
                            {activeTrainer.yearsExperience}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-[26px] font-extrabold text-white tracking-tight leading-[1.1]">
                          {activeTrainer.name}
                        </h2>
                        <p className="text-xs text-slate-300 leading-snug line-clamp-2">
                          {activeTrainer.headline}
                        </p>
                      </div>
                    </div>

                    {/* COLLEGE / ALMA MATER HIGHLIGHT BLOCK (Prominent Crest + Name) */}
                    {activeColleges.length > 0 && (
                      <div className="rounded-2xl bg-gradient-to-r from-[#C8FF2E]/18 via-[#0057FF]/18 to-transparent border border-[#C8FF2E]/45 p-3.5 space-y-2">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#C8FF2E] tracking-wide">
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>College / Alma Mater</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeColleges.map((col) => (
                            <div
                              key={`${activeTrainer.id}-col-${col.name}`}
                              className="flex items-center gap-2.5 rounded-xl bg-[#11131A]/90 border border-[#C8FF2E]/40 px-3 py-2 flex-1 min-w-[165px]"
                            >
                              <CollegeCrestSvg name={col.name} className="h-8 w-8 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-sm font-extrabold text-white leading-tight truncate">
                                  {col.name}
                                </p>
                                <p className="text-[10px] font-bold text-[#C8FF2E]">
                                  {col.relationship}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* COMPANIES WORKED AT HIGHLIGHT BLOCK */}
                    {activeCompanies.length > 0 && (
                      <div className="space-y-2">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#7CC4FF] tracking-wide">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Companies &amp; Industry Track Record</span>
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {activeCompanies.slice(0, 4).map((aff) => (
                            <CompanyLogoMark
                              key={`${activeTrainer.id}-hero-${aff.name}`}
                              affiliation={aff}
                              dark
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Concise Achievement + LinkedIn Verify */}
                    <div className="rounded-xl bg-white/[0.06] border border-white/12 px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <p className="text-xs font-bold text-slate-100 leading-snug line-clamp-2">
                        {activeTrainer.keyAchievement}
                      </p>
                      <a
                        href={activeTrainer.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${activeTrainer.name} on LinkedIn`}
                        className="inline-flex items-center gap-1 rounded-lg bg-white text-[#11131A] hover:bg-[#C8FF2E] text-[11px] font-extrabold px-2.5 py-1.5 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Interactive 6-Trainer Portrait Switcher Strip with First Names */}
            <div className="pt-3.5 border-t border-white/12 space-y-2.5">
              <div className="grid grid-cols-6 gap-2">
                {safeTrainers.map((t, idx) => {
                  const isActive = idx === activeIdx;
                  const firstName = t.name.split(' ')[0];
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`View trainer ${t.name}`}
                      aria-pressed={isActive}
                      className="group flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                    >
                      <div
                        className={`w-full rounded-xl overflow-hidden aspect-square transition-all duration-150 ${
                          isActive
                            ? 'ring-2 ring-[#C8FF2E] scale-105 shadow-[0_0_12px_rgba(200,255,46,0.35)]'
                            : 'opacity-60 group-hover:opacity-100 ring-1 ring-white/20'
                        }`}
                      >
                        <img
                          src={t.imageUrl}
                          alt={t.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover scale-[1.08]"
                        />
                      </div>
                      <span
                        className={`text-[10px] font-bold truncate max-w-full ${
                          isActive ? 'text-[#C8FF2E]' : 'text-slate-400 group-hover:text-white'
                        }`}
                      >
                        {firstName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C8FF2E]" aria-hidden="true" />
                  Razorpay Secured Checkout
                </span>
                <a
                  href="#trainers"
                  className="font-semibold text-slate-300 hover:text-[#C8FF2E] underline underline-offset-4"
                >
                  See all 6 mentors
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
