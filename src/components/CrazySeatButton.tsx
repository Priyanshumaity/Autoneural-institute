import { ArrowRight, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface CrazySeatButtonProps {
  label?: string;
  offerPriceInr?: number;
  originalPriceInr?: number;
  onClick: () => void;
  variant?: 'volt' | 'electric' | 'dark-volt';
  size?: 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  showPriceStrike?: boolean;
  className?: string;
}

export function CrazySeatButton({
  label,
  offerPriceInr = 9,
  originalPriceInr,
  onClick,
  variant = 'volt',
  size = 'lg',
  fullWidth = false,
  showPriceStrike = false,
  className = '',
}: CrazySeatButtonProps) {
  const displayLabel = label ?? `Secure My Seat for ₹${offerPriceInr}`;

  const sizeClasses = {
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-4 text-base gap-2.5',
    xl: 'px-8 py-4.5 text-base sm:text-lg gap-3',
  }[size];

  const variantStyles = {
    volt: {
      base: 'bg-[#C8FF2E] text-[#11131A] border-2 border-[#11131A] shadow-[4px_4px_0px_#11131A] hover:shadow-[6px_6px_0px_#0057FF] hover:bg-[#D5FF57]',
      shimmer: 'from-transparent via-white/75 to-transparent',
      iconBg: 'bg-[#11131A] text-[#C8FF2E]',
      strike: 'text-[#11131A]/55',
    },
    electric: {
      base: 'bg-[#0057FF] text-white border-2 border-[#11131A] shadow-[4px_4px_0px_#11131A] hover:shadow-[6px_6px_0px_#FF4D2A] hover:bg-[#0046D5]',
      shimmer: 'from-transparent via-white/35 to-transparent',
      iconBg: 'bg-[#C8FF2E] text-[#11131A]',
      strike: 'text-white/65',
    },
    'dark-volt': {
      base: 'bg-[#C8FF2E] text-[#11131A] border-2 border-white shadow-[5px_5px_0px_#FF4D2A] hover:shadow-[7px_7px_0px_#0057FF] hover:bg-[#D8FF62]',
      shimmer: 'from-transparent via-white/80 to-transparent',
      iconBg: 'bg-[#11131A] text-[#C8FF2E]',
      strike: 'text-[#11131A]/55',
    },
  }[variant];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ y: 2, scale: 0.985 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden inline-flex items-center justify-center rounded-xl font-extrabold tracking-tight transition-shadow duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057FF] ${
        fullWidth ? 'w-full' : ''
      } ${sizeClasses} ${variantStyles.base} ${className}`}
    >
      {/* Diagonal light shimmer sweep */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r ${variantStyles.shimmer} animate-cta-shimmer`}
      />

      <Zap className="relative h-4 w-4 shrink-0 fill-current" aria-hidden="true" />

      <span className="relative inline-flex items-baseline gap-2">
        <span>{displayLabel}</span>
        {showPriceStrike && originalPriceInr && (
          <span className={`font-mono text-xs line-through tabular-nums ${variantStyles.strike}`}>
            ₹{originalPriceInr.toLocaleString('en-IN')}
          </span>
        )}
      </span>

      <span
        aria-hidden="true"
        className={`relative ml-0.5 inline-flex h-6 w-6 items-center justify-center rounded-lg transition-transform duration-150 group-hover:translate-x-1 ${variantStyles.iconBg}`}
      >
        <ArrowRight className="h-3.5 w-3.5 stroke-[2.6]" />
      </span>
    </motion.button>
  );
}
