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

interface StudentEnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  collegeName: string;
  department: string;
  city: string;
  projectTitle: string;
  category: string;
  teamType: string;
  requestType: string;
  bookingCode: string;
  status: string;
  emailSent: boolean;
  createdAt: string;
}

interface CatalogProjectRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  badge: string;
  degreeSuitability: string;
  individualPrice: string;
  groupPrice: string;
  techStack: string[];
  shortSummary: string;
  featured: boolean;
}

interface CertificateRecord {
  id: string;
  certificateCode: string;
  studentName: string;
  collegeName: string;
  projectTitle: string;
  type: string;
  issuedDate: string;
}

type AdminSection = 'overview' | 'agency' | 'students' | 'catalog' | 'certificates' | 'popup';

interface VmAdminDashboardProps {
  initialAdminEmail: string | null;
}

const SIDEBAR_ITEMS: { id: AdminSection; label: string; badge?: string }[] = [
  { id: 'overview', label: 'Unified Overview' },
  { id: 'agency', label: 'Agency Leads (velloremedia.in)' },
  { id: 'students', label: 'Student Projects (projects.*)' },
  { id: 'catalog', label: 'Project Catalog Manager' },
  { id: 'certificates', label: 'Offer Letters & Certificates' },
  { id: 'popup', label: 'Every-Page Popup Controller' },
];

