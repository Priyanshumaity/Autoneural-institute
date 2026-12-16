'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings,
  Shield,
  Users,
} from 'lucide-react';
import { useAppSession } from '@/context/AppSessionContext';
import { BRAND_LOGO_URL } from '@/data/webinarData';
import type {
  AdminAuthStatus,
  EmailDispatchRecord,
  OfferStatus,
  RegistrationRecord,
  SupportTicket,
  WebinarConfig,
} from '@/types/webinar';
import { formatInrNumber } from '@/utils/webinarLogic';

type AdminTab = 'settings' | 'registrations' | 'emails';

export function AdminDashboard() {
  const { adminToken, setAdminToken } = useAppSession();

  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('settings');
  const [config, setConfig] = useState<WebinarConfig | null>(null);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);
  const [emailLogs, setEmailLogs] = useState<EmailDispatchRecord[]>([]);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'pending' | 'failed'>('all');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/auth-status', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: AdminAuthStatus) => setAuthStatus(data))
      .catch(() => setAuthStatus({ configured: false, needsBootstrap: true, source: 'unconfigured' }));
  }, []);

  const loadOverview = useCallback(
    async (token: string) => {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!res.ok) {
        setAdminToken(null);
        return;
      }
      const data = await res.json();
      setConfig(data.webinarConfig);
      setRegistrations(data.registrations || []);
      setEmailLogs(data.emailLogs || []);
      setSupportTickets(data.supportTickets || []);
    },
    [setAdminToken]
  );

  useEffect(() => {
    if (adminToken) {
      void loadOverview(adminToken);
    }
  }, [adminToken, loadOverview]);

  async function handleBootstrapSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    if (passcode.trim().length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || 'Could not claim admin passcode.');
        return;
      }
      setPasscode('');
      setConfirmPasscode('');
      setAdminToken(json.adminToken);
      setAuthStatus({ configured: true, needsBootstrap: false, source: 'claimed' });
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAuthError(json.error || 'Invalid passcode.');
        return;
      }
      setPasscode('');
      setAdminToken(json.adminToken);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSaveConfig(e: React.FormEvent) {
    e.preventDefault();
    if (!adminToken || !config) return;
    setSaving(true);
    setSaveMessage(null);
    setSaveError(null);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(config),
      });
      const json = await res.json();
      if (!res.ok) {
        setSaveError(json.error || 'Failed to update workshop configuration.');
        return;
      }
      setConfig(json.webinarConfig);
      setSaveMessage(
        'Saved! Live landing page, checkout pricing, and Student LMS Portal schedule updated immediately.'
      );
    } catch {
      setSaveError('Network error while saving settings.');
    } finally {
      setSaving(false);
    }
  }

  async function handleResendEmail(registrationId: string) {
    if (!adminToken) return;
    const res = await fetch('/api/admin/resend-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ registrationId }),
    });
    if (res.ok) {
      setSaveMessage('Confirmation email re-dispatched and logged.');
      void loadOverview(adminToken);
    }
  }

  function handleExportCsv() {
    const headers = [
      'BookingCode',
      'FullName',
      'Email',
      'Mobile',
      'Age',
      'Profession',
      'Day',
      'AmountINR',
      'Status',
      'PaymentID',
    ];
    const rows = registrations.map((r) => [
      r.registrationCode,
      `"${r.fullName.replace(/"/g, '""')}"`,
      r.email,
      `+91${r.mobile}`,
      r.ageGroup,
      `"${r.currentStatus}"`,
      r.selectedSessionDay,
      r.amountInr,
      r.paymentStatus,
      r.razorpayPaymentId || '',
    ]);
    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autoneural-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Admin Gate (First-Run Setup or Sign-In)
  if (!adminToken) {
    const needsSetup = authStatus?.needsBootstrap ?? false;
    return (
      <div className="min-h-screen bg-[#F8F8F9] flex flex-col justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <Link href="/" className="inline-block">
              <img
                src={BRAND_LOGO_URL}
                alt="AutoNeural Institute of Technology"
                className="h-10 w-auto mx-auto"
              />
            </Link>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Shield className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
              Master Admin Control
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111318]">
              {needsSetup ? 'Set Master Admin Passcode' : 'Master Admin Sign-In'}
            </h1>
            <p className="text-sm text-[#4B5563]">
              {needsSetup
                ? 'First-run setup: create a secure Master Admin passcode to manage workshop dates, timings, pricing, and student registrations.'
                : 'Enter your Master Admin passcode to manage live dates, timings, pricing, and bookings.'}
            </p>
          </div>

          <form
            onSubmit={needsSetup ? handleBootstrapSubmit : handleLoginSubmit}
            className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm space-y-4"
          >
            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-3 text-xs font-semibold text-[#2563EB]"
              >
                {authError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-bold text-[#111318] mb-1.5"
              >
                {needsSetup ? 'Create Admin Passcode (min 6 characters)' : 'Admin Passcode'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                minLength={6}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium focus:border-[#111318] focus:outline-none"
              />
            </div>

            {needsSetup && (
              <div>
                <label
                  htmlFor="admin-passcode-confirm"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Confirm Admin Passcode
                </label>
                <input
                  id="admin-passcode-confirm"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  placeholder="Re-enter passcode"
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium focus:border-[#111318] focus:outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#111318] px-5 py-3.5 font-display text-sm font-extrabold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {authLoading
                ? 'Verifying...'
                : needsSetup
                  ? 'Claim Admin Access & Continue'
                  : 'Unlock Master Admin Panel'}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111318]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Public Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const confirmedCount = registrations.filter((r) => r.paymentStatus === 'confirmed').length;
  const totalRevenueInr = registrations
    .filter((r) => r.paymentStatus === 'confirmed')
    .reduce((sum, r) => sum + r.amountInr, 0);

  const filteredRegs = registrations.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.paymentStatus === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.registrationCode.toLowerCase().includes(q) ||
      r.mobile.includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#F8F8F9] text-[#111318]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <img
                src={BRAND_LOGO_URL}
                alt="AutoNeural Institute of Technology"
                className="h-8 w-auto"
              />
            </Link>
            <span className="rounded-md bg-[#111318] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Master Admin
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-bold text-[#111318] hover:bg-[#F8F8F9]"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={() => void loadOverview(adminToken)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-bold text-[#4B5563] hover:text-[#111318] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setAdminToken(null)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3 py-2 text-xs font-bold text-[#2563EB] hover:bg-[#DBEAFE] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Live Metrics Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Active Offer Price
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#2563EB] tabular-nums">
              ₹{config?.offerPriceInr ?? 9}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Confirmed Seats
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#111318] tabular-nums">
              {confirmedCount}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Verified Revenue
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#111318] tabular-nums">
              ₹{formatInrNumber(totalRevenueInr)}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Confirmation Emails
            </div>
            <div className="mt-1 font-display text-3xl font-extrabold text-[#111318] tabular-nums">
              {emailLogs.length}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-3">
          {(
            [
              { id: 'settings', label: 'Time, Date & Price Controls', icon: Settings },
              {
                id: 'registrations',
                label: `Registrations (${registrations.length})`,
                icon: Users,
              },
              {
                id: 'emails',
                label: `Mail & Support Logs (${emailLogs.length})`,
                icon: Mail,
              },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#4B5563] hover:text-[#111318]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>

        {saveMessage && (
          <div className="flex items-center gap-2 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-xs sm:text-sm font-bold text-[#111318]">
            <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            {saveMessage}
          </div>
        )}

        {saveError && (
          <div className="rounded-xl border border-[#2563EB] bg-[#EFF6FF] px-4 py-3 text-xs sm:text-sm font-bold text-[#2563EB]">
            {saveError}
          </div>
        )}

        {/* TAB 1: MASTER TIME, DATE & PRICE CONTROLS */}
        {activeTab === 'settings' && config && (
          <form
            onSubmit={handleSaveConfig}
            className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F3F4F6]">
              <div>
                <h1 className="font-display text-xl font-extrabold text-[#111318]">
                  Live Workshop Time, Date &amp; Price Settings
                </h1>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Changes sync instantaneously to the Landing Page, Checkout Page, and Student LMS
                  Portal.
                </p>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-xs font-bold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? 'Saving...' : 'Save Live Changes'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="cfg-offer-price"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Offer Price (INR ₹)
                </label>
                <input
                  id="cfg-offer-price"
                  type="number"
                  min={1}
                  max={50000}
                  value={config.offerPriceInr}
                  onChange={(e) =>
                    setConfig({ ...config, offerPriceInr: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-bold"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-original-price"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Original Strike-Through Price (INR ₹)
                </label>
                <input
                  id="cfg-original-price"
                  type="number"
                  min={1}
                  max={200000}
                  value={config.originalPriceInr}
                  onChange={(e) =>
                    setConfig({ ...config, originalPriceInr: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-bold"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-gst-label"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Tax Suffix Label (e.g. + GST)
                </label>
                <input
                  id="cfg-gst-label"
                  type="text"
                  value={config.gstLabel}
                  onChange={(e) => setConfig({ ...config, gstLabel: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <label
                  htmlFor="cfg-sat-date"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Saturday Session Date
                </label>
                <input
                  id="cfg-sat-date"
                  type="text"
                  value={config.saturdayDate}
                  onChange={(e) => setConfig({ ...config, saturdayDate: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-sun-date"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Sunday Session Date
                </label>
                <input
                  id="cfg-sun-date"
                  type="text"
                  value={config.sundayDate}
                  onChange={(e) => setConfig({ ...config, sundayDate: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-time"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Start Time (IST)
                </label>
                <input
                  id="cfg-time"
                  type="text"
                  value={config.scheduleTime}
                  onChange={(e) => setConfig({ ...config, scheduleTime: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-duration"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Session Duration
                </label>
                <input
                  id="cfg-duration"
                  type="text"
                  value={config.durationLabel}
                  onChange={(e) => setConfig({ ...config, durationLabel: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="cfg-title"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Workshop Title (Portal &amp; Emails)
                </label>
                <input
                  id="cfg-title"
                  type="text"
                  value={config.title}
                  onChange={(e) => setConfig({ ...config, title: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-platform"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Meeting Platform &amp; Offer Status
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    id="cfg-platform"
                    type="text"
                    value={config.meetingPlatform}
                    onChange={(e) => setConfig({ ...config, meetingPlatform: e.target.value })}
                    className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-medium"
                  />
                  <select
                    aria-label="Offer status"
                    value={config.offerStatus}
                    onChange={(e) =>
                      setConfig({ ...config, offerStatus: e.target.value as OfferStatus })
                    }
                    className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3 py-2.5 text-sm font-bold"
                  >
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#F3F4F6]">
              <div>
                <label
                  htmlFor="cfg-join-url"
                  className="block text-xs font-bold text-[#111318] mb-1.5"
                >
                  Live Session Joining Link (HTTPS)
                </label>
                <input
                  id="cfg-join-url"
                  type="url"
                  value={config.liveJoinUrl}
                  onChange={(e) => setConfig({ ...config, liveJoinUrl: e.target.value })}
                  className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-sm font-mono"
                />
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8F8F9] px-4 py-3 w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.showJoiningLink}
                    onChange={(e) =>
                      setConfig({ ...config, showJoiningLink: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  <span className="text-xs font-bold text-[#111318]">
                    Reveal clickable Join Button inside Student LMS Portal now
                  </span>
                </label>
              </div>
            </div>
          </form>
        )}

        {/* TAB 2: REGISTRATIONS TABLE */}
        {activeTab === 'registrations' && (
          <div className="rounded-3xl border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="p-5 border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, code..."
                  className="w-full rounded-xl border border-[#D1D5DB] pl-9 pr-3 py-2 text-xs font-medium"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Filter registrations by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                  className="rounded-xl border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-bold"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#2563EB] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8F8F9] border-b border-[#E5E7EB] text-[#6B7280] uppercase">
                  <tr>
                    <th className="px-4 py-3 font-bold">Booking Code</th>
                    <th className="px-4 py-3 font-bold">Student</th>
                    <th className="px-4 py-3 font-bold">Day</th>
                    <th className="px-4 py-3 font-bold">Amount</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {filteredRegs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-[#6B7280] font-semibold">
                        No registrations matching current filters.
                      </td>
                    </tr>
                  ) : (
                    filteredRegs.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8F8F9]">
                        <td className="px-4 py-3 font-mono font-bold text-[#111318]">
                          {r.registrationCode}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#111318]">{r.fullName}</div>
                          <div className="text-[#6B7280]">
                            {r.email} · +91 {r.mobile}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold">{r.selectedSessionDay}</td>
                        <td className="px-4 py-3 font-bold tabular-nums">₹{r.amountInr}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 font-bold uppercase text-[10px] ${
                              r.paymentStatus === 'confirmed'
                                ? 'bg-[#111318] text-white'
                                : r.paymentStatus === 'failed'
                                  ? 'bg-[#EFF6FF] text-[#2563EB]'
                                  : 'bg-[#F3F4F6] text-[#4B5563]'
                            }`}
                          >
                            {r.paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleResendEmail(r.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 font-bold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
                          >
                            <Send className="h-3 w-3" aria-hidden="true" />
                            Resend Mail
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: CONFIRMATION EMAILS & SUPPORT TICKETS */}
        {activeTab === 'emails' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-extrabold text-[#111318]">
                <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                Dispatched Confirmation Emails
              </div>
              {emailLogs.length === 0 ? (
                <p className="text-xs text-[#6B7280]">No confirmation emails sent yet.</p>
              ) : (
                <div className="space-y-3">
                  {emailLogs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-[#111318]">{log.toEmail}</span>
                        <span className="font-mono text-[#2563EB]">{log.registrationCode}</span>
                      </div>
                      <div className="font-semibold text-[#374151]">{log.subject}</div>
                      <div className="text-[#6B7280] flex items-center gap-2">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {log.sessionDay} · {log.sessionDateLabel} · {log.sessionTimeLabel}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 space-y-4">
              <div className="font-display text-base font-extrabold text-[#111318]">
                Student LMS Support Questions ({supportTickets.length})
              </div>
              {supportTickets.length === 0 ? (
                <p className="text-xs text-[#6B7280]">No student questions submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {supportTickets.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#F8F8F9] p-4 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{t.studentName}</span>
                        <span className="text-[#2563EB] uppercase">{t.status}</span>
                      </div>
                      <div className="text-[#6B7280]">{t.studentEmail}</div>
                      <div className="font-semibold text-[#111318] pt-1">{t.topic}</div>
                      <p className="text-[#374151]">{t.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
