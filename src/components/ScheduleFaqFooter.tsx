import { useState } from 'react';
import { Calendar, ChevronDown, Clock, Globe, Mail, Shield, X } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_LOGO_URL, FAQ_ITEMS } from '../data/webinarData';
import { getTrackingConsent, setTrackingConsent } from '../utils/analytics';
import { CrazySeatButton } from './CrazySeatButton';
import type { SessionDay, WebinarConfig } from '../types/webinar';

interface ScheduleFaqFooterProps {
  config: WebinarConfig;
  onRegisterClick: (source: string, day?: SessionDay) => void;
  onOpenAdmin: () => void;
}

type PolicyModalKey = 'about' | 'privacy' | 'terms' | 'refund' | 'contact' | null;

const POLICY_CONTENT: Record<
  Exclude<PolicyModalKey, null>,
  { title: string; paragraphs: string[] }
> = {
  about: {
    title: 'About AutoNeural Institute of Technology',
    paragraphs: [
      'AutoNeural Institute of Technology is an artificial intelligence and applied technology learning initiative operated under AutoNeural Solutions Pvt Ltd.',
      'Our mission is straightforward: "Learn Real-World AI. Build Practical Skills. Create Your Future." We organize practical live weekend webinars led by experienced industry engineers and AI practitioners.',
      'Please note that this registration grants access to the live weekend AI Masterclass and its stated digital learning resources; it does not include 1-on-1 personal coaching sessions.',
    ],
  },
  privacy: {
    title: 'Privacy Policy & Data Protection',
    paragraphs: [
      'AutoNeural Institute of Technology (AutoNeural Solutions Pvt Ltd) collects only the information required to process your webinar registration, verify payment, deliver session joining details, and share included learning resources: your full name, email address, Indian mobile number, current status, and optional background.',
      'Payment card, UPI, and banking credentials are processed securely via Razorpay Checkout and are never stored on AutoNeural servers. Registration records are strictly isolated and accessible only to authorized administrators.',
      'With your consent, privacy-respecting conversion analytics (such as Meta Pixel, Conversion API, and Google Analytics) may be used to measure advertising effectiveness. You can update your tracking preference anytime from the footer.',
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    paragraphs: [
      'By registering for the AutoNeural Institute of Technology AI Masterclass, you agree to receive transactional registration confirmations, payment receipts, session reminders, and webinar access links via email and WhatsApp.',
      'The AutoNeural Institute of Technology certificate is issued solely upon fulfilling live attendance requirements and represents completion of our institute workshop; it is not a government-accredited university degree.',
      'All course slides, 25 automation blueprints, project templates, and prompt directories are licensed for individual educational use by registered participants and may not be resold or redistributed commercially.',
    ],
  },
  refund: {
    title: 'Refund and Cancellation Policy',
    paragraphs: [
      'The promotional ₹9 webinar registration fee covers administrative processing, live infrastructure allocation, and digital resource delivery for your selected weekend cohort.',
      'If a duplicate payment occurs due to a banking or gateway error, or if an amount is debited without confirmation of your seat, please contact our support team with your Razorpay Payment ID and registered email. Verified duplicate or unconfirmed debits are refunded to the original payment source within 5–7 business days.',
      'If AutoNeural reschedules a session, confirmed participants are automatically accommodated in the rescheduled weekend session at no additional fee.',
    ],
  },
  contact: {
    title: 'Contact AutoNeural Institute of Technology',
    paragraphs: [
      'Parent Organization: AutoNeural Solutions Pvt Ltd',
      'Program Support: Please include your Booking Registration Code (e.g., AN-2026-XXXX) and registered email address for rapid assistance with payment receipts, session joining links, or certificate verification.',
      'Live Webinar Schedule: Every Saturday and Sunday from 3:00 PM IST onwards.',
    ],
  },
};

export function ScheduleFaqFooter({
  config,
  onRegisterClick,
  onOpenAdmin,
}: ScheduleFaqFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [activePolicy, setActivePolicy] = useState<PolicyModalKey>(null);
  const [consentGranted, setConsentGranted] = useState<boolean>(() => getTrackingConsent());

  const handleToggleConsent = () => {
    const next = !consentGranted;
    setTrackingConsent(next);
    setConsentGranted(next);
  };

  return (
    <>
      {/* Weekend Schedule */}
      <section id="schedule" className="py-16 sm:py-20 bg-[#FAF8F3] border-t border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-[#0057FF] tracking-wide">
                Choose 1 Live Day · ₹{config.offerPriceInr} Pass
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
                Pick Saturday{' '}
                <span className="text-[#FF4D2A]">OR Sunday.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#525666]">
                Your ₹{config.offerPriceInr} registration books <strong className="text-[#11131A]">1 live session day</strong> (not both days). Pick whichever weekend day suits you best — both cover the full masterclass &amp; ₹10,000 free perks.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl border-2 border-[#E5DEC9] hover:border-[#0057FF] bg-white p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#0057FF] text-white px-2.5 py-0.5 text-xs font-extrabold">
                      Option 1 · Saturday
                    </span>
                    <Calendar className="h-4 w-4 text-[#11131A]" aria-hidden="true" />
                  </div>
                  <p className="text-xl font-extrabold text-[#11131A]">Saturday Batch</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0057FF]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{config.scheduleTime}</span>
                  </div>
                  <p className="text-xs text-[#525666]">1-Day Pass · Indian Standard Time (IST)</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRegisterClick('schedule_saturday_cta', 'Saturday')}
                  className="w-full rounded-xl bg-[#0057FF] hover:bg-[#0046CC] text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Book Saturday Slot — ₹{config.offerPriceInr}
                </button>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl border-2 border-[#E5DEC9] hover:border-[#11131A] bg-white p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 text-xs font-extrabold">
                      Option 2 · Sunday
                    </span>
                    <Calendar className="h-4 w-4 text-[#11131A]" aria-hidden="true" />
                  </div>
                  <p className="text-xl font-extrabold text-[#11131A]">Sunday Batch</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FF4D2A]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{config.scheduleTime}</span>
                  </div>
                  <p className="text-xs text-[#525666]">1-Day Pass · Indian Standard Time (IST)</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRegisterClick('schedule_sunday_cta', 'Sunday')}
                  className="w-full rounded-xl bg-[#C8FF2E] hover:bg-[#D5FF57] text-[#11131A] border-2 border-[#11131A] font-extrabold text-xs sm:text-sm px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Book Sunday Slot — ₹{config.offerPriceInr}
                </button>
              </motion.div>

              <div className="sm:col-span-2 rounded-2xl border-2 border-[#11131A] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#059669]">1-Day ₹{config.offerPriceInr} Pass Policy</p>
                  <p className="text-sm sm:text-base font-extrabold text-[#11131A]">
                    {config.nextSessionDate
                      ? `Next Session: ${config.nextSessionDate} (Pick Saturday OR Sunday)`
                      : 'Pick Saturday OR Sunday · 3:00 PM IST (Join link sent right after ₹9 confirmation)'}
                  </p>
                </div>
                <CrazySeatButton
                  label={`Pick My Day — ₹${config.offerPriceInr}`}
                  offerPriceInr={config.offerPriceInr}
                  onClick={() => onRegisterClick('schedule_section_cta')}
                  variant="volt"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="py-16 sm:py-20 bg-[#F3EFE6] border-t border-[#E5DEC9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs sm:text-sm font-bold text-[#6D28D9] tracking-wide">
              Quick Answers
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11131A] tracking-tight">
              Got Questions? We Kept It <span className="text-[#0057FF]">Simple.</span>
            </h2>
          </div>

          <div className="mt-9 divide-y divide-[#E5DEC9] rounded-2xl border border-[#E5DEC9] bg-white overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-[#11131A]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#525666] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0057FF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#525666] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <CrazySeatButton
              label={`Ready? Secure My Seat for ₹${config.offerPriceInr}`}
              offerPriceInr={config.offerPriceInr}
              onClick={() => onRegisterClick('faq_section_cta')}
              variant="volt"
              size="lg"
            />
          </div>
        </div>
      </section>

      {/* Final High-Voltage Gen-Z Conversion Section */}
      <section className="py-16 sm:py-24 bg-[#11131A] text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs sm:text-sm font-bold text-[#C8FF2E] tracking-wide">
            AutoNeural Institute of Technology
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
            Build Your First{' '}
            <span className="text-[#C8FF2E]">AI Agent</span> This Weekend — for{' '}
            <span className="underline decoration-[#FF4D2A] decoration-4 underline-offset-4">
              Just ₹{config.offerPriceInr}.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            Learn live from experts across Microsoft, McKinsey, Jio, Deloitte &amp; IIT Kharagpur.
          </p>
          <div className="pt-2 flex justify-center">
            <CrazySeatButton
              label={`Secure My Seat for ₹${config.offerPriceInr}`}
              offerPriceInr={config.offerPriceInr}
              originalPriceInr={config.originalPriceInr}
              showPriceStrike
              onClick={() => onRegisterClick('final_conversion_cta')}
              variant="dark-volt"
              size="xl"
            />
          </div>
          <p className="text-xs text-slate-400">
            Standard fee ₹{config.originalPriceInr.toLocaleString('en-IN')} · Today ₹
            {config.offerPriceInr} · {config.scheduleDays}, {config.scheduleTime}
          </p>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-[#0B0D14] text-slate-300 border-t border-white/10 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-block rounded-lg bg-white px-3.5 py-2">
                <img
                  src={BRAND_LOGO_URL}
                  alt="AutoNeural Solutions Pvt Ltd"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="text-sm font-bold text-white">AutoNeural Institute of Technology</p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                Parent Brand: AutoNeural Solutions Pvt Ltd. Practical AI, AI Agents &amp; Automation training led by industry technologists.
              </p>
              <p className="text-xs font-semibold text-[#C8FF2E]">
                &ldquo;Learn Real-World AI. Build Practical Skills. Create Your Future.&rdquo;
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-bold text-white tracking-wide">Quick Links</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#home" className="hover:text-[#C8FF2E] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#companies" className="hover:text-[#C8FF2E] transition-colors">
                    Trainer Companies
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:text-[#C8FF2E] transition-colors">
                    7 Modules
                  </a>
                </li>
                <li>
                  <a href="#trainers" className="hover:text-[#C8FF2E] transition-colors">
                    Industry Trainers
                  </a>
                </li>
                <li>
                  <a href="#bonuses" className="hover:text-[#C8FF2E] transition-colors">
                    5 Free Perks
                  </a>
                </li>
                <li>
                  <a href="#register" className="hover:text-[#C8FF2E] transition-colors">
                    Register for ₹{config.offerPriceInr}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-bold text-white tracking-wide">
                Policies, Support &amp; Admin
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('about')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('privacy')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('terms')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('refund')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Refund &amp; Cancellation Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('contact')}
                    className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Contact Us</span>
                  </button>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8FF2E] hover:text-white transition-colors cursor-pointer"
                  >
                    <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Admin Dashboard</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} AutoNeural Solutions Pvt Ltd · AutoNeural Institute of
              Technology. All rights reserved.
            </p>
            <button
              type="button"
              onClick={handleToggleConsent}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Analytics Consent:{' '}
                {consentGranted ? 'Enabled (Opt Out)' : 'Opted Out (Enable)'}
              </span>
            </button>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11131A]/70 p-4 backdrop-blur-xs"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FAF8F3] border-2 border-[#11131A] p-6 sm:p-7 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="policy-modal-title" className="text-xl font-extrabold text-[#11131A]">
                {POLICY_CONTENT[activePolicy].title}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setActivePolicy(null)}
                className="h-9 w-9 rounded-xl border border-[#E5DEC9] bg-white inline-flex items-center justify-center text-[#11131A] hover:bg-[#F3EFE6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-[#525666] leading-relaxed">
              {POLICY_CONTENT[activePolicy].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-xl bg-[#11131A] text-white text-sm font-bold px-5 py-2.5 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
