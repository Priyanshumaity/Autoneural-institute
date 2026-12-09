import { Check, Compass, FileSpreadsheet, FolderKanban, MessageSquareText } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_LOGO_URL } from '../data/webinarData';
import { CrazySeatButton } from './CrazySeatButton';
import type { BonusResource } from '../types/webinar';

interface BonusesSectionProps {
  bonuses: BonusResource[];
  offerPriceInr: number;
  onRegisterClick: (source: string) => void;
}

function CertificateMockup() {
  return (
    <div className="rounded-2xl border-2 border-[#11131A] bg-white p-5 sm:p-6 shadow-[6px_6px_0px_#C8FF2E]">
      <div className="rounded-xl border-2 border-[#11131A] p-4 sm:p-5 bg-[#FAF8F3]">
        <div className="flex items-center justify-between gap-3 border-b border-[#E5DEC9] pb-3">
          <img
            src={BRAND_LOGO_URL}
            alt="AutoNeural Institute of Technology Official Mark"
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain"
          />
          <span className="font-mono text-[10px] font-bold text-[#0057FF] tabular-nums">
            ID: AN-CERT-2026
          </span>
        </div>
        <div className="py-4 text-center space-y-1.5">
          <p className="text-[11px] font-bold tracking-widest text-[#FF4D2A]">
            CERTIFICATE OF COMPLETION
          </p>
          <p className="text-xl font-extrabold text-[#11131A]">Participant Name</p>
          <p className="text-xs text-[#525666] max-w-xs mx-auto leading-relaxed">
            Awarded for completing the live Practical AI, AI Agents &amp; Automation Masterclass at
            AutoNeural Institute of Technology.
          </p>
        </div>
        <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-[10px] text-[#525666]">
          <span>AutoNeural Institute of Technology</span>
          <span className="font-bold text-[#11131A]">Verified Attendance</span>
        </div>
      </div>
    </div>
  );
}

function PerkMockupVisual({ bonusId }: { bonusId: string }) {
  if (bonusId === 'bonus-automation-ideas') {
    return (
      <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#11131A]">
          <span className="inline-flex items-center gap-1.5">
            <FileSpreadsheet className="h-4 w-4 text-[#0057FF]" aria-hidden="true" />
            25_AI_Automation_Playbook.xlsx
          </span>
          <span className="font-mono text-[11px] text-[#059669]">7 Categories</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold text-[#11131A]">
          {['Lead Capture', 'Sales Follow-Up', 'Ops Routing', 'Support Triage', 'Marketing', 'Productivity'].map((cat) => (
            <div key={cat} className="rounded-lg bg-white border border-[#E5DEC9] px-2 py-1 truncate">
              {cat}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (bonusId === 'bonus-toolkit-roadmap') {
    return (
      <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#11131A]">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
            AI_Toolkit_And_Roadmap.pdf
          </span>
          <span className="font-mono text-[11px] text-[#6D28D9]">Zero → Applied</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-bold">
          <div className="flex-1 rounded-lg bg-white border border-[#E5DEC9] p-2 text-center text-[#11131A]">
            01. Basics
          </div>
          <div className="flex-1 rounded-lg bg-[#0057FF] p-2 text-center text-white">
            02. Agents
          </div>
          <div className="flex-1 rounded-lg bg-[#C8FF2E] p-2 text-center text-[#11131A]">
            03. Portfolio
          </div>
        </div>
      </div>
    );
  }

  if (bonusId === 'bonus-project-templates') {
    return (
      <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#11131A]">
          <span className="inline-flex items-center gap-1.5">
            <FolderKanban className="h-4 w-4 text-[#FF4D2A]" aria-hidden="true" />
            Practical_Project_Templates.zip
          </span>
          <span className="font-mono text-[11px] text-[#FF4D2A]">Editable</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold text-[#11131A]">
          <div className="rounded-lg bg-white border border-[#E5DEC9] px-2.5 py-1.5">
            Agent Blueprint
          </div>
          <div className="rounded-lg bg-white border border-[#E5DEC9] px-2.5 py-1.5">
            Automation Sheet
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] p-3.5 space-y-2">
      <div className="flex items-center justify-between text-xs font-bold text-[#11131A]">
        <span className="inline-flex items-center gap-1.5">
          <MessageSquareText className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          Cohort Practice Feedback Rubric
        </span>
        <span className="font-mono text-[11px] text-[#059669]">Written Review</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold text-[#11131A]">
        <div className="rounded-lg bg-white border border-[#E5DEC9] px-2.5 py-1.5">
          Prompt &amp; Logic Check
        </div>
        <div className="rounded-lg bg-white border border-[#E5DEC9] px-2.5 py-1.5">
          Reliability Notes
        </div>
      </div>
    </div>
  );
}

const PERK_COLORS = [
  'bg-[#0057FF] text-white',
  'bg-[#6D28D9] text-white',
  'bg-[#FF4D2A] text-white',
  'bg-[#059669] text-white',
];

export function BonusesSection({
  bonuses,
  offerPriceInr,
  onRegisterClick,
}: BonusesSectionProps) {
  const certificateBonus = bonuses.find((b) => b.id === 'bonus-certificate') ?? bonuses[0];
  const resourceBonuses = bonuses.filter((b) => b.id !== certificateBonus?.id);

  return (
    <section id="bonuses" className="py-16 sm:py-20 lg:py-24 bg-[#F3EFE6] border-b border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Crisp Header + Prominent ₹10,000 FREE Perks Value Highlight */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-[#FF4D2A] tracking-wide">
              Free Perks Worth ₹10,000 — Included With Your ₹{offerPriceInr} Seat
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
              5 Practical Perks Worth{' '}
              <span className="inline-block bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 rounded-lg border-2 border-[#11131A] shadow-[3px_3px_0px_#11131A]">
                ₹10,000 — FREE!
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#525666]">
              Zero hidden add-ons. Every verified ₹{offerPriceInr} participant unlocks all 5 practical resources worth ₹10,000 at ₹0 extra.
            </p>
          </div>

          {/* High-Contrast ₹10,000 -> FREE Value Anchor Card */}
          <div
            data-testid="perks-value-highlight"
            className="rounded-2xl bg-[#11131A] text-white border-2 border-[#11131A] shadow-[5px_5px_0px_#C8FF2E] px-5 py-4 shrink-0"
          >
            <p className="text-[11px] font-bold text-slate-300 tracking-wide">
              Total Included Perks Value
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-400 line-through decoration-[#FF4D2A] decoration-[3px] tabular-nums">
                ₹10,000
              </span>
              <span className="rounded-lg bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 font-mono text-base sm:text-lg font-black">
                ₹0 FREE
              </span>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-[#C8FF2E]">
              Included free with your ₹{offerPriceInr} booking
            </p>
          </div>
        </div>

        {/* Perk 01 — Certificate Showcase */}
        {certificateBonus && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 rounded-3xl border border-[#E5DEC9] bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span className="rounded-lg bg-[#11131A] text-[#C8FF2E] px-2.5 py-1 font-mono">
                  {certificateBonus.code}
                </span>
                <span className="text-[#059669]">{certificateBonus.includedLabel}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#11131A] tracking-tight">
                {certificateBonus.subtitle}
              </h3>
              <p className="text-sm sm:text-base text-[#525666] leading-snug">
                {certificateBonus.description}
              </p>
              <ul className="space-y-2">
                {certificateBonus.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#11131A]">
                    <Check className="h-4 w-4 text-[#0057FF] shrink-0 mt-0.5 stroke-[2.8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {certificateBonus.footnote && (
                <p className="text-xs text-[#525666]">{certificateBonus.footnote}</p>
              )}
            </div>
            <div className="lg:col-span-6">
              <CertificateMockup />
            </div>
          </motion.div>
        )}

        {/* Perks 02–05 Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {resourceBonuses.map((bonus, idx) => (
            <motion.article
              key={bonus.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-[#E5DEC9] bg-white p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span
                    className={`rounded-lg px-2.5 py-1 font-mono ${
                      PERK_COLORS[idx % PERK_COLORS.length]
                    }`}
                  >
                    {bonus.code}
                  </span>
                  <span className="text-[#059669]">Included Free</span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-[#11131A] tracking-tight">
                    {bonus.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#525666] leading-snug">{bonus.description}</p>
                </div>

                <PerkMockupVisual bonusId={bonus.id} />

                {bonus.footnote && (
                  <p className="text-[11px] text-[#525666] leading-snug">{bonus.footnote}</p>
                )}
              </div>

              <div className="pt-3 border-t border-[#F3EFE6] flex items-center justify-between text-xs font-semibold text-[#525666]">
                <span>{bonus.formatLabel}</span>
                <span className="font-extrabold text-[#0057FF]">₹0 Extra</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* High-Energy Gen-Z Conversion Banner */}
        <div className="mt-10 rounded-3xl bg-[#11131A] text-white border-2 border-[#11131A] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[6px_6px_0px_#0057FF]">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#C8FF2E]">
              Live 1-Day Training + ₹10,000 Worth of Free Perks
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Unlock Live Class + ₹10,000 Free Perks for Just ₹{offerPriceInr}.
            </h3>
          </div>
          <CrazySeatButton
            label={`Claim My ₹${offerPriceInr} Seat & ₹10,000 Perks`}
            offerPriceInr={offerPriceInr}
            onClick={() => onRegisterClick('bonuses_section_cta')}
            variant="dark-volt"
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}
