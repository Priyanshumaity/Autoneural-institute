import { useCallback, useEffect, useMemo, useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  Gift,
  LayoutDashboard,
  Link2,
  LogOut,
  RefreshCw,
  Search,
  Shield,
  Users,
} from 'lucide-react';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  googleAuthProvider,
  saveBonusToFirestore,
  saveTrainerToFirestore,
  saveWebinarAccessToFirestore,
  saveWebinarConfigToFirestore,
} from '../lib/firebase';
import { BRAND_LOGO_URL } from '../data/webinarData';
import { formatIstDateTime } from '../utils/webinarLogic';
import type {
  BonusResource,
  OfferStatus,
  PaymentStatus,
  RegistrationRecord,
  TrainerProfile,
  WebinarAccessConfig,
  WebinarConfig,
} from '../types/webinar';

interface AdminDashboardProps {
  onExitAdmin: () => void;
  onConfigUpdated: (config: WebinarConfig) => void;
  onTrainersUpdated: (trainers: TrainerProfile[]) => void;
  onBonusesUpdated: (bonuses: BonusResource[]) => void;
}

type AdminTab = 'overview' | 'registrations' | 'config' | 'content' | 'access';

interface DashboardPayload {
  adminUser: { email: string; authMethod: string };
  stats: {
    totalRegistrations: number;
    confirmedCount: number;
    pendingCount: number;
    failedCount: number;
    totalRevenueInr: number;
    conversionRatePct: number;
  };
  registrations: RegistrationRecord[];
  webinarConfig: WebinarConfig;
  webinarAccess: WebinarAccessConfig;
  trainers: TrainerProfile[];
  bonuses: BonusResource[];
  paymentGatewayMode: 'razorpay_live' | 'razorpay_test';
}

