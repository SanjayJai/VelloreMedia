'use client';

import type { PopupSettings } from '@/lib/popup-defaults';
import Image from 'next/image';
import { FormEvent, useCallback, useEffect, useState } from 'react';

interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  location: string;
  interestedServices: string[];
  packageName: string;
  message: string;
  sourceType: string;
  sourcePage: string;
  couponCode: string;
  status: string;
  adminNotes: string;
  emailSent: boolean;
  emailNote: string;
  createdAt: string;
}

interface VmAdminDashboardProps {
  initialAdminEmail: string | null;
}

const VmAdminDashboard = ({ initialAdminEmail }: VmAdminDashboardProps) => {
  const [adminEmail, setAdminEmail] = useState<string | null>(initialAdminEmail);
  const [loginEmail, setLoginEmail] = useState('SANJAY.DEV0110@GMAIL.COM');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const [storageMode, setStorageMode] = useState<'mongodb' | 'local' | null>(null);

  const [activeTab, setActiveTab] = useState<'enquiries' | 'popup'>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [popupSettings, setPopupSettings] = useState<PopupSettings>({
    enabled: true,
    badgeText: '',
    title: '',
    subtitle: '',
    imageUrl: '/images/velloremedia/hero-agency.jpg',
    discountLabel: '',
    couponCode: '',
    ctaText: '',
    delaySeconds: 6,
    showOnPages: 'all',
  });
  const [savingPopup, setSavingPopup] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [popupFeedback, setPopupFeedback] = useState('');

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [enqRes, popRes] = await Promise.all([
        fetch('/api/admin/enquiries'),
        fetch('/api/admin/popup-settings'),
      ]);
      if (enqRes.ok) {
        const enqData = (await enqRes.json()) as { enquiries?: EnquiryRecord[] };
        setEnquiries(enqData.enquiries ?? []);
      }
      if (popRes.ok) {
        const popData = (await popRes.json()) as { settings?: PopupSettings };
        if (popData.settings) {
          setPopupSettings(popData.settings);
        }
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (adminEmail) {
      void loadDashboardData();
    }
  }, [adminEmail, loadDashboardData]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; email?: string; mode?: 'mongodb' | 'local'; error?: string };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || 'Invalid credentials.');
        return;
      }
      if (data.mode) {
        setStorageMode(data.mode);
      }
      setAdminEmail(data.email || loginEmail);
    } catch {
      setLoginError('Unable to reach server.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAdminEmail(null);
    setEnquiries([]);
  };

  const handleStatusChange = async (id: string, status: string) => {
    setEnquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    await fetch('/api/admin/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
  };

  const handlePopupImageUpload = async (file: File | undefined) => {
    if (!file) {
      return;
    }
    setUploadingImage(true);
    setPopupFeedback('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload-popup-image', {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !data.ok || !data.url) {
        setPopupFeedback(data.error || 'Image upload failed.');
        return;
      }
      setPopupSettings((s) => ({ ...s, imageUrl: data.url! }));
      setPopupFeedback('Image uploaded! Click "Save Popup Settings" to publish it.');
    } catch {
      setPopupFeedback('Network error while uploading image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSavePopup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingPopup(true);
    setPopupFeedback('');
    try {
      const res = await fetch('/api/admin/popup-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(popupSettings),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setPopupFeedback(data.error || 'Failed to save settings.');
        return;
      }
      setPopupFeedback('Popup controller settings saved to MongoDB.');
    } catch {
      setPopupFeedback('Network error while saving settings.');
    } finally {
      setSavingPopup(false);
    }
  };

  if (!adminEmail) {
    return (
      <section className="flex min-h-[82vh] items-center justify-center px-4 py-28">
        <div className="dark:bg-background-8 w-full max-w-[440px] space-y-6 rounded-[24px] border border-black/10 bg-white p-8 shadow-xl dark:border-white/10">
          <div className="space-y-1 text-center">
            <span className="badge badge-primary-light">VelloreMedia Admin</span>
            <h1 className="text-heading-4">VM-Admin Sign In</h1>
            <p className="text-tagline-2 text-secondary/70 dark:text-accent/70">
              Sign in to manage client quotes, enquiries, coupons, and the site-wide popup controller.
            </p>
          </div>

          {loginError && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="vm-admin-email" className="text-tagline-3 font-medium">
                Admin Email
              </label>
              <input
                id="vm-admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="vm-admin-password" className="text-tagline-3 font-medium">
                Password
              </label>
              <input
                id="vm-admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="btn btn-primary btn-md hover:btn-secondary w-full disabled:opacity-60">
              {loggingIn ? 'Signing in...' : 'Sign In to VM-Admin'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const filteredEnquiries = enquiries.filter((item) => {
    const statusOk = filterStatus === 'all' || item.status === filterStatus;
    const q = searchQuery.trim().toLowerCase();
    const searchOk =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.couponCode.toLowerCase().includes(q) ||
      item.interestedServices.join(' ').toLowerCase().includes(q);
    return statusOk && searchOk;
  });

  const newCount = enquiries.filter((e) => e.status === 'new').length;
  const popupCount = enquiries.filter((e) => e.sourceType === 'popup-coupon').length;
  const emailSentCount = enquiries.filter((e) => e.emailSent).length;

  return (
    <section className="pt-28 pb-20">
      <div className="main-container space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="badge badge-green">VelloreMedia Backend Console</span>
            <h1 className="text-heading-3 mt-2">VM-Admin Dashboard</h1>
            <p className="text-tagline-2 text-secondary/70 dark:text-accent/70">
              Signed in as <strong>{adminEmail}</strong>
              {storageMode === 'local'
                ? ' · Local Preview Mode (add MONGODB_URI in .env.local for MongoDB Cloud)'
                : ''}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboardData()}
              className="btn btn-white dark:btn-transparent btn-sm">
              {loadingData ? 'Refreshing...' : 'Refresh'}
            </button>
            <button type="button" onClick={handleLogout} className="btn btn-secondary btn-sm">
              Logout
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: 'Total Enquiries & Quotes', value: enquiries.length },
            { label: 'New Leads (Pending 30m Call)', value: newCount },
            { label: 'Popup Coupon Claims', value: popupCount },
            { label: 'Coupon Emails Delivered', value: emailSentCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="dark:bg-background-8 rounded-2xl border border-black/5 bg-white p-5 shadow-xs dark:border-white/10">
              <p className="text-tagline-3 text-secondary/70 dark:text-accent/70">{stat.label}</p>
              <p className="text-heading-3 text-primary-500 mt-1 font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-3 border-b border-black/10 pb-3 dark:border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeTab === 'enquiries'
                ? 'bg-primary-500 text-white'
                : 'bg-background-2 dark:bg-background-8 text-secondary dark:text-accent'
            }`}>
            Client Enquiries &amp; Quotes ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('popup')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeTab === 'popup'
                ? 'bg-primary-500 text-white'
                : 'bg-background-2 dark:bg-background-8 text-secondary dark:text-accent'
            }`}>
            Every-Page Popup Controller
          </button>
        </div>

        {activeTab === 'enquiries' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, phone, coupon code, service..."
                className="border-stroke-3 dark:border-stroke-7 bg-white dark:bg-background-8 h-10 w-full max-w-[360px] rounded-full border px-4 text-sm outline-none"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border-stroke-3 dark:border-stroke-7 bg-white dark:bg-background-8 h-10 rounded-full border px-4 text-sm outline-none">
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="quoted">Quoted</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="dark:bg-background-8 overflow-x-auto rounded-2xl border border-black/5 bg-white shadow-xs dark:border-white/10">
              <table className="w-full min-w-[920px] text-left text-sm">
                <thead className="bg-background-2 dark:bg-background-9 border-b border-black/5 text-xs uppercase dark:border-white/10">
                  <tr>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Contact &amp; City</th>
                    <th className="px-4 py-3">Interested Services</th>
                    <th className="px-4 py-3">Coupon &amp; Source</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/10">
                  {filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center opacity-70">
                        No enquiries found yet.
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold">{row.name}</p>
                          {row.businessName && <p className="text-xs opacity-70">{row.businessName}</p>}
                          <p className="mt-1 text-[11px] opacity-60">
                            {row.createdAt ? new Date(row.createdAt).toLocaleString() : ''}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p>{row.phone}</p>
                          <p className="text-xs opacity-75">{row.email}</p>
                          <p className="text-xs opacity-65">{row.location}</p>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex max-w-[260px] flex-wrap gap-1">
                            {row.interestedServices.map((svc) => (
                              <span
                                key={svc}
                                className="bg-primary-500/10 text-primary-500 rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                                {svc}
                              </span>
                            ))}
                          </div>
                          {row.message && <p className="mt-1.5 max-w-[260px] text-xs opacity-75">{row.message}</p>}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="border-primary-500/40 bg-primary-500/10 text-primary-500 inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-semibold">
                            {row.couponCode}
                          </span>
                          <p className="mt-1 text-xs opacity-75">
                            {row.sourceType} · {row.sourcePage}
                          </p>
                          <p className="text-[11px] opacity-65">
                            Email: {row.emailSent ? 'Sent' : row.emailNote || 'Pending SMTP'}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <select
                            value={row.status}
                            onChange={(e) => void handleStatusChange(row.id, e.target.value)}
                            className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 rounded-full border px-3 py-1.5 text-xs font-medium outline-none">
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="quoted">Quoted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSavePopup}
            className="dark:bg-background-8 max-w-[760px] space-y-5 rounded-[24px] border border-black/5 bg-white p-6 shadow-xs sm:p-8 dark:border-white/10">
            <div className="flex items-center justify-between gap-4 border-b border-black/5 pb-4 dark:border-white/10">
              <div>
                <h2 className="text-heading-5">Global Every-Page Popup Controller</h2>
                <p className="text-tagline-3 opacity-75">
                  Control the coupon claim popup shown across Home, Services, Pricing, and District pages.
                </p>
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={popupSettings.enabled}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, enabled: e.target.checked }))}
                  className="size-4 accent-[#864ffe]"
                />
                <span>{popupSettings.enabled ? 'Popup Enabled' : 'Popup Disabled'}</span>
              </label>
            </div>

            {popupFeedback && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-200">
                {popupFeedback}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-tagline-3 font-medium">Badge Text</label>
                <input
                  type="text"
                  value={popupSettings.badgeText}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, badgeText: e.target.value }))}
                  className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-tagline-3 font-medium">Base Coupon Code</label>
                <input
                  type="text"
                  value={popupSettings.couponCode}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, couponCode: e.target.value.toUpperCase() }))}
                  className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 font-mono text-sm uppercase outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-tagline-3 font-medium">Popup Headline</label>
              <input
                type="text"
                value={popupSettings.title}
                onChange={(e) => setPopupSettings((s) => ({ ...s, title: e.target.value }))}
                className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-tagline-3 font-medium">Popup Description</label>
              <textarea
                rows={3}
                value={popupSettings.subtitle}
                onChange={(e) => setPopupSettings((s) => ({ ...s, subtitle: e.target.value }))}
                className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 w-full rounded-2xl border p-4 text-sm outline-none"
              />
            </div>

            <div className="space-y-3">
              <label className="text-tagline-3 font-medium">Popup Banner Image (Upload or URL)</label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="btn btn-white dark:btn-transparent btn-sm cursor-pointer">
                  <span>{uploadingImage ? 'Uploading...' : 'Upload Image File'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="sr-only"
                    disabled={uploadingImage}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      void handlePopupImageUpload(file);
                      e.target.value = '';
                    }}
                  />
                </label>
                <input
                  type="text"
                  value={popupSettings.imageUrl}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, imageUrl: e.target.value }))}
                  placeholder="/images/velloremedia/hero-agency.jpg"
                  className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-10 min-w-[240px] flex-1 rounded-full border px-4 text-sm outline-none"
                />
              </div>
              {popupSettings.imageUrl && (
                <div className="overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
                  <Image
                    src={popupSettings.imageUrl}
                    alt="Popup banner preview"
                    width={640}
                    height={240}
                    unoptimized
                    className="h-36 w-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Agency Banner', url: '/images/velloremedia/hero-agency.jpg' },
                  { label: 'Web Dev', url: '/velloremedia/services/website-development-velloremedia-tamil-nadu.jpg' },
                  { label: 'SEO Growth', url: '/velloremedia/services/seo-local-seo-velloremedia.webp' },
                  { label: 'No Image', url: '' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPopupSettings((s) => ({ ...s, imageUrl: preset.url }))}
                    className="border-stroke-3 dark:border-stroke-7 rounded-full border px-3 py-1 text-xs hover:border-[#864ffe]">
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="text-tagline-3 font-medium">Floating Pill Label</label>
                <input
                  type="text"
                  value={popupSettings.discountLabel}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, discountLabel: e.target.value }))}
                  className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-tagline-3 font-medium">Delay (Seconds)</label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={popupSettings.delaySeconds}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, delaySeconds: Number(e.target.value) }))}
                  className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-tagline-3 font-medium">Show On Pages</label>
                <select
                  value={popupSettings.showOnPages}
                  onChange={(e) =>
                    setPopupSettings((s) => ({
                      ...s,
                      showOnPages: e.target.value as 'all' | 'marketing' | 'home',
                    }))
                  }
                  className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none">
                  <option value="all">Every Page (All Public Pages)</option>
                  <option value="marketing">Home + Services + Pricing + District Pages</option>
                  <option value="home">Home Page Only</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-tagline-3 font-medium">Submit Button Text</label>
              <input
                type="text"
                value={popupSettings.ctaText}
                onChange={(e) => setPopupSettings((s) => ({ ...s, ctaText: e.target.value }))}
                className="border-stroke-3 dark:border-stroke-7 bg-background-1 dark:bg-background-6 h-11 w-full rounded-full border px-4 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={savingPopup}
              className="btn btn-primary btn-md hover:btn-secondary disabled:opacity-60">
              {savingPopup ? 'Saving...' : 'Save Popup Settings'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default VmAdminDashboard;
