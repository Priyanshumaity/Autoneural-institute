import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Lock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import {
  PARTICIPANT_STATUSES,
  calculateDiscountPercentage,
  computeCountdown,
  validateRegistrationInput,
  type ValidationErrors,
} from '../utils/webinarLogic';
import { createDedupeEventId, trackConversionEvent } from '../utils/analytics';
import type {
  ParticipantStatus,
  PaymentOrderResponse,
  SessionDay,
  VerifiedPaymentResult,
  WebinarConfig,
} from '../types/webinar';

interface RegistrationCheckoutSectionProps {
  config: WebinarConfig;
  serverOffsetMs: number;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  sectionRef: React.RefObject<HTMLElement | null>;
  preferredSessionDay?: SessionDay;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, handler: (resp: Record<string, unknown>) => void) => void;
    };
  }
}

async function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function RegistrationCheckoutSection({
  config,
  serverOffsetMs,
  nameInputRef,
  sectionRef,
  preferredSessionDay = 'Saturday',
}: RegistrationCheckoutSectionProps) {
  const [selectedSessionDay, setSelectedSessionDay] = useState<SessionDay>(preferredSessionDay);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [currentStatus, setCurrentStatus] = useState<ParticipantStatus>('Student');
  const [background, setBackground] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});
  const [formBannerError, setFormBannerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const formStartedRef = useRef(false);

  useEffect(() => {
    setSelectedSessionDay(preferredSessionDay);
  }, [preferredSessionDay]);

  // Payment & verification state
  const [activeOrder, setActiveOrder] = useState<PaymentOrderResponse | null>(null);
  const [showTestCheckoutModal, setShowTestCheckoutModal] = useState(false);
  const [testPaymentMethod, setTestPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiHandle, setUpiHandle] = useState('student@upi');
  const [verifyingPayment, setVerifyingPayment] = useState(false);

  const [confirmedResult, setConfirmedResult] = useState<VerifiedPaymentResult | null>(null);
  const [failedState, setFailedState] = useState<{
    registrationId: string;
    orderId: string;
    reason: string;
  } | null>(null);

  const countdown = computeCountdown(config.countdownDeadlineIso, Date.now() + serverOffsetMs);
  const isOfferClosed = config.offerStatus !== 'active' || countdown.isExpired;
  const discountPct = calculateDiscountPercentage(config.originalPriceInr, config.offerPriceInr);

  const markFormStarted = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackConversionEvent('RegistrationFormStarted', {
        value: config.offerPriceInr,
        currency: 'INR',
      });
    }
  };

  const verifyPaymentWithBackend = async (params: {
    registrationId: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) => {
    setVerifyingPayment(true);
    try {
      const resp = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await resp.json();
      if (!resp.ok || !data.verified) {
        const reason = data.error || 'Server payment verification failed.';
        setFailedState({
          registrationId: params.registrationId,
          orderId: params.razorpayOrderId,
          reason,
        });
        setShowTestCheckoutModal(false);
        trackConversionEvent('PaymentFailed', {
          eventId: createDedupeEventId('fail', params.razorpayOrderId),
          orderId: params.razorpayOrderId,
          reason,
        });
        return;
      }

      setConfirmedResult(data as VerifiedPaymentResult);
      setFailedState(null);
      setShowTestCheckoutModal(false);
      setActiveOrder(null);
      trackConversionEvent('PaymentSuccessful', {
        eventId: createDedupeEventId('purchase', params.razorpayPaymentId),
        value: config.offerPriceInr,
        currency: 'INR',
        orderId: params.razorpayOrderId,
      });
    } catch {
      setFailedState({
        registrationId: params.registrationId,
        orderId: params.razorpayOrderId,
        reason: 'Network interruption while verifying payment. Please retry.',
      });
      setShowTestCheckoutModal(false);
    } finally {
      setVerifyingPayment(false);
    }
  };

  const launchRazorpayCheckout = async (order: PaymentOrderResponse) => {
    setActiveOrder(order);
    setFailedState(null);

    trackConversionEvent('CheckoutInitiated', {
      eventId: createDedupeEventId('checkout', order.orderId),
      value: order.amountInr,
      currency: order.currency,
      orderId: order.orderId,
    });

    if (order.mode === 'razorpay_live' && order.razorpayKeyId) {
      const loaded = await loadRazorpayScript();
      if (loaded && window.Razorpay) {
        const rzp = new window.Razorpay({
          key: order.razorpayKeyId,
          amount: order.amountPaise,
          currency: order.currency,
          name: 'AutoNeural Institute of Technology',
          description: 'Live AI & AI Agents Weekend Masterclass',
          order_id: order.orderId,
          prefill: order.prefill,
          theme: { color: '#0066FF' },
          handler: (response: Record<string, string>) => {
            void verifyPaymentWithBackend({
              registrationId: order.registrationId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
          },
          modal: {
            ondismiss: () => {
              void handlePaymentFailed(order.registrationId, order.orderId, 'Checkout closed before payment completion.');
            },
          },
        });
        rzp.on('payment.failed', (resp: Record<string, unknown>) => {
          const errObj = resp.error as { description?: string } | undefined;
          void handlePaymentFailed(
            order.registrationId,
            order.orderId,
            errObj?.description || 'Payment was declined by the bank or UPI provider.'
          );
        });
        rzp.open();
        return;
      }
    }

    // Razorpay-compatible Test Checkout Modal (when live Razorpay keys are not set in .env yet)
    setShowTestCheckoutModal(true);
  };

  const handlePaymentFailed = async (registrationId: string, orderId: string, reason: string) => {
    setShowTestCheckoutModal(false);
    setFailedState({ registrationId, orderId, reason });
    trackConversionEvent('PaymentFailed', {
      eventId: createDedupeEventId('fail', `${orderId}_${Date.now()}`),
      orderId,
      reason,
    });
    try {
      await fetch('/api/payments/mark-failed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ registrationId, reason }),
      });
    } catch {
      // Non-blocking
    }
  };

  const handleCompleteTestPayment = async () => {
    if (!activeOrder) return;
    setVerifyingPayment(true);
    try {
      const authResp = await fetch('/api/payments/test-authorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registrationId: activeOrder.registrationId,
          orderId: activeOrder.orderId,
        }),
      });
      const authData = await authResp.json();
      if (!authResp.ok) {
        await handlePaymentFailed(
          activeOrder.registrationId,
          activeOrder.orderId,
          authData.error || 'Unable to authorize test payment.'
        );
        return;
      }

      await verifyPaymentWithBackend({
        registrationId: activeOrder.registrationId,
        razorpayOrderId: authData.razorpayOrderId,
        razorpayPaymentId: authData.razorpayPaymentId,
        razorpaySignature: authData.razorpaySignature,
      });
    } catch {
      await handlePaymentFailed(
        activeOrder.registrationId,
        activeOrder.orderId,
        'Network error during checkout authorization.'
      );
    } finally {
      setVerifyingPayment(false);
    }
  };

  const handleRetryPayment = async () => {
    if (!failedState) return;
    setSubmitting(true);
    setFormBannerError('');
    try {
      const resp = await fetch('/api/payments/retry-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ registrationId: failedState.registrationId }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setFormBannerError(data.error || 'Could not initialize a retry order.');
        return;
      }
      await launchRazorpayCheckout(data as PaymentOrderResponse);
    } catch {
      setFormBannerError('Network error while starting retry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormBannerError('');

    const payload = {
      fullName,
      email,
      mobile,
      currentStatus,
      selectedSessionDay,
      background,
      consentAccepted,
    };

    const errors = validateRegistrationInput(payload);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();

      if (!resp.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormBannerError(data.error || 'Unable to process registration. Please review your details.');
        return;
      }

      trackConversionEvent('RegistrationSubmitted', {
        eventId: createDedupeEventId('reg', data.registrationId),
        value: data.amountInr,
        currency: data.currency,
        orderId: data.orderId,
      });

      await launchRazorpayCheckout(data as PaymentOrderResponse);
    } catch {
      setFormBannerError('Connection error while creating payment order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForNewRegistration = () => {
    setConfirmedResult(null);
    setFailedState(null);
    setFullName('');
    setEmail('');
    setMobile('');
    setBackground('');
    setConsentAccepted(false);
    setFieldErrors({});
    setFormBannerError('');
  };

  const inclusions = [
    '1-Day Live AI & AI Agents Session (Choose Saturday OR Sunday · 3:00 PM IST)',
    'Free Perks Worth ₹10,000 Included (All 5 Practical Digital Resources)',
    '7 practical modules from AI Fundamentals to Business Automation',
    'AutoNeural Institute of Technology Completion Certificate (subject to attendance)',
    '25 Ready-to-Use AI Automation Ideas Playbook + Curated AI Toolkit',
    'Downloadable Practical Project Templates & Guided Cohort Feedback',
  ];

  return (
    <section
      id="register"
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F3] border-t border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs sm:text-sm font-bold text-[#0057FF] tracking-wide">
            Instant Seat Registration · Takes 30 Seconds
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#11131A] tracking-tight leading-[1.1]">
            Lock In Your Weekend Seat for{' '}
            <span className="inline-block bg-[#C8FF2E] text-[#11131A] px-2.5 py-0.5 rounded-lg border-2 border-[#11131A]">
              Just ₹{config.offerPriceInr}.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#525666]">
            Enter your details below to complete secure Razorpay checkout and unlock your access immediately.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Offer Breakdown, Price Comparison & Synchronized Countdown */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#11131A] text-white border-2 border-[#11131A] shadow-[6px_6px_0px_#C8FF2E] p-6 sm:p-8 space-y-6">
              <div className="space-y-2 pb-6 border-b border-white/10">
                <p className="text-xs font-extrabold text-[#C8FF2E]">
                  Special Promotional Webinar Offer
                </p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-5xl font-black text-white tabular-nums">
                    ₹{config.offerPriceInr}
                  </span>
                  <span className="text-sm font-extrabold text-[#C8FF2E]">ONLY</span>
                  <span className="font-mono text-xl text-slate-400 line-through decoration-[#FF4D2A] decoration-2 tabular-nums">
                    ₹{config.originalPriceInr.toLocaleString('en-IN')}
                  </span>
                </div>
                {discountPct > 0 && (
                  <p className="text-xs text-slate-300 tabular-nums">
                    Promotional offer from standard ₹
                    {config.originalPriceInr.toLocaleString('en-IN')} registration ({discountPct}% off)
                  </p>
                )}
                <p className="text-xs text-slate-400 leading-relaxed pt-1">{config.gstNote}</p>
              </div>

              <CountdownTimer
                deadlineIso={config.countdownDeadlineIso}
                serverOffsetMs={serverOffsetMs}
                offerStatus={config.offerStatus}
                expiredMessage={config.expiredMessage}
                variant="dark"
              />

              <div className="space-y-3">
                <p className="text-xs font-bold text-[#C8FF2E]">
                  Everything Included With Your ₹{config.offerPriceInr} Seat
                </p>
                <ul className="space-y-2.5">
                  {inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check
                        className="h-4 w-4 text-[#C8FF2E] shrink-0 mt-0.5 stroke-[2.8]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-2.5 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-[#C8FF2E] shrink-0" aria-hidden="true" />
                <span>
                  100% server-verified Razorpay checkout. Live webinar training only.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Registration Form / Failed-Payment Retry / Confirmed Receipt */}
          <div className="lg:col-span-7">
            {confirmedResult ? (
              /* Verified Registration Confirmation Screen */
              <div
                className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 space-y-6"
                data-testid="registration-confirmed"
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 inline-flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">
                      Payment Verified on Server · Seat Confirmed
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-[#0B1020]">
                      Welcome to AutoNeural Institute of Technology,{' '}
                      {confirmedResult.registration.fullName}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      Your ₹{confirmedResult.registration.amountInr} webinar registration has been
                      verified and confirmed. Save your receipt details below.
                    </p>
                  </div>
                </div>

                {/* Official Receipt Table */}
                <div className="rounded-xl border border-slate-200 bg-[#F5F7FB] p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#64748B]">Registration Code</p>
                    <p className="font-mono font-bold text-[#0B1020] tabular-nums">
                      {confirmedResult.registration.registrationCode}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Receipt Number</p>
                    <p className="font-mono font-bold text-[#0B1020] tabular-nums">
                      {confirmedResult.receiptNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Verified Payment ID</p>
                    <p className="font-mono font-semibold text-[#151A2D] tabular-nums break-all">
                      {confirmedResult.registration.razorpayPaymentId}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Amount Paid</p>
                    <p className="font-mono font-bold text-emerald-700 tabular-nums">
                      ₹{confirmedResult.registration.amountInr} INR (Confirmed)
                    </p>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#64748B]">Booked Live Session Slot (1-Day Pass)</p>
                      <p className="font-bold text-[#0B1020]">
                        {confirmedResult.registration.selectedSessionDay} · {config.scheduleTime}
                        {confirmedResult.accessPacket.nextSessionDate
                          ? ` · Next: ${confirmedResult.accessPacket.nextSessionDate}`
                          : ''}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C8FF2E] text-[#11131A] border border-[#11131A] px-2.5 py-1 text-xs font-extrabold whitespace-nowrap self-start sm:self-auto">
                      {confirmedResult.registration.selectedSessionDay} Slot Confirmed
                    </span>
                  </div>
                </div>

                {/* Webinar Access & Included Resources */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#0B1020]">
                    Your Webinar Access &amp; Learning Kit Links
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href={confirmedResult.accessPacket.liveJoinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-slate-200 hover:border-[#0066FF] p-3.5 text-left transition-colors"
                    >
                      <span className="text-xs font-semibold text-[#0066FF] inline-flex items-center gap-1">
                        Live Class Link <ExternalLink className="h-3 w-3" />
                      </span>
                      <p className="mt-1 text-xs text-[#64748B]">Weekend 3:00 PM IST room</p>
                    </a>
                    <a
                      href={confirmedResult.accessPacket.whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-slate-200 hover:border-[#0066FF] p-3.5 text-left transition-colors"
                    >
                      <span className="text-xs font-semibold text-[#0066FF] inline-flex items-center gap-1">
                        Session Updates <ExternalLink className="h-3 w-3" />
                      </span>
                      <p className="mt-1 text-xs text-[#64748B]">Reminders &amp; announcements</p>
                    </a>
                    <a
                      href={confirmedResult.accessPacket.resourceVaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-slate-200 hover:border-[#0066FF] p-3.5 text-left transition-colors"
                    >
                      <span className="text-xs font-semibold text-[#0066FF] inline-flex items-center gap-1">
                        Bonus Resource Kit <ExternalLink className="h-3 w-3" />
                      </span>
                      <p className="mt-1 text-xs text-[#64748B]">Templates, toolkit &amp; ideas</p>
                    </a>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5 text-xs text-[#64748B]">
                  <strong className="text-[#151A2D]">Confirmation Delivery: </strong>
                  {confirmedResult.registration.communicationLog.note ||
                    `Confirmation queued for ${confirmedResult.registration.email} and +91 ${confirmedResult.registration.mobile}.`}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-lg border border-slate-300 hover:border-[#0B1020] text-[#0B1020] text-sm font-semibold px-4 py-2.5 cursor-pointer"
                  >
                    Print / Save Receipt
                  </button>
                  <button
                    type="button"
                    onClick={resetForNewRegistration}
                    className="text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                  >
                    Register Another Participant
                  </button>
                </div>
              </div>
            ) : (
              /* Registration Form Card */
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1020]">
                      Step 1: Enter Your Participant Details
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                      Your live webinar link, payment receipt, and resource kit will be sent here.
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#0066FF] tabular-nums">
                    Fee: ₹{config.offerPriceInr}
                  </span>
                </div>

                {/* Failed Payment & Retry Alert */}
                {failedState && (
                  <div
                    role="alert"
                    data-testid="payment-failed-banner"
                    className="rounded-xl border border-rose-200 bg-rose-50 p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-rose-900">
                          Payment Not Completed — Your Seat Is Not Confirmed Yet
                        </p>
                        <p className="text-xs text-rose-800">{failedState.reason}</p>
                        <p className="font-mono text-[11px] text-rose-700">
                          Order Ref: {failedState.orderId}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleRetryPayment}
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 cursor-pointer disabled:opacity-60"
                      >
                        <RefreshCw className="h-4 w-4" aria-hidden="true" />
                        <span>Retry ₹{config.offerPriceInr} Payment</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFailedState(null)}
                        className="text-xs font-semibold text-rose-800 hover:underline cursor-pointer"
                      >
                        Edit Form Details
                      </button>
                    </div>
                  </div>
                )}

                {formBannerError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 flex items-start gap-2.5"
                  >
                    <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{formBannerError}</span>
                  </div>
                )}

                {isOfferClosed ? (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 space-y-1.5">
                    <p className="font-bold">Promotional Registration Currently Closed</p>
                    <p>{config.expiredMessage}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* 0. Choose 1 Live Session Day: Saturday OR Sunday (NOT both days for ₹9) */}
                    <div className="space-y-2.5" data-testid="session-day-picker">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#11131A] inline-flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-[#0057FF]" aria-hidden="true" />
                          <span>
                            Choose Your 1-Day Session Slot <span className="text-rose-600">*</span>
                          </span>
                        </span>
                        <span className="rounded-md bg-[#FF4D2A]/12 text-[#FF4D2A] px-2 py-0.5 text-[11px] font-extrabold">
                          Pick 1 Day Only (₹{config.offerPriceInr} = 1 Day Pass)
                        </span>
                      </div>

                      <div
                        role="radiogroup"
                        aria-label="Choose Saturday or Sunday session"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        {(
                          [
                            {
                              day: 'Saturday' as const,
                              tag: 'Option 1',
                              sub: `Saturday · ${config.scheduleTime}`,
                              note: 'Single-day live pass (Saturday only)',
                            },
                            {
                              day: 'Sunday' as const,
                              tag: 'Option 2',
                              sub: `Sunday · ${config.scheduleTime}`,
                              note: 'Single-day live pass (Sunday only)',
                            },
                          ] as const
                        ).map((opt) => {
                          const isSelected = selectedSessionDay === opt.day;
                          return (
                            <button
                              key={opt.day}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              data-testid={`slot-${opt.day.toLowerCase()}`}
                              onClick={() => {
                                markFormStarted();
                                setSelectedSessionDay(opt.day);
                                if (fieldErrors.selectedSessionDay) {
                                  setFieldErrors((prev) => ({
                                    ...prev,
                                    selectedSessionDay: undefined,
                                  }));
                                }
                              }}
                              className={`text-left rounded-xl border-2 p-3.5 transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-[#11131A] bg-[#C8FF2E]/35 shadow-[3px_3px_0px_#11131A]'
                                  : 'border-slate-200 bg-[#FAF8F3] hover:border-[#11131A]/50'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-extrabold text-[#0057FF]">
                                  {opt.tag}
                                </span>
                                <span
                                  className={`h-5 w-5 rounded-full border-2 inline-flex items-center justify-center ${
                                    isSelected
                                      ? 'border-[#11131A] bg-[#11131A] text-[#C8FF2E]'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                >
                                  {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                                </span>
                              </div>
                              <p className="mt-1 text-base font-extrabold text-[#11131A]">
                                {opt.day} Session
                              </p>
                              <p className="text-xs font-semibold text-[#525666]">{opt.sub}</p>
                              <p className="mt-1 text-[11px] text-[#525666]">{opt.note}</p>
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-[11px] text-[#525666]">
                        Note: Your ₹{config.offerPriceInr} ticket books <strong className="text-[#11131A]">1 day</strong> — either Saturday <strong className="text-[#11131A]">OR</strong> Sunday (not both days). Both slots cover the complete live curriculum + ₹10,000 free perks.
                      </p>

                      {fieldErrors.selectedSessionDay && (
                        <p className="text-xs text-rose-600" role="alert">
                          {fieldErrors.selectedSessionDay}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* 1. Full Name */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="reg-fullname"
                          className="block text-sm font-semibold text-[#151A2D] mb-1.5"
                        >
                          Full Name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="reg-fullname"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={fullName}
                          onFocus={markFormStarted}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (fieldErrors.fullName) {
                              setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          placeholder="e.g., Aarav Sharma"
                          className={`w-full rounded-lg border px-4 py-3 text-sm text-[#151A2D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#0066FF] ${
                            fieldErrors.fullName ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300 bg-white'
                          }`}
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-xs text-rose-600" role="alert">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* 2. Email Address */}
                      <div>
                        <label
                          htmlFor="reg-email"
                          className="block text-sm font-semibold text-[#151A2D] mb-1.5"
                        >
                          Email Address <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="reg-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onFocus={markFormStarted}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (fieldErrors.email) {
                              setFieldErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="you@example.com"
                          className={`w-full rounded-lg border px-4 py-3 text-sm text-[#151A2D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#0066FF] ${
                            fieldErrors.email ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300 bg-white'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs text-rose-600" role="alert">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      {/* 3. Indian Mobile Number */}
                      <div>
                        <label
                          htmlFor="reg-mobile"
                          className="block text-sm font-semibold text-[#151A2D] mb-1.5"
                        >
                          Mobile Number (WhatsApp) <span className="text-rose-600">*</span>
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-[#F5F7FB] px-3 text-sm font-mono font-semibold text-[#151A2D]">
                            +91
                          </span>
                          <input
                            id="reg-mobile"
                            name="mobile"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            required
                            value={mobile}
                            onFocus={markFormStarted}
                            onChange={(e) => {
                              setMobile(e.target.value);
                              if (fieldErrors.mobile) {
                                setFieldErrors((prev) => ({ ...prev, mobile: undefined }));
                              }
                            }}
                            placeholder="10-digit mobile number"
                            className={`w-full rounded-r-lg border px-3.5 py-3 text-sm font-mono text-[#151A2D] placeholder:font-sans placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#0066FF] ${
                              fieldErrors.mobile ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300 bg-white'
                            }`}
                          />
                        </div>
                        {fieldErrors.mobile && (
                          <p className="mt-1 text-xs text-rose-600" role="alert">
                            {fieldErrors.mobile}
                          </p>
                        )}
                      </div>

                      {/* 4. Current Status */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="reg-status"
                          className="block text-sm font-semibold text-[#151A2D] mb-1.5"
                        >
                          Current Status <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="reg-status"
                          name="currentStatus"
                          value={currentStatus}
                          onFocus={markFormStarted}
                          onChange={(e) => setCurrentStatus(e.target.value as ParticipantStatus)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#151A2D] focus:outline-2 focus:outline-offset-0 focus:outline-[#0066FF]"
                        >
                          {PARTICIPANT_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* 5. Optional Background */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="reg-background"
                          className="block text-sm font-semibold text-[#151A2D] mb-1.5"
                        >
                          Educational or Professional Background{' '}
                          <span className="text-xs font-normal text-[#64748B]">(Optional)</span>
                        </label>
                        <input
                          id="reg-background"
                          name="background"
                          type="text"
                          value={background}
                          onFocus={markFormStarted}
                          onChange={(e) => setBackground(e.target.value)}
                          placeholder="e.g., B.Tech 3rd Year, Marketing Analyst, Agency Founder"
                          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#151A2D] placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#0066FF]"
                        />
                        {fieldErrors.background && (
                          <p className="mt-1 text-xs text-rose-600" role="alert">
                            {fieldErrors.background}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Privacy & Consent Checkbox */}
                    <div className="pt-1">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          id="reg-consent"
                          type="checkbox"
                          checked={consentAccepted}
                          onChange={(e) => {
                            setConsentAccepted(e.target.checked);
                            if (fieldErrors.consentAccepted) {
                              setFieldErrors((prev) => ({ ...prev, consentAccepted: undefined }));
                            }
                          }}
                          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#0066FF]"
                        />
                        <span className="text-xs text-[#64748B] leading-relaxed">
                          I agree to the Privacy Policy, Terms &amp; Conditions, and Refund Policy of
                          AutoNeural Institute of Technology and consent to receive webinar access
                          and session reminders via email and WhatsApp.
                        </span>
                      </label>
                      {fieldErrors.consentAccepted && (
                        <p className="mt-1.5 text-xs text-rose-600" role="alert">
                          {fieldErrors.consentAccepted}
                        </p>
                      )}
                    </div>

                    {/* Primary Gen-Z High-Voltage Checkout Submit CTA */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#C8FF2E] hover:bg-[#D5FF57] text-[#11131A] border-2 border-[#11131A] shadow-[4px_4px_0px_#11131A] hover:shadow-[6px_6px_0px_#0057FF] hover:-translate-y-0.5 active:translate-y-0.5 font-extrabold text-base px-6 py-4 transition-all cursor-pointer disabled:opacity-60"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-cta-shimmer"
                      />
                      <Lock className="relative h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                      <span className="relative">
                        {submitting
                          ? 'Initializing Secure Order...'
                          : `Secure My ${selectedSessionDay} Seat & Pay ₹${config.offerPriceInr}`}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#11131A] text-[#C8FF2E] transition-transform group-hover:translate-x-1"
                      >
                        <ArrowRight className="h-3.5 w-3.5 stroke-[2.6]" />
                      </span>
                    </button>

                    <p className="text-center text-xs text-[#525666]">
                      Supports UPI (GPay, PhonePe, Paytm), Cards &amp; Netbanking via Razorpay.
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Razorpay-Compatible Test Mode Checkout Modal (active when RAZORPAY_KEY_ID is not yet set) */}
      {showTestCheckoutModal && activeOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]/75 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xl">
            {/* Checkout Brand Header */}
            <div className="bg-[#0B1020] text-white p-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold text-[#10B8C4]">
                  Razorpay Sandbox Checkout · Server HMAC Verification
                </p>
                <h3 id="checkout-modal-title" className="mt-1 text-lg font-bold text-white">
                  AutoNeural Institute of Technology
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-300 tabular-nums">
                  Order {activeOrder.orderId}
                </p>
              </div>
              <button
                type="button"
                aria-label="Cancel checkout"
                onClick={() =>
                  void handlePaymentFailed(
                    activeOrder.registrationId,
                    activeOrder.orderId,
                    'Payment cancelled by user before completion.'
                  )
                }
                className="h-8 w-8 rounded-lg border border-white/15 inline-flex items-center justify-center text-slate-300 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Amount Summary */}
              <div className="flex items-center justify-between rounded-xl bg-[#F5F7FB] border border-slate-200 px-4 py-3">
                <div>
                  <p className="text-xs text-[#64748B]">Participant · {selectedSessionDay} Slot (1-Day Pass)</p>
                  <p className="text-sm font-semibold text-[#0B1020]">{activeOrder.prefill.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#64748B]">Total Payable</p>
                  <p className="font-mono text-xl font-extrabold text-[#0B1020] tabular-nums">
                    ₹{activeOrder.amountInr}.00
                  </p>
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'upi' as const, label: 'UPI / QR', icon: Smartphone },
                  { id: 'card' as const, label: 'Card', icon: CreditCard },
                  { id: 'netbanking' as const, label: 'Netbanking', icon: Building2 },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = testPaymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setTestPaymentMethod(m.id)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-semibold flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                        active
                          ? 'border-[#0066FF] bg-[#0066FF]/5 text-[#0066FF]'
                          : 'border-slate-200 text-[#64748B] hover:border-slate-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {testPaymentMethod === 'upi' && (
                <div>
                  <label htmlFor="upi-id" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    UPI ID (Test Mode)
                  </label>
                  <input
                    id="upi-id"
                    type="text"
                    value={upiHandle}
                    onChange={(e) => setUpiHandle(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono text-[#151A2D]"
                  />
                </div>
              )}

              {testPaymentMethod === 'card' && (
                <div className="rounded-lg border border-slate-200 bg-[#F5F7FB] p-3 text-xs text-[#64748B]">
                  Test Card Mode: Simulated Visa / RuPay authorization will generate a server-signed Razorpay HMAC verification token.
                </div>
              )}

              {testPaymentMethod === 'netbanking' && (
                <div className="rounded-lg border border-slate-200 bg-[#F5F7FB] p-3 text-xs text-[#64748B]">
                  Test Netbanking Mode: Supports HDFC, ICICI, SBI, Axis test bank authorization flow.
                </div>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  disabled={verifyingPayment}
                  onClick={handleCompleteTestPayment}
                  className="w-full rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm px-5 py-3.5 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {verifyingPayment
                    ? 'Verifying Signature on Server...'
                    : `Pay ₹${activeOrder.amountInr}.00 & Verify`}
                </button>

                <button
                  type="button"
                  disabled={verifyingPayment}
                  onClick={() =>
                    void handlePaymentFailed(
                      activeOrder.registrationId,
                      activeOrder.orderId,
                      'Simulated payment decline (UPI bank timeout). You can retry safely.'
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-[#64748B] font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Simulate Failed Payment (Test Retry Flow)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