export function AdminDashboard({
  onExitAdmin,
  onConfigUpdated,
  onTrainersUpdated,
  onBonusesUpdated,
}: AdminDashboardProps) {
  // Token kept strictly in React memory (never localStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authMethod, setAuthMethod] = useState<'firebase_google' | 'admin_passcode' | null>(null);
  const [authStatusInfo, setAuthStatusInfo] = useState<{
    firebaseAdminEmail: string;
    envPasscodeConfigured: boolean;
    needsFirstRunClaim: boolean;
  } | null>(null);

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Registration table search & filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PaymentStatus>('all');

  // Editable config forms
  const [configDraft, setConfigDraft] = useState<WebinarConfig | null>(null);
  const [accessDraft, setAccessDraft] = useState<WebinarAccessConfig | null>(null);
  const [editingTrainer, setEditingTrainer] = useState<TrainerProfile | null>(null);
  const [editingBonus, setEditingBonus] = useState<BonusResource | null>(null);
  const [savingAction, setSavingAction] = useState(false);

  useEffect(() => {
    fetch('/api/admin/auth/status')
      .then((r) => r.json())
      .then((d) => setAuthStatusInfo(d))
      .catch(() => {});
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(''), 4000);
  };

  const fetchDashboardData = useCallback(async (token: string) => {
    setLoadingData(true);
    try {
      const resp = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await resp.json();
      if (!resp.ok) {
        setAuthError(data.error || 'Unable to load admin dashboard.');
        setAuthToken(null);
        return;
      }
      setDashboard(data as DashboardPayload);
      setConfigDraft(data.webinarConfig);
      setAccessDraft(data.webinarAccess);
    } catch {
      setAuthError('Network error while connecting to admin API.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthLoading(true);
    try {
      const result = await signInWithPopup(auth, googleAuthProvider);
      const idToken = await result.user.getIdToken();
      if (result.user.email?.toLowerCase() !== BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
        await signOut(auth);
        setAuthError(
          `Signed in as ${result.user.email}, which is not listed as an administrator (${BOOTSTRAPPED_ADMIN_EMAIL}).`
        );
        return;
      }
      setAuthToken(idToken);
      setAuthMethod('firebase_google');
      await fetchDashboardData(idToken);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google Sign-In was cancelled or blocked.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const endpoint = authStatusInfo?.needsFirstRunClaim
      ? '/api/admin/auth/claim'
      : '/api/admin/auth/login';
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPasswordInput('');
      setAuthToken(data.token);
      setAuthMethod('admin_passcode');
      if (authStatusInfo?.needsFirstRunClaim) {
        setAuthStatusInfo((prev) => (prev ? { ...prev, needsFirstRunClaim: false } : prev));
      }
      await fetchDashboardData(data.token);
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (authMethod === 'firebase_google') {
      await signOut(auth).catch(() => {});
    }
    setAuthToken(null);
    setAuthMethod(null);
    setDashboard(null);
  };

  const filteredRegistrations = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();
    return dashboard.registrations.filter((r) => {
      if (statusFilter !== 'all' && r.paymentStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.mobile.includes(q) ||
        r.registrationCode.toLowerCase().includes(q) ||
        r.razorpayOrderId.toLowerCase().includes(q) ||
        r.razorpayPaymentId.toLowerCase().includes(q)
      );
    });
  }, [dashboard, searchQuery, statusFilter]);

  const handleExportCsv = async () => {
    if (!authToken) return;
    try {
      const resp = await fetch('/api/admin/registrations/export', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!resp.ok) return;
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `autoneural-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Exported registrations CSV.');
    } catch {
      showToast('Failed to export CSV.');
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken || !configDraft) return;
    setSavingAction(true);
    try {
      const resp = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(configDraft),
      });
      const data = await resp.json();
      if (!resp.ok) {
        showToast(data.error || 'Could not update webinar config.');
        return;
      }
      if (authMethod === 'firebase_google') {
        await saveWebinarConfigToFirestore(data.webinarConfig).catch(() => {});
      }
      onConfigUpdated(data.webinarConfig);
      setConfigDraft(data.webinarConfig);
      await fetchDashboardData(authToken);
      showToast('Webinar schedule, pricing & countdown updated.');
    } finally {
      setSavingAction(false);
    }
  };

  const handleSaveAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken || !accessDraft) return;
    setSavingAction(true);
    try {
      const resp = await fetch('/api/admin/access', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(accessDraft),
      });
      const data = await resp.json();
      if (!resp.ok) {
        showToast(data.error || 'Failed to update access settings.');
        return;
      }
      if (authMethod === 'firebase_google') {
        await saveWebinarAccessToFirestore(data.webinarAccess).catch(() => {});
      }
      setAccessDraft(data.webinarAccess);
      showToast('Webinar access links & communication settings saved.');
    } finally {
      setSavingAction(false);
    }
  };

  const handleSaveTrainer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken || !editingTrainer) return;
    setSavingAction(true);
    try {
      const resp = await fetch(`/api/admin/trainers/${encodeURIComponent(editingTrainer.id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(editingTrainer),
      });
      const data = await resp.json();
      if (!resp.ok) {
        showToast(data.error || 'Failed to update trainer.');
        return;
      }
      if (authMethod === 'firebase_google') {
        await saveTrainerToFirestore(data.trainer).catch(() => {});
      }
      await fetchDashboardData(authToken);
      if (dashboard) {
        const updatedList = dashboard.trainers.map((t) =>
          t.id === data.trainer.id ? data.trainer : t
        );
        onTrainersUpdated(updatedList);
      }
      setEditingTrainer(null);
      showToast(`Updated trainer profile for ${data.trainer.name}.`);
    } finally {
      setSavingAction(false);
    }
  };

  const handleSaveBonus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken || !editingBonus) return;
    setSavingAction(true);
    try {
      const resp = await fetch(`/api/admin/bonuses/${encodeURIComponent(editingBonus.id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(editingBonus),
      });
      const data = await resp.json();
      if (!resp.ok) {
        showToast(data.error || 'Failed to update bonus resource.');
        return;
      }
      if (authMethod === 'firebase_google') {
        await saveBonusToFirestore(data.bonus).catch(() => {});
      }
      await fetchDashboardData(authToken);
      if (dashboard) {
        const updatedList = dashboard.bonuses.map((b) =>
          b.id === data.bonus.id ? data.bonus : b
        );
        onBonusesUpdated(updatedList);
      }
      setEditingBonus(null);
      showToast(`Updated bonus resource: ${data.bonus.title}.`);
    } finally {
      setSavingAction(false);
    }
  };

  // --- Unauthenticated Gate ---
  if (!authToken || !dashboard) {
    return (
      <div className="min-h-screen bg-[#0B1020] text-white flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white text-[#151A2D] p-7 sm:p-8 border border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <img
              src={BRAND_LOGO_URL}
              alt="AutoNeural"
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain"
            />
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0B1020] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </button>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0066FF]">Protected Administration</p>
            <h1 className="text-2xl font-extrabold text-[#0B1020]">
              AutoNeural Admin Dashboard
            </h1>
            <p className="text-sm text-[#64748B]">
              Manage registrations, Razorpay transactions, countdown deadlines, next session date,
              trainers, and webinar access links.
            </p>
          </div>

          {authError && (
            <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              {authError}
            </div>
          )}

          {/* Primary Firebase Google Admin Auth */}
          <button
            type="button"
            disabled={authLoading}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1020] hover:bg-[#121A31] text-white font-semibold text-sm px-4 py-3 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Shield className="h-4 w-4 text-[#10B8C4]" aria-hidden="true" />
            <span>Sign in with Admin Google Account</span>
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-200" />
            <span className="mx-3 text-xs text-[#64748B]">or administrator passcode</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={handlePasscodeSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-passcode" className="block text-xs font-semibold text-[#151A2D] mb-1.5">
                {authStatusInfo?.needsFirstRunClaim
                  ? 'First-Run Setup: Create Administrator Password (min 8 chars)'
                  : 'Administrator Password'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                minLength={8}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder={
                  authStatusInfo?.needsFirstRunClaim
                    ? 'Set your initial admin password'
                    : 'Enter administrator password'
                }
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#151A2D] focus:outline-2 focus:outline-[#0066FF]"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm px-4 py-3 transition-colors cursor-pointer disabled:opacity-60"
            >
              {authLoading
                ? 'Verifying...'
                : authStatusInfo?.needsFirstRunClaim
                  ? 'Claim Admin Access & Open Dashboard'
                  : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'registrations', label: 'Registrations & Payments', icon: Users },
    { id: 'config', label: 'Schedule & Countdown', icon: Calendar },
    { id: 'content', label: 'Trainers & Bonuses', icon: Gift },
    { id: 'access', label: 'Access & Automation', icon: Link2 },
  ];

  const toLocalDateTimeInput = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    // Represent in IST (+05:30) for admin editing clarity
    const ist = new Date(d.getTime() + 5.5 * 60 * 60 * 1000);
    return ist.toISOString().slice(0, 16);
  };

  const fromIstLocalInput = (val: string) => {
    if (!val) return '';
    return new Date(`${val}:00+05:30`).toISOString();
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#0B1020] text-white flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-white/10">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center justify-between gap-3">
            <div className="rounded bg-white px-2.5 py-1.5">
              <img
                src={BRAND_LOGO_URL}
                alt="AutoNeural"
                referrerPolicy="no-referrer"
                className="h-6 w-auto object-contain"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#10B8C4]">Admin</span>
          </div>

          <nav aria-label="Admin navigation" className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0066FF] text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-3">
          <p className="text-xs text-slate-400 truncate">{dashboard.adminUser.email}</p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Public Landing Page</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 text-xs font-semibold text-rose-300 hover:text-rose-200 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#64748B] truncate">
              AutoNeural Institute of Technology /{' '}
              <span className="font-semibold text-[#0B1020]">
                {navItems.find((i) => i.id === activeTab)?.label}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void fetchDashboardData(authToken)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-[#151A2D] cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="lg:hidden rounded-lg bg-[#0B1020] text-white px-3 py-2 text-xs font-semibold cursor-pointer"
            >
              Landing Page
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl w-full">
          {toastMessage && (
            <div
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-medium text-[#64748B]">Total Registrations</p>
                  <p className="mt-2 font-mono text-3xl font-extrabold text-[#0B1020] tabular-nums">
                    {dashboard.stats.totalRegistrations}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-medium text-[#64748B]">Confirmed Paid Seats</p>
                  <p className="mt-2 font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
                    {dashboard.stats.confirmedCount}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-medium text-[#64748B]">Verified Revenue</p>
                  <p className="mt-2 font-mono text-3xl font-extrabold text-[#0066FF] tabular-nums">
                    ₹{dashboard.stats.totalRevenueInr.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-5">
                  <p className="text-xs font-medium text-[#64748B]">Payment Conversion</p>
                  <p className="mt-2 font-mono text-3xl font-extrabold text-[#0B1020] tabular-nums">
                    {dashboard.stats.conversionRatePct}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#0B1020]">Active Offer Snapshot</h2>
                  <dl className="grid grid-cols-2 gap-3 text-sm pt-1">
                    <div>
                      <dt className="text-xs text-[#64748B]">Promotional Price</dt>
                      <dd className="font-mono font-bold text-[#0B1020]">
                        ₹{dashboard.webinarConfig.offerPriceInr} (Orig. ₹
                        {dashboard.webinarConfig.originalPriceInr})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Offer Status</dt>
                      <dd className="font-semibold capitalize text-[#0B1020]">
                        {dashboard.webinarConfig.offerStatus}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Countdown Deadline</dt>
                      <dd className="text-xs font-mono text-[#151A2D]">
                        {formatIstDateTime(dashboard.webinarConfig.countdownDeadlineIso)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Next Session Date</dt>
                      <dd className="text-xs font-semibold text-[#151A2D]">
                        {dashboard.webinarConfig.nextSessionDate || 'Not set (Weekend recurring)'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#0B1020]">Transaction Breakdown</h2>
                  <div className="grid grid-cols-3 gap-3 pt-1 text-center">
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
                      <p className="font-mono text-xl font-bold text-emerald-800 tabular-nums">
                        {dashboard.stats.confirmedCount}
                      </p>
                      <p className="text-xs text-emerald-700">Confirmed</p>
                    </div>
                    <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
                      <p className="font-mono text-xl font-bold text-amber-800 tabular-nums">
                        {dashboard.stats.pendingCount}
                      </p>
                      <p className="text-xs text-amber-700">Pending</p>
                    </div>
                    <div className="rounded-lg bg-rose-50 border border-rose-200 p-3">
                      <p className="font-mono text-xl font-bold text-rose-800 tabular-nums">
                        {dashboard.stats.failedCount}
                      </p>
                      <p className="text-xs text-rose-700">Failed</p>
                    </div>
                  </div>
                  <p className="text-xs text-[#64748B] pt-1">
                    Gateway Mode:{' '}
                    <strong className="text-[#0B1020]">
                      {dashboard.paymentGatewayMode === 'razorpay_live'
                        ? 'Razorpay Live API'
                        : 'Razorpay Sandbox Test Mode (Add RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in Secrets for live payments)'}
                    </strong>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: REGISTRATIONS & PAYMENTS */}
          {activeTab === 'registrations' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, email, mobile, or order ID..."
                    aria-label="Search registrations"
                    className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#151A2D]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
                    {(['all', 'confirmed', 'pending', 'failed'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                          statusFilter === st
                            ? 'bg-[#0B1020] text-white'
                            : 'text-[#64748B] hover:text-[#0B1020]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 overflow-x-auto">
                {filteredRegistrations.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <p className="text-sm font-semibold text-[#0B1020]">
                      No registrations match the current filter.
                    </p>
                    <p className="text-xs text-[#64748B]">
                      New participant registrations and Razorpay transactions appear here immediately.
                    </p>
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-[#F5F7FB] text-xs font-semibold text-[#64748B]">
                        <th className="py-3 px-4">Code &amp; Participant</th>
                        <th className="py-3 px-4">Contact</th>
                        <th className="py-3 px-4">Profile</th>
                        <th className="py-3 px-4">Payment Status</th>
                        <th className="py-3 px-4">Order / Payment ID</th>
                        <th className="py-3 px-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRegistrations.map((reg) => (
                        <tr key={reg.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4">
                            <p className="font-semibold text-[#0B1020]">{reg.fullName}</p>
                            <p className="font-mono text-xs text-[#64748B] tabular-nums">
                              {reg.registrationCode}
                            </p>
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="text-xs text-[#151A2D]">{reg.email}</p>
                            <p className="font-mono text-xs text-[#64748B] tabular-nums">
                              +91 {reg.mobile}
                            </p>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className="inline-block rounded bg-[#0057FF]/10 text-[#0057FF] px-1.5 py-0.5 text-[11px] font-bold">
                                {reg.selectedSessionDay || 'Saturday'}
                              </span>
                              <span className="text-xs font-medium text-[#151A2D]">
                                {reg.currentStatus}
                              </span>
                            </div>
                            {reg.background && (
                              <p className="text-xs text-[#64748B] truncate max-w-[180px] mt-0.5">
                                {reg.background}
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`text-xs font-bold capitalize ${
                                reg.paymentStatus === 'confirmed'
                                  ? 'text-emerald-700'
                                  : reg.paymentStatus === 'failed'
                                    ? 'text-rose-700'
                                    : 'text-amber-700'
                              }`}
                            >
                              {reg.paymentStatus}
                            </span>
                            {reg.failureReason && (
                              <p className="text-[11px] text-rose-600 max-w-[200px] truncate">
                                {reg.failureReason}
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-[11px] text-[#64748B]">
                            <p>{reg.razorpayOrderId}</p>
                            {reg.razorpayPaymentId && (
                              <p className="text-[#151A2D]">{reg.razorpayPaymentId}</p>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono font-bold text-[#0B1020] tabular-nums">
                            ₹{reg.amountInr}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SCHEDULE, PRICING & COUNTDOWN */}
          {activeTab === 'config' && configDraft && (
            <form
              onSubmit={handleSaveConfig}
              className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-5 max-w-3xl"
            >
              <div>
                <h2 className="text-lg font-bold text-[#0B1020]">
                  Webinar Offer, Class Schedule &amp; Countdown Controls
                </h2>
                <p className="text-xs text-[#64748B]">
                  Updates apply immediately across the landing page and payment order creation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cfg-offer-price" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Promotional Offer Price (INR)
                  </label>
                  <input
                    id="cfg-offer-price"
                    type="number"
                    min={1}
                    max={100000}
                    value={configDraft.offerPriceInr}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, offerPriceInr: Number(e.target.value) })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-orig-price" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Original Crossed-Out Price (INR)
                  </label>
                  <input
                    id="cfg-orig-price"
                    type="number"
                    min={1}
                    max={500000}
                    value={configDraft.originalPriceInr}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, originalPriceInr: Number(e.target.value) })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-days" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Class Schedule Days
                  </label>
                  <input
                    id="cfg-days"
                    type="text"
                    value={configDraft.scheduleDays}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, scheduleDays: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-time" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Class Timing (IST)
                  </label>
                  <input
                    id="cfg-time"
                    type="text"
                    value={configDraft.scheduleTime}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, scheduleTime: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cfg-next-date" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Next Configured Session Date (Leave blank if not announced yet)
                  </label>
                  <input
                    id="cfg-next-date"
                    type="text"
                    placeholder="e.g., Saturday, 19 Dec 2026 · 3:00 PM IST"
                    value={configDraft.nextSessionDate}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, nextSessionDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-deadline" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Countdown Deadline (Asia/Kolkata IST)
                  </label>
                  <input
                    id="cfg-deadline"
                    type="datetime-local"
                    value={toLocalDateTimeInput(configDraft.countdownDeadlineIso)}
                    onChange={(e) => {
                      const iso = fromIstLocalInput(e.target.value);
                      if (iso) setConfigDraft({ ...configDraft, countdownDeadlineIso: iso });
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-status" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Offer Status
                  </label>
                  <select
                    id="cfg-status"
                    value={configDraft.offerStatus}
                    onChange={(e) =>
                      setConfigDraft({
                        ...configDraft,
                        offerStatus: e.target.value as OfferStatus,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  >
                    <option value="active">Active (Accepting Registrations)</option>
                    <option value="expired">Expired (Offer Window Ended)</option>
                    <option value="closed">Closed (Seats Full)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cfg-gst" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Tax / Pricing Disclosure Note
                  </label>
                  <input
                    id="cfg-gst"
                    type="text"
                    value={configDraft.gstNote}
                    onChange={(e) => setConfigDraft({ ...configDraft, gstNote: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cfg-expired-msg" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Expired / Closed Offer Message
                  </label>
                  <input
                    id="cfg-expired-msg"
                    type="text"
                    value={configDraft.expiredMessage}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, expiredMessage: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingAction}
                className="rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm px-6 py-3 cursor-pointer disabled:opacity-60"
              >
                {savingAction ? 'Saving Changes...' : 'Save Live Configuration'}
              </button>
            </form>
          )}

          {/* TAB 4: TRAINERS & BONUSES */}
          {activeTab === 'content' && (
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#0B1020]">Manage Trainer Profiles (6)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dashboard.trainers.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={t.imageUrl}
                          alt={t.name}
                          referrerPolicy="no-referrer"
                          className="h-11 w-11 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0B1020] truncate">{t.name}</p>
                          <p className="text-xs text-[#64748B] truncate">{t.headline}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingTrainer(t)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0B1020] hover:bg-slate-50 shrink-0 cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {editingTrainer && (
                <form
                  onSubmit={handleSaveTrainer}
                  className="rounded-xl bg-white border border-[#0066FF] p-6 space-y-4 max-w-2xl"
                >
                  <h3 className="text-base font-bold text-[#0B1020]">
                    Editing Trainer: {editingTrainer.name}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Headline</label>
                      <input
                        type="text"
                        value={editingTrainer.headline}
                        onChange={(e) =>
                          setEditingTrainer({ ...editingTrainer, headline: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Key Achievement</label>
                      <textarea
                        rows={2}
                        value={editingTrainer.keyAchievement}
                        onChange={(e) =>
                          setEditingTrainer({ ...editingTrainer, keyAchievement: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">LinkedIn URL</label>
                      <input
                        type="url"
                        value={editingTrainer.linkedinUrl}
                        onChange={(e) =>
                          setEditingTrainer({ ...editingTrainer, linkedinUrl: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={savingAction}
                      className="rounded-lg bg-[#0066FF] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
                    >
                      Save Trainer
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingTrainer(null)}
                      className="rounded-lg border border-slate-300 text-xs font-semibold px-4 py-2.5 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#0B1020]">Manage Bonus Resources (5)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dashboard.bonuses.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-semibold text-[#0066FF]">
                          {b.code}
                        </p>
                        <p className="text-sm font-bold text-[#0B1020] truncate">{b.title}</p>
                        <p className="text-xs text-[#64748B] truncate">{b.formatLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingBonus(b)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0B1020] hover:bg-slate-50 shrink-0 cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {editingBonus && (
                <form
                  onSubmit={handleSaveBonus}
                  className="rounded-xl bg-white border border-[#0066FF] p-6 space-y-4 max-w-2xl"
                >
                  <h3 className="text-base font-bold text-[#0B1020]">
                    Editing Bonus: {editingBonus.code}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Title</label>
                      <input
                        type="text"
                        value={editingBonus.title}
                        onChange={(e) =>
                          setEditingBonus({ ...editingBonus, title: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={editingBonus.description}
                        onChange={(e) =>
                          setEditingBonus({ ...editingBonus, description: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={savingAction}
                      className="rounded-lg bg-[#0066FF] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
                    >
                      Save Resource
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBonus(null)}
                      className="rounded-lg border border-slate-300 text-xs font-semibold px-4 py-2.5 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 5: WEBINAR ACCESS & COMMUNICATION AUTOMATION */}
          {activeTab === 'access' && accessDraft && (
            <form
              onSubmit={handleSaveAccess}
              className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7 space-y-5 max-w-3xl"
            >
              <div>
                <h2 className="text-lg font-bold text-[#0B1020]">
                  Webinar Access Delivery &amp; Post-Payment Automation
                </h2>
                <p className="text-xs text-[#64748B]">
                  These links and automated confirmation workflows are released strictly after
                  server-side Razorpay signature verification succeeds.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="acc-live" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Live Webinar Meeting Link
                  </label>
                  <input
                    id="acc-live"
                    type="url"
                    value={accessDraft.liveJoinUrl}
                    onChange={(e) =>
                      setAccessDraft({ ...accessDraft, liveJoinUrl: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="acc-wa" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    WhatsApp Cohort Updates Link
                  </label>
                  <input
                    id="acc-wa"
                    type="url"
                    value={accessDraft.whatsappCommunityUrl}
                    onChange={(e) =>
                      setAccessDraft({ ...accessDraft, whatsappCommunityUrl: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="acc-res" className="block text-xs font-semibold text-[#151A2D] mb-1">
                    Bonus Resource Vault URL
                  </label>
                  <input
                    id="acc-res"
                    type="url"
                    value={accessDraft.resourceVaultUrl}
                    onChange={(e) =>
                      setAccessDraft({ ...accessDraft, resourceVaultUrl: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accessDraft.emailAutomationEnabled}
                      onChange={(e) =>
                        setAccessDraft({
                          ...accessDraft,
                          emailAutomationEnabled: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#0066FF]"
                    />
                    <span className="text-xs font-semibold text-[#151A2D]">
                      Email Confirmation &amp; Receipt Dispatch
                    </span>
                  </label>

                  <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-3.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={accessDraft.whatsappAutomationEnabled}
                      onChange={(e) =>
                        setAccessDraft({
                          ...accessDraft,
                          whatsappAutomationEnabled: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#0066FF]"
                    />
                    <span className="text-xs font-semibold text-[#151A2D]">
                      WhatsApp Confirmation &amp; Reminders
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingAction}
                className="rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm px-6 py-3 cursor-pointer disabled:opacity-60"
              >
                {savingAction ? 'Saving...' : 'Save Access & Automation Settings'}
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