const VmAdminDashboard = ({ initialAdminEmail }: VmAdminDashboardProps) => {
  const [adminEmail, setAdminEmail] = useState<string | null>(initialAdminEmail);
  const [loginEmail, setLoginEmail] = useState('SANJAY.DEV0110@GMAIL.COM');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [studentEnquiries, setStudentEnquiries] = useState<StudentEnquiryRecord[]>([]);
  const [catalogProjects, setCatalogProjects] = useState<CatalogProjectRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup settings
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

  // New catalog project form
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState('AI & Machine Learning');
  const [projDegree, setProjDegree] = useState('BE / BTech / MCA / BCA');
  const [projTechStack, setProjTechStack] = useState('Python, FastAPI, Next.js');
  const [projSummary, setProjSummary] = useState('');
  const [projFeedback, setProjFeedback] = useState('');

  // New certificate form
  const [certStudent, setCertStudent] = useState('');
  const [certCollege, setCertCollege] = useState('');
  const [certProject, setCertProject] = useState('');
  const [certType, setCertType] = useState('Internship Offer Letter & Completion Certificate');
  const [certFeedback, setCertFeedback] = useState('');

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [enqRes, popRes, stuRes, catRes, certRes] = await Promise.all([
        fetch('/api/admin/enquiries'),
        fetch('/api/admin/popup-settings'),
        fetch('/api/admin/student-enquiries'),
        fetch('/api/admin/projects'),
        fetch('/api/admin/certificates'),
      ]);
      if (enqRes.ok) {
        const d = (await enqRes.json()) as { enquiries?: EnquiryRecord[] };
        setEnquiries(d.enquiries ?? []);
      }
      if (popRes.ok) {
        const d = (await popRes.json()) as { settings?: PopupSettings };
        if (d.settings) {
          setPopupSettings(d.settings);
        }
      }
      if (stuRes.ok) {
        const d = (await stuRes.json()) as { studentEnquiries?: StudentEnquiryRecord[] };
        setStudentEnquiries(d.studentEnquiries ?? []);
      }
      if (catRes.ok) {
        const d = (await catRes.json()) as { projects?: CatalogProjectRecord[] };
        setCatalogProjects(d.projects ?? []);
      }
      if (certRes.ok) {
        const d = (await certRes.json()) as { certificates?: CertificateRecord[] };
        setCertificates(d.certificates ?? []);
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
      const data = (await res.json()) as { ok?: boolean; email?: string; error?: string };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || 'Invalid credentials.');
        return;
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
  };

  const handleAgencyStatus = async (id: string, status: string) => {
    setEnquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    await fetch('/api/admin/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
  };

  const handleStudentStatus = async (id: string, status: string) => {
    setStudentEnquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    await fetch('/api/admin/student-enquiries', {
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
      const res = await fetch('/api/admin/upload-popup-image', { method: 'POST', body: formData });
      const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !data.ok || !data.url) {
        setPopupFeedback(data.error || 'Upload failed.');
        return;
      }
      setPopupSettings((s) => ({ ...s, imageUrl: data.url! }));
      setPopupFeedback('Image uploaded! Click Save Popup Settings to publish.');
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
      setPopupFeedback(res.ok && data.ok ? 'Popup settings saved to MongoDB.' : data.error || 'Save failed.');
    } finally {
      setSavingPopup(false);
    }
  };

  const handleAddProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProjFeedback('');
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: projTitle,
        category: projCategory,
        degreeSuitability: projDegree,
        techStack: projTechStack,
        shortSummary: projSummary,
        featured: true,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (res.ok && data.ok) {
      setProjTitle('');
      setProjSummary('');
      setProjFeedback('Project added to MongoDB catalog.');
      void loadDashboardData();
    } else {
      setProjFeedback(data.error || 'Could not add project.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setCatalogProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleIssueCertificate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCertFeedback('');
    const res = await fetch('/api/admin/certificates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentName: certStudent,
        collegeName: certCollege,
        projectTitle: certProject,
        type: certType,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; certificateCode?: string; error?: string };
    if (res.ok && data.ok) {
      setCertStudent('');
      setCertCollege('');
      setCertProject('');
      setCertFeedback(`Issued Certificate ID: ${data.certificateCode}`);
      void loadDashboardData();
    } else {
      setCertFeedback(data.error || 'Could not issue certificate.');
    }
  };

  if (!adminEmail) {
    return (
      <section className="flex min-h-[82vh] items-center justify-center px-4 py-28">
        <div className="dark:bg-background-8 w-full max-w-[440px] space-y-6 rounded-[24px] border border-black/10 bg-white p-8 shadow-xl dark:border-white/10">
          <div className="space-y-1 text-center">
            <span className="badge badge-primary-light">VelloreMedia Unified Admin</span>
            <h1 className="text-heading-4">VM-Admin Sign In</h1>
            <p className="text-tagline-2 text-secondary/70 dark:text-accent/70">
              Manage velloremedia.in &amp; projects.velloremedia.in in one dashboard.
            </p>
          </div>

          {loginError && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-700">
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

  const filteredAgency = enquiries.filter((item) => {
    const statusOk = filterStatus === 'all' || item.status === filterStatus;
    const q = searchQuery.trim().toLowerCase();
    const searchOk =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.couponCode.toLowerCase().includes(q);
    return statusOk && searchOk;
  });

  return (
    <div className="min-h-screen pt-20">
      {/* Admin Top Header */}
      <header className="dark:bg-background-8 border-b border-black/10 bg-white px-6 py-4 dark:border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="bg-primary-500 rounded-lg px-2.5 py-1 text-xs font-bold text-white">VM-ADMIN</span>
            <div>
              <h1 className="text-base font-bold">VelloreMedia Unified Control Center</h1>
              <p className="text-xs opacity-65">
                Signed in as <strong>{adminEmail}</strong> · Controlling velloremedia.in &amp; projects.velloremedia.in
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboardData()}
              className="btn btn-white dark:btn-transparent btn-sm">
              {loadingData ? 'Syncing...' : 'Sync MongoDB'}
            </button>
            <button type="button" onClick={handleLogout} className="btn btn-secondary btn-sm">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Sidebar + Content Layout */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="dark:bg-background-8 sticky top-24 space-y-1.5 rounded-2xl border border-black/5 bg-white p-3 shadow-xs dark:border-white/10">
            <p className="px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase opacity-55">
              Admin Modules
            </p>
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                  activeSection === item.id
                    ? 'bg-primary-500 text-white shadow-xs'
                    : 'hover:bg-background-2 dark:hover:bg-background-9'
                }`}>
                <span>{item.label}</span>
                {item.id === 'agency' && <span className="text-xs opacity-80">{enquiries.length}</span>}
                {item.id === 'students' && <span className="text-xs opacity-80">{studentEnquiries.length}</span>}
                {item.id === 'certificates' && <span className="text-xs opacity-80">{certificates.length}</span>}
              </button>
            ))}
          </nav>
        </aside>

        {/* Right Panel */}
        <div className="space-y-6 lg:col-span-9">
          {activeSection === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  { label: 'Agency Leads (velloremedia.in)', value: enquiries.length },
                  { label: 'Student Leads (projects.*)', value: studentEnquiries.length },
                  { label: 'Custom Catalog Projects', value: catalogProjects.length },
                  { label: 'Issued Certificates', value: certificates.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="dark:bg-background-8 rounded-2xl border border-black/5 bg-white p-5 shadow-xs dark:border-white/10">
                    <p className="text-xs opacity-70">{stat.label}</p>
                    <p className="text-heading-3 text-primary-500 mt-1 font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="dark:bg-background-8 space-y-3 rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10">
                  <h2 className="text-base font-bold">Recent Agency Enquiries</h2>
                  {enquiries.slice(0, 5).map((e) => (
                    <div key={e.id} className="flex items-center justify-between border-b border-black/5 pb-2 text-xs dark:border-white/10">
                      <div>
                        <p className="font-semibold">{e.name} · {e.phone}</p>
                        <p className="opacity-65">{e.interestedServices.join(', ')}</p>
                      </div>
                      <span className="rounded-full bg-[#864ffe]/10 px-2.5 py-0.5 font-semibold text-[#864ffe]">
                        {e.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="dark:bg-background-8 space-y-3 rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10">
                  <h2 className="text-base font-bold">Recent Student Project Requests</h2>
                  {studentEnquiries.slice(0, 5).map((s) => (
                    <div key={s.id} className="flex items-center justify-between border-b border-black/5 pb-2 text-xs dark:border-white/10">
                      <div>
                        <p className="font-semibold">{s.name} · {s.collegeName}</p>
                        <p className="opacity-65">{s.projectTitle}</p>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-700">
                        {s.teamType}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'agency' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, phone, coupon..."
                  className="border-stroke-3 dark:border-stroke-7 dark:bg-background-8 h-10 w-full max-w-[340px] rounded-full border bg-white px-4 text-sm outline-none"
                />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="border-stroke-3 dark:border-stroke-7 dark:bg-background-8 h-10 rounded-full border bg-white px-4 text-sm outline-none">
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="quoted">Quoted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="dark:bg-background-8 overflow-x-auto rounded-2xl border border-black/5 bg-white shadow-xs dark:border-white/10">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead className="bg-background-2 dark:bg-background-9 border-b border-black/5 text-xs uppercase dark:border-white/10">
                    <tr>
                      <th className="px-4 py-3">Client</th>
                      <th className="px-4 py-3">Contact</th>
                      <th className="px-4 py-3">Services</th>
                      <th className="px-4 py-3">Coupon</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 dark:divide-white/10">
                    {filteredAgency.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="px-4 py-3">
                          <p className="font-semibold">{row.name}</p>
                          <p className="text-xs opacity-65">{row.location}</p>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <p>{row.phone}</p>
                          <p className="opacity-75">{row.email}</p>
                        </td>
                        <td className="px-4 py-3 text-xs">{row.interestedServices.join(', ')}</td>
                        <td className="px-4 py-3 font-mono text-xs">{row.couponCode}</td>
                        <td className="px-4 py-3">
                          <select
                            value={row.status}
                            onChange={(e) => void handleAgencyStatus(row.id, e.target.value)}
                            className="border-stroke-3 dark:border-stroke-7 dark:bg-background-6 rounded-full border px-3 py-1 text-xs">
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="quoted">Quoted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'students' && (
            <div className="dark:bg-background-8 overflow-x-auto rounded-2xl border border-black/5 bg-white shadow-xs dark:border-white/10">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="bg-background-2 dark:bg-background-9 border-b border-black/5 text-xs uppercase dark:border-white/10">
                  <tr>
                    <th className="px-4 py-3">Student &amp; College</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Project &amp; Plan</th>
                    <th className="px-4 py-3">Ref Code</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/10">
                  {studentEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center opacity-70">
                        No student project requests yet.
                      </td>
                    </tr>
                  ) : (
                    studentEnquiries.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="px-4 py-3">
                          <p className="font-semibold">{row.name}</p>
                          <p className="text-xs opacity-75">{row.collegeName} ({row.department})</p>
                          <p className="text-[11px] opacity-60">{row.city}</p>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <p>{row.phone}</p>
                          <p className="opacity-75">{row.email}</p>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <p className="font-semibold">{row.projectTitle}</p>
                          <p className="opacity-75">{row.category} · {row.teamType === 'group' ? 'Group ₹5,999+' : 'Individual ₹2,999+'}</p>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs">{row.bookingCode}</td>
                        <td className="px-4 py-3">
                          <select
                            value={row.status}
                            onChange={(e) => void handleStudentStatus(row.id, e.target.value)}
                            className="border-stroke-3 dark:border-stroke-7 dark:bg-background-6 rounded-full border px-3 py-1 text-xs">
                            <option value="new">New</option>
                            <option value="abstract-sent">Abstract Sent</option>
                            <option value="offer-letter-issued">Offer Letter Issued</option>
                            <option value="completed">Completed + Certificate</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === 'catalog' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProject}
                className="dark:bg-background-8 space-y-4 rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10">
                <h2 className="text-base font-bold">Add Project to Student Catalog (projects.velloremedia.in)</h2>
                {projFeedback && <p className="text-xs font-semibold text-emerald-600">{projFeedback}</p>}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    placeholder="Project Title *"
                    className="border-stroke-3 dark:border-stroke-7 h-10 rounded-full border px-4 text-sm outline-none"
                  />
                  <select
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    className="border-stroke-3 dark:border-stroke-7 dark:bg-background-6 h-10 rounded-full border px-4 text-sm outline-none">
                    <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                    <option value="Robotics & IoT">Robotics &amp; IoT</option>
                    <option value="Java & Spring Boot">Java &amp; Spring Boot</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile Apps">Mobile Apps</option>
                    <option value="Data Science & Analytics">Data Science &amp; Analytics</option>
                    <option value="Cybersecurity & Blockchain">Cybersecurity &amp; Blockchain</option>
                    <option value="Cloud Computing & DevOps">Cloud Computing &amp; DevOps</option>
                    <option value="PHP & Laravel">PHP &amp; Laravel</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={projDegree}
                    onChange={(e) => setProjDegree(e.target.value)}
                    placeholder="Degrees (e.g. BE CSE / MCA)"
                    className="border-stroke-3 dark:border-stroke-7 h-10 rounded-full border px-4 text-sm outline-none"
                  />
                  <input
                    type="text"
                    value={projTechStack}
                    onChange={(e) => setProjTechStack(e.target.value)}
                    placeholder="Tech Stack (comma separated)"
                    className="border-stroke-3 dark:border-stroke-7 h-10 rounded-full border px-4 text-sm outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  value={projSummary}
                  onChange={(e) => setProjSummary(e.target.value)}
                  placeholder="Short Project Summary / Abstract *"
                  className="border-stroke-3 dark:border-stroke-7 w-full rounded-2xl border p-3 text-sm outline-none"
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Publish Project to Catalog
                </button>
              </form>

              <div className="dark:bg-background-8 space-y-2 rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10">
                <h3 className="text-sm font-bold">Custom MongoDB Projects ({catalogProjects.length})</h3>
                {catalogProjects.map((p) => (
                  <div key={p.id} className="flex items-center justify-between border-b border-black/5 py-2 text-sm dark:border-white/10">
                    <div>
                      <p className="font-semibold">{p.title}</p>
                      <p className="text-xs opacity-65">{p.category} · {p.individualPrice} / {p.groupPrice}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteProject(p.id)}
                      className="text-xs font-semibold text-rose-600 hover:underline">
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'certificates' && (
            <div className="space-y-6">
              <form
                onSubmit={handleIssueCertificate}
                className="dark:bg-background-8 space-y-4 rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10">
                <h2 className="text-base font-bold">Issue Verifiable Offer Letter / Completion Certificate ID</h2>
                {certFeedback && <p className="text-xs font-semibold text-emerald-600">{certFeedback}</p>}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={certStudent}
                    onChange={(e) => setCertStudent(e.target.value)}
                    placeholder="Student Full Name *"
                    className="border-stroke-3 dark:border-stroke-7 h-10 rounded-full border px-4 text-sm outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={certCollege}
                    onChange={(e) => setCertCollege(e.target.value)}
                    placeholder="College Name *"
                    className="border-stroke-3 dark:border-stroke-7 h-10 rounded-full border px-4 text-sm outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={certProject}
                    onChange={(e) => setCertProject(e.target.value)}
                    placeholder="Project Title *"
                    className="border-stroke-3 dark:border-stroke-7 h-10 rounded-full border px-4 text-sm outline-none"
                  />
                  <select
                    value={certType}
                    onChange={(e) => setCertType(e.target.value)}
                    className="border-stroke-3 dark:border-stroke-7 dark:bg-background-6 h-10 rounded-full border px-4 text-sm outline-none">
                    <option value="Internship Offer Letter & Completion Certificate">Offer Letter + Completion Certificate</option>
                    <option value="Internship Offer Letter">Internship Offer Letter Only</option>
                    <option value="Internship Completion Certificate">Completion Certificate Only</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  Generate &amp; Register Certificate ID
                </button>
              </form>

              <div className="dark:bg-background-8 space-y-2 rounded-2xl border border-black/5 bg-white p-6 dark:border-white/10">
                <h3 className="text-sm font-bold">Issued Certificates ({certificates.length})</h3>
                {certificates.map((c) => (
                  <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 py-2 text-xs dark:border-white/10">
                    <div>
                      <p className="font-mono font-bold text-[#864ffe]">{c.certificateCode}</p>
                      <p className="font-semibold">{c.studentName} · {c.collegeName}</p>
                      <p className="opacity-65">{c.projectTitle}</p>
                    </div>
                    <span className="opacity-70">{c.issuedDate}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'popup' && (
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
                  <span>{popupSettings.enabled ? 'Enabled' : 'Disabled'}</span>
                </label>
              </div>

              {popupFeedback && (
                <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
                  {popupFeedback}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={popupSettings.badgeText}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, badgeText: e.target.value }))}
                  placeholder="Badge Text"
                  className="border-stroke-3 dark:border-stroke-7 h-11 rounded-full border px-4 text-sm outline-none"
                />
                <input
                  type="text"
                  value={popupSettings.couponCode}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, couponCode: e.target.value.toUpperCase() }))}
                  placeholder="Coupon Code"
                  className="border-stroke-3 dark:border-stroke-7 h-11 rounded-full border px-4 font-mono text-sm uppercase outline-none"
                />
              </div>

              <input
                type="text"
                value={popupSettings.title}
                onChange={(e) => setPopupSettings((s) => ({ ...s, title: e.target.value }))}
                placeholder="Popup Headline"
                className="border-stroke-3 dark:border-stroke-7 h-11 w-full rounded-full border px-4 text-sm outline-none"
              />

              <textarea
                rows={3}
                value={popupSettings.subtitle}
                onChange={(e) => setPopupSettings((s) => ({ ...s, subtitle: e.target.value }))}
                placeholder="Popup Description"
                className="border-stroke-3 dark:border-stroke-7 w-full rounded-2xl border p-4 text-sm outline-none"
              />

              <div className="space-y-3">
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
                    className="border-stroke-3 dark:border-stroke-7 h-10 min-w-[240px] flex-1 rounded-full border px-4 text-sm outline-none"
                  />
                </div>
                {popupSettings.imageUrl && (
                  <div className="overflow-hidden rounded-xl border border-black/10">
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
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  value={popupSettings.discountLabel}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, discountLabel: e.target.value }))}
                  placeholder="Floating Pill Label"
                  className="border-stroke-3 dark:border-stroke-7 h-11 rounded-full border px-4 text-sm outline-none"
                />
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={popupSettings.delaySeconds}
                  onChange={(e) => setPopupSettings((s) => ({ ...s, delaySeconds: Number(e.target.value) }))}
                  className="border-stroke-3 dark:border-stroke-7 h-11 rounded-full border px-4 text-sm outline-none"
                />
                <select
                  value={popupSettings.showOnPages}
                  onChange={(e) =>
                    setPopupSettings((s) => ({
                      ...s,
                      showOnPages: e.target.value as 'all' | 'marketing' | 'home',
                    }))
                  }
                  className="border-stroke-3 dark:border-stroke-7 dark:bg-background-6 h-11 rounded-full border px-4 text-sm outline-none">
                  <option value="all">Every Page</option>
                  <option value="marketing">Marketing &amp; Service Pages</option>
                  <option value="home">Home Page Only</option>
                </select>
              </div>

              <button type="submit" disabled={savingPopup} className="btn btn-primary btn-md hover:btn-secondary">
                {savingPopup ? 'Saving...' : 'Save Popup Settings'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default VmAdminDashboard;
