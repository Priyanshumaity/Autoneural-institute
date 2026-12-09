import { useEffect, useState } from 'react';
import { computeCountdown, formatIstDateTime } from '../utils/webinarLogic';
import type { OfferStatus } from '../types/webinar';

interface CountdownTimerProps {
  deadlineIso: string;
  serverOffsetMs: number;
  offerStatus: OfferStatus;
  expiredMessage: string;
  variant?: 'dark' | 'light' | 'warm';
  heading?: string;
}

export function CountdownTimer({
  deadlineIso,
  serverOffsetMs,
  offerStatus,
  expiredMessage,
  variant = 'warm',
  heading = 'Your Exclusive ₹9 Offer Ends In',
}: CountdownTimerProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now() + serverOffsetMs);

  useEffect(() => {
    setNowMs(Date.now() + serverOffsetMs);
    const interval = window.setInterval(() => {
      setNowMs(Date.now() + serverOffsetMs);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [serverOffsetMs, deadlineIso]);

  const countdown = computeCountdown(deadlineIso, nowMs);
  const isClosed = offerStatus !== 'active' || countdown.isExpired;

  const isDark = variant === 'dark';

  const units = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hrs', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Min', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Sec', value: String(countdown.seconds).padStart(2, '0') },
  ];

  const containerClass = isDark
    ? 'rounded-xl border border-white/15 bg-white/[0.06] p-4'
    : 'rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] p-4';

  const boxClass = isDark
    ? 'border-white/15 bg-[#0B1020]'
    : 'border-[#E5DEC9] bg-white';

  return (
    <div className={containerClass} data-testid="countdown-timer">
      <p
        className={`text-xs font-bold tracking-wide mb-2.5 ${
          isDark ? 'text-[#C8FF2E]' : 'text-[#FF4D2A]'
        }`}
      >
        {heading}
      </p>

      {isClosed ? (
        <div
          className={`rounded-lg border p-3.5 text-sm ${
            isDark
              ? 'border-amber-400/30 bg-amber-500/10 text-amber-100'
              : 'border-amber-300 bg-amber-50 text-amber-900'
          }`}
        >
          <p className="font-bold">
            {offerStatus === 'closed' ? 'Registrations Closed' : 'Promotional Window Ended'}
          </p>
          <p className="mt-1 text-xs opacity-90">{expiredMessage}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-2">
            {units.map((unit) => (
              <div
                key={unit.label}
                className={`rounded-lg px-2 py-2 text-center border ${boxClass}`}
              >
                <div
                  className={`font-mono text-lg sm:text-xl font-extrabold tabular-nums leading-none ${
                    isDark ? 'text-white' : 'text-[#11131A]'
                  }`}
                >
                  {unit.value}
                </div>
                <div
                  className={`mt-1 text-[10px] font-bold uppercase tracking-wider ${
                    isDark ? 'text-slate-400' : 'text-[#525666]'
                  }`}
                >
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums">
            <span className={isDark ? 'text-slate-300' : 'text-[#525666]'}>
              Closes: {formatIstDateTime(deadlineIso)}
            </span>
            <span
              className={`font-bold ${
                isDark ? 'text-[#C8FF2E]' : 'text-[#0057FF]'
              }`}
            >
              IST (Asia/Kolkata)
            </span>
          </div>
        </>
      )}
    </div>
  );
}
