import { ArrowRight, Check, X as XIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { CrazySeatButton } from './CrazySeatButton';

interface WeekendTransformationSectionProps {
  offerPriceInr: number;
  originalPriceInr: number;
  onRegisterClick: (source: string) => void;
}

const BEFORE_AFTER_ROWS = [
  {
    before: 'Typing random prompts & getting generic replies',
    after: 'Using structured prompt frameworks that deliver work-ready output',
  },
  {
    before: 'Doing repetitive emails, sheets & follow-ups manually',
    after: 'Running your own practical AI Agent on autopilot',
  },
  {
    before: 'Confused by 100+ new AI tools launching every week',
    after: 'Following one clean, industry-tested AI toolkit & roadmap',
  },
  {
    before: 'Watching short reels with zero real projects to show',
    after: 'Walking away with templates, workflows & an AutoNeural Certificate',
  },
];

const FOUR_OUTCOMES = [
  {
    step: '01',
    title: 'Your First Working AI Agent',
    line: 'Build a real multi-step agent from scratch — zero coding needed.',
    accentBg: 'bg-[#0057FF]',
    accentText: 'text-white',
    border: 'border-[#0057FF]/25',
  },
  {
    step: '02',
    title: 'Pro Prompting Playbook',
    line: 'Master ChatGPT & Gemini for research, docs, code, and analysis.',
    accentBg: 'bg-[#C8FF2E]',
    accentText: 'text-[#11131A]',
    border: 'border-[#11131A]/20',
  },
  {
    step: '03',
    title: 'AI Business Workflows',
    line: 'Automate emails, lead follow-ups, sheets & daily ops with AI.',
    accentBg: 'bg-[#FF4D2A]',
    accentText: 'text-white',
    border: 'border-[#FF4D2A]/25',
  },
  {
    step: '04',
    title: 'Career-Ready Proof',
    line: 'Templates, 25 automation ideas & AutoNeural Completion Certificate.',
    accentBg: 'bg-[#6D28D9]',
    accentText: 'text-white',
    border: 'border-[#6D28D9]/25',
  },
];

export function WeekendTransformationSection({
  offerPriceInr,
  originalPriceInr,
  onRegisterClick,
}: WeekendTransformationSectionProps) {
  return (
    <section
      id="transformation"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F3] border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Super Clear, Punchy Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-3"
        >
          <p className="text-xs sm:text-sm font-bold text-[#6D28D9] tracking-wide">
            Simple. Practical. Zero Fluff.
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
            One Weekend That Turns{' '}
            <span className="inline-block bg-[#FF4D2A] text-white px-2.5 py-0.5 rounded-lg">
              AI Curiosity
            </span>{' '}
            Into{' '}
            <span className="inline-block bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 rounded-lg">
              Real-World Skill.
            </span>
          </h2>
          <p className="text-base text-[#525666]">
            No heavy jargon. Here is exactly what changes for you in just one live weekend session.
          </p>
        </motion.div>

        {/* Crisp Side-by-Side Before vs After Visual */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#F3EFE6] border border-[#E5DEC9] p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E5DEC9]">
              <h3 className="text-lg font-extrabold text-[#525666]">Where Most People Stay Stuck</h3>
              <span className="font-mono text-xs font-bold text-[#FF4D2A]">BEFORE</span>
            </div>
            <ul className="space-y-3.5">
              {BEFORE_AFTER_ROWS.map((row) => (
                <li key={row.before} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#525666]">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#FF4D2A]/12 text-[#FF4D2A] shrink-0">
                    <XIcon className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{row.before}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#11131A] text-white border-2 border-[#11131A] p-6 sm:p-7 space-y-4 shadow-[6px_6px_0px_#C8FF2E]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <h3 className="text-lg font-extrabold text-white">After Your AutoNeural Weekend</h3>
              <span className="font-mono text-xs font-bold text-[#C8FF2E]">AFTER</span>
            </div>
            <ul className="space-y-3.5">
              {BEFORE_AFTER_ROWS.map((row) => (
                <li key={row.after} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-100 font-medium">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#C8FF2E] text-[#11131A] shrink-0">
                    <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{row.after}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* 4 Bite-Sized Colorful Outcome Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FOUR_OUTCOMES.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl bg-white border ${item.border} p-5 flex flex-col justify-between gap-4`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${item.accentBg} ${item.accentText}`}
                >
                  {item.step}
                </span>
                <ArrowRight className="h-4 w-4 text-[#525666]/40" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold text-[#11131A] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#525666] leading-snug">{item.line}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* High-Energy Conversion Strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 rounded-2xl bg-white border-2 border-[#11131A] p-6 sm:p-7">
          <div>
            <p className="text-xs font-bold text-[#0057FF]">
              Choose Saturday OR Sunday · 3:00 PM IST (1-Day Pass)
            </p>
            <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#11131A]">
              Ready to Build Your First AI Agent This Weekend?
            </h3>
          </div>
          <CrazySeatButton
            label={`Secure My Seat for ₹${offerPriceInr}`}
            offerPriceInr={offerPriceInr}
            originalPriceInr={originalPriceInr}
            showPriceStrike
            onClick={() => onRegisterClick('transformation_section_cta')}
            variant="volt"
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}
