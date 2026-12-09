import type { OrganizationAffiliation } from '../types/webinar';

interface CompanyLogoMarkProps {
  affiliation: OrganizationAffiliation;
  dark?: boolean;
  highlightCollege?: boolean;
}

export function isCollegeAffiliation(affiliation: OrganizationAffiliation): boolean {
  const rel = affiliation.relationship.toLowerCase();
  const name = affiliation.name.toLowerCase();
  return (
    rel === 'alumnus' ||
    rel === 'student' ||
    name.includes('iit') ||
    name.includes('iiit') ||
    name.includes('kiit') ||
    name.includes('vit') ||
    name.includes('imi') ||
    name.includes('wbut')
  );
}

/**
 * Distinct colorful academic crest SVGs for all 6 colleges/universities
 * represented by our trainers (IIT Kharagpur, IIIT Bangalore, VIT Vellore,
 * KIIT, IMI New Delhi, WBUT Kolkata).
 */
export function CollegeCrestSvg({
  name,
  className = 'h-6 w-6 shrink-0',
}: {
  name: string;
  className?: string;
}) {
  const lower = name.toLowerCase();

  // 1. IIT Kharagpur — Royal Navy + Gold Gear Shield Crest ("KGP")
  if (lower.includes('kharagpur') || (lower.includes('iit') && !lower.includes('iiit') && !lower.includes('kiit'))) {
    return (
      <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="kgpGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B2D71" />
            <stop offset="100%" stopColor="#0057FF" />
          </linearGradient>
        </defs>
        <path
          d="M20 2.5L35 8.5V19.5C35 28.5 28.4 34.8 20 37.5C11.6 34.8 5 28.5 5 19.5V8.5L20 2.5Z"
          fill="url(#kgpGrad)"
          stroke="#F5B800"
          strokeWidth="2.2"
        />
        <circle cx="20" cy="14" r="4.8" fill="none" stroke="#F5B800" strokeWidth="1.8" strokeDasharray="2.5 1.5" />
        <circle cx="20" cy="14" r="1.8" fill="#F5B800" />
        <text
          x="20"
          y="28.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.8"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.4"
        >
          KGP
        </text>
      </svg>
    );
  }

  // 2. IIIT Bangalore — Deep Cobalt + Cyan Diamond Emblem ("IIITB")
  if (lower.includes('iiit') || lower.includes('bangalore')) {
    return (
      <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
        <rect x="3" y="3" width="34" height="34" rx="9" fill="#0B3D91" stroke="#38BDF8" strokeWidth="2" />
        <polygon points="20,6.5 31,15.5 20,24.5 9,15.5" fill="#00A8E8" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.6" />
        <polygon points="20,10.5 26,15.5 20,20.5 14,15.5" fill="#38BDF8" />
        <text
          x="20"
          y="33"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7.4"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.5"
        >
          IIITB
        </text>
      </svg>
    );
  }

  // 3. VIT Vellore — Royal Navy + Crimson Banner Shield ("VIT")
  if (lower.includes('vit') || lower.includes('vellore')) {
    return (
      <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M20 3L34.5 8V20.5C34.5 29 28 34.5 20 37C12 34.5 5.5 29 5.5 20.5V8L20 3Z"
          fill="#162A63"
          stroke="#E11D48"
          strokeWidth="2.2"
        />
        <path d="M8 14.5H32V24.5H8Z" fill="#E11D48" />
        <polygon points="20,7 22.5,12 17.5,12" fill="#FACC15" />
        <text
          x="20"
          y="22.3"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.8"
        >
          VIT
        </text>
        <circle cx="20" cy="30.5" r="2.2" fill="#FACC15" />
      </svg>
    );
  }

  // 4. KIIT University — Vibrant Emerald Green + Gold Sunburst Seal ("KIIT")
  if (lower.includes('kiit')) {
    return (
      <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="17.5" fill="#0F8A3E" stroke="#F59E0B" strokeWidth="2.2" />
        <circle cx="20" cy="20" r="13.5" fill="none" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.45" />
        <path d="M12 13L20 9L28 13" fill="none" stroke="#C8FF2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text
          x="20"
          y="25"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.5"
        >
          KIIT
        </text>
      </svg>
    );
  }

  // 5. IMI New Delhi — Burgundy + Gold Academic Torch Emblem ("IMI")
  if (lower.includes('imi')) {
    return (
      <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
        <rect x="3" y="3" width="34" height="34" rx="8" fill="#7F1D1D" stroke="#F59E0B" strokeWidth="2.2" />
        <path d="M20 7.5C22.4 10.5 22.4 13.5 20 15.5C17.6 13.5 17.6 10.5 20 7.5Z" fill="#FBBF24" />
        <line x1="12" y1="18.5" x2="28" y2="18.5" stroke="#FBBF24" strokeWidth="1.6" />
        <text
          x="20"
          y="30.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.2"
          fontWeight="900"
          fontFamily="ui-serif, Georgia, serif"
          letterSpacing="1"
        >
          IMI
        </text>
      </svg>
    );
  }

  // 6. WBUT Kolkata — Indigo + Amber Engineering Crest ("WBUT")
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 3L35 11.5V28.5L20 37L5 28.5V11.5L20 3Z"
        fill="#312E81"
        stroke="#F59E0B"
        strokeWidth="2.2"
      />
      <path d="M13 15L20 11L27 15" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <text
        x="20"
        y="25.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.8"
        fontWeight="900"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        letterSpacing="0.4"
      >
        WBUT
      </text>
    </svg>
  );
}

