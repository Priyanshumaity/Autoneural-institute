import { useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';
import { motion } from 'motion/react';
import { CompanyLogoMark } from './CompanyLogoMark';
import { CrazySeatButton } from './CrazySeatButton';
import type { TrainerProfile } from '../types/webinar';

interface TrainersSectionProps {
  trainers: TrainerProfile[];
  offerPriceInr: number;
  onRegisterClick: (source: string) => void;
}

export function TrainersSection({
  trainers,
  offerPriceInr,
  onRegisterClick,
}: TrainersSectionProps) {
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerProfile | null>(null);

  const featuredTrainers = trainers.filter((t) => t.featured);
  const panelTrainers = trainers.filter((t) => !t.featured);

  return (
    <section
      id="trainers"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F3] border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Crisp Header with Multi-Color Highlight */}
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs sm:text-sm font-bold text-[#0057FF] tracking-wide">
            Meet All 6 Industry Experts
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
            Real Engineers &amp; AI Leaders From{' '}
            <span className="text-[#FF4D2A]">Top Global Companies.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#525666]">
            Every trainer brings hands-on production experience — verify every profile on LinkedIn.
          </p>
        </div>

        {/* Featured Leaders — High-Contrast Obsidian Cards with Acid Volt Accent */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredTrainers.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-[#11131A] text-white border-2 border-[#11131A] shadow-[6px_6px_0px_#C8FF2E] p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="h-24 w-24 rounded-2xl overflow-hidden ring-2 ring-[#C8FF2E] bg-[#1C2133] shrink-0">
                    <img
                      src={trainer.imageUrl}
                      alt={`${trainer.name} — ${trainer.featuredLabel}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover scale-[1.08]"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs font-extrabold text-[#C8FF2E]">
                      {trainer.featuredLabel} · {trainer.yearsExperience}
                    </p>
                    <h3 className="text-2xl font-extrabold text-white tracking-tight">
                      {trainer.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-snug">
                      {trainer.headline}
                    </p>
                  </div>
                </div>

                {/* Key Achievement Flex Box */}
                <div className="rounded-2xl border border-[#C8FF2E]/30 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#C8FF2E]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Key Professional Achievement</span>
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base font-bold text-white leading-snug">
                    {trainer.keyAchievement}
                  </p>
                </div>

                {/* Full-Color Company Logos Worked At */}
                <div>
                  <p className="text-[11px] font-bold text-slate-400 mb-2">
                    Companies &amp; Institutions
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {trainer.affiliations.map((aff) => (
                      <CompanyLogoMark
                        key={`${trainer.id}-${aff.name}`}
                        affiliation={aff}
                        dark
                        highlightCollege
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={trainer.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white text-[#11131A] hover:bg-[#C8FF2E] text-xs font-extrabold px-4 py-2.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedTrainer(trainer)}
                  className="text-xs font-bold text-slate-300 hover:text-[#C8FF2E] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Read Full Career Bio
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Panel Trainers — Crisp Warm White Cards with Bold Company Logos */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          {panelTrainers.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-white border border-[#E5DEC9] hover:border-[#11131A] p-6 flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 rounded-2xl overflow-hidden ring-2 ring-[#E5DEC9] bg-[#11131A] shrink-0">
                    <img
                      src={trainer.imageUrl}
                      alt={trainer.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover scale-[1.08]"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs font-extrabold text-[#0057FF]">
                      {trainer.featuredLabel} · {trainer.yearsExperience}
                    </p>
                    <h3 className="text-xl font-extrabold text-[#11131A] tracking-tight">
                      {trainer.name}
                    </h3>
                    <p className="text-xs text-[#525666] leading-snug">{trainer.headline}</p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#11131A] leading-snug">
                  {trainer.keyAchievement}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {trainer.affiliations.map((aff) => (
                    <CompanyLogoMark
                      key={`${trainer.id}-${aff.name}`}
                      affiliation={aff}
                      highlightCollege
                    />
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#F3EFE6] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={trainer.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DEC9] hover:border-[#11131A] text-[#11131A] text-xs font-bold px-3.5 py-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedTrainer(trainer)}
                  className="text-xs font-bold text-[#0057FF] hover:text-[#FF4D2A] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Full Career Details
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA & Disclaimer */}
        <div className="mt-10 pt-7 border-t border-[#E5DEC9] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <p className="text-xs text-[#525666] max-w-2xl leading-relaxed">
            Disclaimer: Company and institution names represent each trainer&apos;s individual current, past, or alumni background and do not imply corporate sponsorship or partnership with AutoNeural Institute of Technology.
          </p>
          <CrazySeatButton
            label={`Learn Live From Them — ₹${offerPriceInr}`}
            offerPriceInr={offerPriceInr}
            onClick={() => onRegisterClick('trainers_section_cta')}
            variant="volt"
            size="lg"
          />
        </div>
      </div>

      {/* Accessible Trainer Detail Modal */}
      {selectedTrainer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trainer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11131A]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedTrainer(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#FAF8F3] border-2 border-[#11131A] p-6 sm:p-7 max-h-[90vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl overflow-hidden ring-2 ring-[#11131A] bg-[#11131A] shrink-0">
                  <img
                    src={selectedTrainer.imageUrl}
                    alt={selectedTrainer.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover scale-[1.08]"
                  />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0057FF]">
                    {selectedTrainer.featuredLabel} · {selectedTrainer.yearsExperience}
                  </p>
                  <h3 id="trainer-modal-title" className="text-xl font-extrabold text-[#11131A]">
                    {selectedTrainer.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close trainer profile"
                onClick={() => setSelectedTrainer(null)}
                className="h-9 w-9 rounded-xl border border-[#E5DEC9] bg-white inline-flex items-center justify-center text-[#11131A] hover:bg-[#F3EFE6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm font-semibold text-[#11131A]">{selectedTrainer.headline}</p>

            <div className="rounded-xl bg-white border border-[#E5DEC9] p-4">
              <p className="text-xs font-bold text-[#FF4D2A]">Key Highlight</p>
              <p className="mt-1 text-sm font-bold text-[#11131A]">
                {selectedTrainer.keyAchievement}
              </p>
            </div>

            <p className="text-sm text-[#525666] leading-relaxed">{selectedTrainer.bioSummary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedTrainer.affiliations.map((aff) => (
                <CompanyLogoMark key={aff.name} affiliation={aff} />
              ))}
            </div>

            <div className="pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedTrainer.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5DEC9] bg-white px-4 py-2.5 text-xs font-bold text-[#11131A] hover:border-[#11131A]"
              >
                <span>Open LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <CrazySeatButton
                label={`Secure Seat for ₹${offerPriceInr}`}
                offerPriceInr={offerPriceInr}
                onClick={() => {
                  setSelectedTrainer(null);
                  onRegisterClick('trainer_modal_cta');
                }}
                variant="volt"
                size="md"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
