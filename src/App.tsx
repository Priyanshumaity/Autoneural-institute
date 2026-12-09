import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CompanyFlexWall } from './components/CompanyFlexWall';
import { WeekendTransformationSection } from './components/WeekendTransformationSection';
import { OpportunityAndCurriculumSection } from './components/OpportunityAndCurriculumSection';
import { TrainersSection } from './components/TrainersSection';
import { BonusesSection } from './components/BonusesSection';
import { RegistrationCheckoutSection } from './components/RegistrationCheckoutSection';
import { ScheduleFaqFooter } from './components/ScheduleFaqFooter';
import { AdminDashboard } from './components/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  DEFAULT_WEBINAR_CONFIG,
  INITIAL_BONUSES,
  INITIAL_TRAINERS,
} from './data/webinarData';
import { fetchPublicWebinarConfig } from './lib/firebase';
import { trackConversionEvent } from './utils/analytics';
import type { BonusResource, SessionDay, TrainerProfile, WebinarConfig } from './types/webinar';

function AppShell() {
  const [route, setRoute] = useState<'landing' | 'admin'>(() =>
    window.location.pathname.startsWith('/admin') ? 'admin' : 'landing'
  );
  const [config, setConfig] = useState<WebinarConfig>(DEFAULT_WEBINAR_CONFIG);
  const [trainers, setTrainers] = useState<TrainerProfile[]>(INITIAL_TRAINERS);
  const [bonuses, setBonuses] = useState<BonusResource[]>(INITIAL_BONUSES);
  const [serverOffsetMs, setServerOffsetMs] = useState<number>(0);
  const [showMobileBottomCta, setShowMobileBottomCta] = useState(false);
  const [preferredSessionDay, setPreferredSessionDay] = useState<SessionDay>('Saturday');

  const registerSectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Sync URL history for SPA navigation (/ and /admin)
  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname.startsWith('/admin') ? 'admin' : 'landing');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (target: 'landing' | 'admin') => {
    const nextPath = target === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bootstrap synchronized server clock, webinar config, trainers, bonuses + Firestore config
  useEffect(() => {
    let active = true;
    const loadBootstrap = async () => {
      try {
        const resp = await fetch('/api/public/bootstrap');
        if (resp.ok) {
          const data = await resp.json();
          if (!active) return;
          if (data.serverTimeIso) {
            setServerOffsetMs(Date.parse(data.serverTimeIso) - Date.now());
          }
          if (data.webinarConfig) {
            setConfig(data.webinarConfig);
          }
          if (Array.isArray(data.trainers) && data.trainers.length > 0) {
            setTrainers(data.trainers);
          }
          if (Array.isArray(data.bonuses) && data.bonuses.length > 0) {
            setBonuses(data.bonuses);
          }
        }
      } catch {
        // Fallback cleanly to default config
      }

      const firestoreCfg = await fetchPublicWebinarConfig().catch(() => null);
      if (active && firestoreCfg && firestoreCfg.countdownDeadlineIso) {
        setConfig((prev) => ({
          ...prev,
          ...firestoreCfg,
        }));
      }
    };

    void loadBootstrap();
    trackConversionEvent('PageView', { section: 'landing_page' });

    return () => {
      active = false;
    };
  }, []);

  // Show discreet mobile bottom CTA only after scrolling past hero AND never while registration form is in view
  useEffect(() => {
    if (route !== 'landing') return;
    const handleScroll = () => {
      const y = window.scrollY;
      const regEl = registerSectionRef.current;
      let regInView = false;
      if (regEl) {
        const rect = regEl.getBoundingClientRect();
        regInView = rect.top < window.innerHeight - 80 && rect.bottom > 80;
      }
      setShowMobileBottomCta(y > 520 && !regInView);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route]);

  const handleRegisterClick = (source: string, day?: SessionDay) => {
    if (day) {
      setPreferredSessionDay(day);
    }
    trackConversionEvent('ViewContent', {
      section: source,
      value: config.offerPriceInr,
      currency: 'INR',
    });
    const el = registerSectionRef.current;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  if (route === 'admin') {
    return (
      <AdminDashboard
        onExitAdmin={() => navigateTo('landing')}
        onConfigUpdated={(nextCfg) => setConfig(nextCfg)}
        onTrainersUpdated={(nextTrainers) => setTrainers(nextTrainers)}
        onBonusesUpdated={(nextBonuses) => setBonuses(nextBonuses)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#11131A]">
      <Navbar offerPriceInr={config.offerPriceInr} onRegisterClick={handleRegisterClick} />

      <main>
        {/* Hero with Top-of-Page Animated Trainer Spotlight + Crazy ₹9 CTA */}
        <HeroSection
          config={config}
          trainers={trainers}
          serverOffsetMs={serverOffsetMs}
          onRegisterClick={handleRegisterClick}
        />

        {/* BIG Top Company Logos Flex Wall */}
        <CompanyFlexWall
          offerPriceInr={config.offerPriceInr}
          onRegisterClick={handleRegisterClick}
        />

        {/* Replacement for Live Demos: Ultra-Clear Before vs After Weekend Transformation */}
        <WeekendTransformationSection
          offerPriceInr={config.offerPriceInr}
          originalPriceInr={config.originalPriceInr}
          onRegisterClick={handleRegisterClick}
        />

        {/* Who It's For + 7 Easy-to-Scan Modules */}
        <OpportunityAndCurriculumSection
          offerPriceInr={config.offerPriceInr}
          onRegisterClick={handleRegisterClick}
        />

        {/* Full 6 Industry Experts Panel */}
        <TrainersSection
          trainers={trainers}
          offerPriceInr={config.offerPriceInr}
          onRegisterClick={handleRegisterClick}
        />

        {/* 5 Included Free Perks + AutoNeural Certificate */}
        <BonusesSection
          bonuses={bonuses}
          offerPriceInr={config.offerPriceInr}
          onRegisterClick={handleRegisterClick}
        />

        {/* Live Razorpay Checkout & Seat Confirmation */}
        <RegistrationCheckoutSection
          config={config}
          serverOffsetMs={serverOffsetMs}
          nameInputRef={nameInputRef}
          sectionRef={registerSectionRef}
          preferredSessionDay={preferredSessionDay}
        />

        {/* Weekend Schedule, FAQs, High-Voltage Final CTA & Footer */}
        <ScheduleFaqFooter
          config={config}
          onRegisterClick={handleRegisterClick}
          onOpenAdmin={() => navigateTo('admin')}
        />
      </main>

      {/* Discreet Gen-Z Fixed Bottom CTA Bar on Mobile Only */}
      {showMobileBottomCta && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#11131A]/96 backdrop-blur-md border-t border-white/15 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-black text-[#C8FF2E] tabular-nums">
                ₹{config.offerPriceInr}
              </span>
              <span className="font-mono text-xs text-slate-400 line-through tabular-nums">
                ₹{config.originalPriceInr.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 truncate">Sat or Sun (Pick 1) · 3:00 PM IST</p>
          </div>
          <button
            type="button"
            onClick={() => handleRegisterClick('mobile_sticky_cta')}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C8FF2E] text-[#11131A] border border-[#11131A] font-extrabold text-xs px-4 py-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Secure Seat — ₹{config.offerPriceInr}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