function BrandGlyph({ name, dark }: { name: string; dark?: boolean }) {
  const lower = name.toLowerCase();

  if (lower.includes('microsoft')) {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="1" y="1" width="6.3" height="6.3" fill="#F25022" />
        <rect x="8.7" y="1" width="6.3" height="6.3" fill="#7FBA00" />
        <rect x="1" y="8.7" width="6.3" height="6.3" fill="#00A4EF" />
        <rect x="8.7" y="8.7" width="6.3" height="6.3" fill="#FFB900" />
      </svg>
    );
  }

  if (lower.includes('accenture')) {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M4 3L12.5 8L4 13"
          fill="none"
          stroke="#A100FF"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (lower.includes('jio')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0F3CC9] text-[8px] font-black text-white shrink-0">
        Jio
      </span>
    );
  }

  if (lower.includes('deloitte')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#11131A] text-[9px] font-black text-[#86BC25] ring-1 ring-[#86BC25]/50 shrink-0">
        D.
      </span>
    );
  }

  if (lower.includes('exl')) {
    return (
      <span className="inline-flex h-5 px-1 items-center justify-center rounded bg-[#FB4E0B] text-[8px] font-black text-white shrink-0">
        EXL
      </span>
    );
  }

  if (lower.includes('mckinsey')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#051C2C] border border-white/20 font-serif text-[10px] font-bold text-white shrink-0">
        M
      </span>
    );
  }

  if (lower.includes('fynd')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0057FF] text-[10px] font-black text-white shrink-0">
        F
      </span>
    );
  }

  if (lower.includes('tcs')) {
    return (
      <span className="inline-flex h-5 px-1 items-center justify-center rounded bg-[#6D28D9] text-[8px] font-black text-white shrink-0">
        tcs
      </span>
    );
  }

  if (lower.includes('infosys')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#007CC3] text-[10px] font-black text-white shrink-0">
        In
      </span>
    );
  }

  if (lower.includes('cnh')) {
    return (
      <span className="inline-flex h-5 px-1 items-center justify-center rounded bg-[#C8102E] text-[8px] font-black text-white shrink-0">
        CNH
      </span>
    );
  }

  if (lower.includes('yum')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#E4002B] text-[10px] font-black italic text-white shrink-0">
        Y!
      </span>
    );
  }

  if (lower.includes('sas')) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0076CE] text-[10px] font-black text-white shrink-0">
        §
      </span>
    );
  }

  if (
    lower.includes('iit') ||
    lower.includes('iiit') ||
    lower.includes('kiit') ||
    lower.includes('vit') ||
    lower.includes('imi') ||
    lower.includes('wbut')
  ) {
    return <CollegeCrestSvg name={name} className="h-6 w-6 shrink-0" />;
  }

  return (
    <span
      className={`inline-flex h-5 w-5 items-center justify-center rounded text-[9px] font-black shrink-0 ${
        dark ? 'bg-white/15 text-white' : 'bg-[#11131A] text-white'
      }`}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

export function CompanyLogoMark({
  affiliation,
  dark = false,
  highlightCollege = false,
}: CompanyLogoMarkProps) {
  const isCollege = isCollegeAffiliation(affiliation);

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
        dark
          ? isCollege && highlightCollege
            ? 'border-[#C8FF2E]/50 bg-[#C8FF2E]/10 text-white'
            : 'border-white/15 bg-white/[0.06] text-white'
          : isCollege && highlightCollege
            ? 'border-[#0057FF]/35 bg-[#0057FF]/[0.06] text-[#11131A]'
            : 'border-[#E5DEC9] bg-[#FAF8F3] text-[#11131A]'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <BrandGlyph name={affiliation.name} dark={dark} />
        <span className="text-xs font-extrabold tracking-tight truncate">
          {affiliation.name}
        </span>
      </div>
      <span
        className={`text-[10px] sm:text-[11px] font-bold whitespace-nowrap shrink-0 ${
          dark
            ? isCollege && highlightCollege
              ? 'text-[#C8FF2E]'
              : 'text-slate-300'
            : isCollege && highlightCollege
              ? 'text-[#0057FF]'
              : 'text-[#525666]'
        }`}
      >
        {affiliation.relationship}
      </span>
    </div>
  );
}
