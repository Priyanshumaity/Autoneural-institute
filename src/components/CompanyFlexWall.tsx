import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { CollegeCrestSvg } from './CompanyLogoMark';
import { CrazySeatButton } from './CrazySeatButton';

interface CompanyFlexWallProps {
  offerPriceInr: number;
  onRegisterClick: (source: string) => void;
}

interface BigCompanyItem {
  id: string;
  name: string;
  trainerNote: string;
  accent: string;
  renderLogo: () => React.ReactNode;
}

const BIG_COMPANIES: BigCompanyItem[] = [
  {
    id: 'microsoft',
    name: 'Microsoft',
    trainerNote: 'Ex-Microsoft · Amit Kumar Das',
    accent: '#00A4EF',
    renderLogo: () => (
      <div className="flex items-center gap-3">
        <svg className="h-8 w-8 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="1" y="1" width="10" height="10" fill="#F25022" />
          <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
          <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
          <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
        </svg>
        <span className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#2F2F2F]">
          Microsoft
        </span>
      </div>
    ),
  },
  {
    id: 'mckinsey',
    name: 'McKinsey & Company',
    trainerNote: 'Ex-McKinsey · Subhasish Halder',
    accent: '#051C2C',
    renderLogo: () => (
      <div className="leading-[0.98] text-left">
        <span className="block font-serif text-2xl sm:text-[26px] font-bold tracking-tight text-[#051C2C]">
          McKinsey
        </span>
        <span className="block font-serif text-sm font-semibold text-[#2251FF] pl-4">
          &amp; Company
        </span>
      </div>
    ),
  },
  {
    id: 'jio',
    name: 'Jio / JioMart',
    trainerNote: 'Built JioMart OS · Amit Kumar Das',
    accent: '#0F3CC9',
    renderLogo: () => (
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0F3CC9] text-white font-display text-lg font-extrabold tracking-tight">
          Jio
        </span>
        <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F3CC9]">
          JioMart
        </span>
      </div>
    ),
  },
  {
    id: 'deloitte',
    name: 'Deloitte',
    trainerNote: 'Ex-Deloitte · Akash & Priyabrata',
    accent: '#86BC25',
    renderLogo: () => (
      <span className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#11131A]">
        Deloitte<span className="text-[#86BC25]">.</span>
      </span>
    ),
  },
  {
    id: 'accenture',
    name: 'Accenture',
    trainerNote: 'Ex-Accenture · Akash Gupta',
    accent: '#A100FF',
    renderLogo: () => (
      <div className="relative inline-flex flex-col items-start">
        <svg
          className="h-3.5 w-4 ml-[34px] -mb-1"
          viewBox="0 0 18 14"
          aria-hidden="true"
        >
          <path
            d="M2 2L14 7L2 12"
            fill="none"
            stroke="#A100FF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-display text-2xl sm:text-[27px] font-extrabold tracking-tight lowercase text-[#11131A]">
          accenture
        </span>
      </div>
    ),
  },
  {
    id: 'exl',
    name: 'EXL',
    trainerNote: 'Gen AI Leader · Subhasish Halder',
    accent: '#FB4E0B',
    renderLogo: () => (
      <span className="font-display text-3xl sm:text-[34px] font-black tracking-wider text-[#FB4E0B]">
        EXL
      </span>
    ),
  },
  {
    id: 'fynd',
    name: 'FYND',
    trainerNote: 'Engg. Manager · Amit Kumar Das',
    accent: '#0057FF',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0057FF] text-white font-display text-lg font-black">
          F
        </span>
        <span className="font-display text-2xl sm:text-[27px] font-black tracking-wide text-[#11131A]">
          FYND
        </span>
      </div>
    ),
  },
  {
    id: 'tcs',
    name: 'TCS',
    trainerNote: 'Ex-TCS · Akash & Priyabrata',
    accent: '#2B59C3',
    renderLogo: () => (
      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-3xl font-black tracking-tight bg-gradient-to-r from-[#E11D48] via-[#6D28D9] to-[#0057FF] bg-clip-text text-transparent">
          tcs
        </span>
        <span className="text-[11px] font-bold text-[#525666] leading-none">
          TATA
        </span>
      </div>
    ),
  },
  {
    id: 'infosys',
    name: 'Infosys',
    trainerNote: 'Ex-Infosys · Amit Kumar Das',
    accent: '#007CC3',
    renderLogo: () => (
      <span className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#007CC3]">
        Infosys
      </span>
    ),
  },
  {
    id: 'cnh',
    name: 'CNH',
    trainerNote: 'AI Engineer · Akash Gupta',
    accent: '#C8102E',
    renderLogo: () => (
      <span className="font-display text-3xl font-black tracking-wider text-[#C8102E]">
        CNH
      </span>
    ),
  },
  {
    id: 'yum',
    name: 'Yum! Brands',
    trainerNote: 'System Design · Priyabrata Saha',
    accent: '#E4002B',
    renderLogo: () => (
      <div className="flex items-baseline gap-1">
        <span className="font-display text-2xl sm:text-[28px] font-black italic tracking-tight text-[#E4002B]">
          Yum!
        </span>
        <span className="text-xs font-bold text-[#11131A]">Brands</span>
      </div>
    ),
  },
  {
    id: 'sas',
    name: 'SAS',
    trainerNote: 'Ex-SAS · Amit Kumar Das',
    accent: '#0076CE',
    renderLogo: () => (
      <div className="flex items-center gap-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0076CE] text-white font-display text-sm font-black">
          §
        </span>
        <span className="font-display text-2xl sm:text-[27px] font-black tracking-tight text-[#0076CE]">
          sas
        </span>
      </div>
    ),
  },
];

