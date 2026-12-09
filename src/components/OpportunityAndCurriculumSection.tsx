import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { LEARNING_MODULES } from '../data/webinarData';
import { CrazySeatButton } from './CrazySeatButton';

interface OpportunityAndCurriculumSectionProps {
  offerPriceInr: number;
  onRegisterClick: (source: string) => void;
}

const WHO_IS_THIS_FOR = [
  {
    label: 'Students',
    line: 'Build real AI projects before campus placements.',
    accent: 'bg-[#0057FF] text-white',
  },
  {
    label: 'Working Pros',
    line: 'Automate repetitive tasks & save hours every week.',
    accent: 'bg-[#C8FF2E] text-[#11131A]',
  },
  {
    label: 'Freelancers',
    line: 'Offer AI Agent & workflow automation services.',
    accent: 'bg-[#FF4D2A] text-white',
  },
  {
    label: 'Founders',
    line: 'Put lead capture, follow-ups & ops on autopilot.',
    accent: 'bg-[#6D28D9] text-white',
  },
];

const MODULE_ACCENTS = [
  'bg-[#0057FF] text-white',
  'bg-[#FF4D2A] text-white',
  'bg-[#059669] text-white',
  'bg-[#C8FF2E] text-[#11131A]',
  'bg-[#6D28D9] text-white',
  'bg-[#11131A] text-[#C8FF2E]',
  'bg-[#0057FF] text-white',
];

export function OpportunityAndCurriculumSection({
  offerPriceInr,
  onRegisterClick,
}: OpportunityAndCurriculumSectionProps) {
  return (
    <>
      {/* Who It's For — Crisp 4-Card Strip (Zero Walls of Text) */}
      <section id="about" className="py-14 sm:py-16 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs sm:text-sm font-bold text-[#059669] tracking-wide">
                Made Easy For Everyone
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
                Built for Anyone Ready to{' '}
                <span className="text-[#0057FF]">Actually Use AI</span> — Not Just Talk About It.
              </h2>
            </div>
            <CrazySeatButton
              label={`Grab My ₹${offerPriceInr} Seat`}
              offerPriceInr={offerPriceInr}
              onClick={() => onRegisterClick('opportunity_section_cta')}
              variant="volt"
              size="md"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHO_IS_THIS_FOR.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="rounded-2xl bg-white border border-[#E5DEC9] p-5 space-y-3"
              >
                <span
                  className={`inline-block rounded-lg px-2.5 py-1 text-xs font-extrabold ${item.accent}`}
                >
                  {item.label}
                </span>
                <p className="text-base font-bold text-[#11131A] leading-snug">{item.line}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Practical Modules — Clean, Colorful, Ultra-Easy to Scan */}
      <section
        id="curriculum"
        className="py-16 sm:py-20 lg:py-24 bg-[#F3EFE6] border-y border-[#E5DEC9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-[#0057FF] tracking-wide">
                7 Step-by-Step Modules
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
                What You Will Learn —{' '}
                <span className="inline-block bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 rounded-lg">
                  Simple &amp; Hands-On.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#525666]">
                Every module focuses on real tools and clear workflows. Zero boring theory slides.
              </p>
            </div>
            <CrazySeatButton
              label={`Unlock All 7 Modules — ₹${offerPriceInr}`}
              offerPriceInr={offerPriceInr}
              onClick={() => onRegisterClick('curriculum_top_cta')}
              variant="electric"
              size="md"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LEARNING_MODULES.map((mod, idx) => {
              const badgeColor = MODULE_ACCENTS[idx % MODULE_ACCENTS.length];
              return (
                <motion.article
                  key={mod.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl border border-[#E5DEC9] bg-white p-6 flex flex-col justify-between gap-4 ${
                    idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div
                    className={
                      idx === 6
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center'
                        : 'space-y-3.5'
                    }
                  >
                    <div className={idx === 6 ? 'lg:col-span-5 space-y-2' : 'space-y-2'}>
                      <span
                        className={`inline-block rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold tabular-nums ${badgeColor}`}
                      >
                        Module {mod.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#11131A] tracking-tight">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-[#525666] leading-snug">{mod.summary}</p>
                    </div>

                    <ul
                      className={
                        idx === 6
                          ? 'lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3'
                          : 'space-y-2 pt-1'
                      }
                    >
                      {mod.outcomes.slice(0, idx === 6 ? 3 : 2).map((outcome) => (
                        <li
                          key={outcome}
                          className={`flex items-start gap-2 text-sm text-[#11131A] font-medium leading-snug ${
                            idx === 6
                              ? 'rounded-xl bg-[#FAF8F3] border border-[#E5DEC9] p-3'
                              : ''
                          }`}
                        >
                          <Check
                            className="h-4 w-4 text-[#0057FF] shrink-0 mt-0.5 stroke-[2.6]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#F3EFE6] text-xs font-semibold text-[#525666]">
                    Tools: <span className="text-[#11131A]">{mod.toolsCovered.join(' · ')}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