const PREMIER_COLLEGES = [
  {
    id: 'iit-kgp',
    name: 'IIT Kharagpur',
    shortTag: 'Institute of Eminence',
    trainers: 'Akash Gupta & Sayak Moulic',
    accentRing: 'hover:border-[#F5B800]',
  },
  {
    id: 'iiit-b',
    name: 'IIIT Bangalore',
    shortTag: 'Premier Tech Institute',
    trainers: 'Subhasish Halder',
    accentRing: 'hover:border-[#38BDF8]',
  },
  {
    id: 'vit-vellore',
    name: 'VIT Vellore',
    shortTag: 'Top Engineering Campus',
    trainers: 'Devrat Dubey',
    accentRing: 'hover:border-[#E11D48]',
  },
  {
    id: 'kiit',
    name: 'KIIT University',
    shortTag: 'B.Tech Alumni',
    trainers: 'Amit Kumar Das',
    accentRing: 'hover:border-[#22C55E]',
  },
  {
    id: 'imi-delhi',
    name: 'IMI New Delhi',
    shortTag: 'PGDM Management',
    trainers: 'Priyabrata Saha',
    accentRing: 'hover:border-[#F59E0B]',
  },
  {
    id: 'wbut-kolkata',
    name: 'WBUT Kolkata',
    shortTag: 'B.Tech Engineering',
    trainers: 'Priyabrata Saha',
    accentRing: 'hover:border-[#A78BFA]',
  },
];

export function CompanyFlexWall({ offerPriceInr, onRegisterClick }: CompanyFlexWallProps) {
  return (
    <section
      id="companies"
      className="py-16 sm:py-20 bg-[#F3EFE6] border-y border-[#E5DEC9] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Punchy High-Contrast Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-[#FF4D2A] tracking-wide">
              Real Industry Pedigree — Zero Theory Gurus
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
              Our Trainers Have Built Systems at{' '}
              <span className="inline-block bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 rounded-lg">
                World-Class Companies
              </span>{' '}
              &amp; <span className="text-[#0057FF]">Top Colleges.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#525666]">
              Direct experience across Fortune 500 leaders, global consultancies, and India&apos;s premier engineering &amp; management institutes.
            </p>
          </div>

          <CrazySeatButton
            label={`Learn From Them for ₹${offerPriceInr}`}
            offerPriceInr={offerPriceInr}
            onClick={() => onRegisterClick('company_flex_wall_cta')}
            variant="electric"
            size="md"
          />
        </motion.div>

        {/* Smooth Continuous Big Brand Ticker Strip */}
        <div
          aria-hidden="true"
          className="mt-8 relative overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white py-4"
        >
          <div className="flex w-max items-center gap-12 animate-marquee-left px-6">
            {[...BIG_COMPANIES, ...BIG_COMPANIES].map((co, i) => (
              <div
                key={`${co.id}-marquee-${i}`}
                className="flex items-center shrink-0 opacity-90 hover:opacity-100 transition-opacity"
              >
                {co.renderLogo()}
              </div>
            ))}
          </div>
        </div>

        {/* BIG Interactive Company Logo Grid (12 Top Companies) */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {BIG_COMPANIES.map((company, idx) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl bg-white border border-[#E5DEC9] hover:border-[#11131A] p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-3 transition-colors"
            >
              <div className="h-11 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                {company.renderLogo()}
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-[#525666] leading-tight">
                {company.trainerNote}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ALL 6 PREMIER COLLEGES LOGO WALL */}
        <div
          id="colleges"
          data-testid="colleges-logo-wall"
          className="mt-8 rounded-3xl bg-[#11131A] text-white border-2 border-[#11131A] shadow-[6px_6px_0px_#C8FF2E] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C8FF2E] tracking-wide">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Premier College &amp; University Alumni</span>
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Trained &amp; Graduated From{' '}
                <span className="text-[#C8FF2E]">India&apos;s Top 6 Campuses.</span>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm">
              Every mentor brings strong academic foundations combined with real production engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PREMIER_COLLEGES.map((college, idx) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className={`rounded-2xl bg-white/[0.06] border border-white/15 ${college.accentRing} p-4 sm:p-5 flex items-center gap-4 transition-colors`}
              >
                <div className="h-14 w-14 rounded-2xl bg-white/[0.08] border border-white/12 flex items-center justify-center shrink-0">
                  <CollegeCrestSvg name={college.name} className="h-11 w-11" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] font-bold text-[#C8FF2E]">{college.shortTag}</p>
                  <p className="text-base sm:text-lg font-extrabold text-white tracking-tight leading-snug">
                    {college.name}
                  </p>
                  <p className="text-xs text-slate-300 truncate">{college.trainers}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Concise Honest Compliance Footnote */}
        <p className="mt-4 text-[11px] text-[#525666] leading-relaxed">
          Note: Company and college crests represent the verified current, past, or alumni backgrounds of our individual trainers and do not imply official corporate or institutional sponsorship with AutoNeural Institute of Technology.
        </p>
      </div>
    </section>
  );
}
