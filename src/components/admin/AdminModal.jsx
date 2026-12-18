import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Lock,
  KeyRound,
  LayoutDashboard,
  Users,
  Briefcase,
  Layers,
  Star,
  HelpCircle,
  BookOpen,
  Settings as SettingsIcon,
  ShieldCheck,
  ShieldAlert,
  CheckSquare,
  LogOut,
  ArrowLeft,
  Home,
  Loader,
  AlertTriangle,
} from 'lucide-react';
import NexvoraLogo from '../NexvoraLogo';
import { NEXVORA_BRAND } from '../../config/nexvoraBrand';
import { adminStore } from '../../utils/adminStore';
import { isFirebaseConfigured } from '../../firebase';
import {
  loginAdmin,
  logoutAdmin,
  clearAuthSession,
  subscribeToAuthState,
  verifyAdminAuthorization,
  subscribeToUserProfile,
  subscribeToLeads,
  subscribeToProjects,
  subscribeToServices,
  subscribeToFaqs,
  subscribeToReviews,
  subscribeToCareers,
  subscribeToBlogPosts,
  subscribeToSettings,
  subscribeToAuditLogs,
} from '../../firebaseStore';

import DashboardView from './modules/DashboardView';
import LeadsView from './modules/LeadsView';
import ProjectsView from './modules/ProjectsView';
import ServicesView from './modules/ServicesView';
import FaqsView from './modules/FaqsView';
import TestimonialsView from './modules/TestimonialsView';
import CareersBlogSettingsView from './modules/CareersBlogSettingsView';
import ChecklistView from './modules/ChecklistView';

/**
 * Authenticated Admin Workspace.
 * Mounted ONLY when AdminModal is open AND Firebase Auth + Firestore users/{uid}
 * verification have succeeded (role === 'admin' && status === 'Active').
 */
function AdminWorkspace({ adminUser, theme, onToggleTheme, onClose, onLogout, onRevoked, cleanupRef }) {
  const [firestoreLeads, setFirestoreLeads] = useState([]);
  const [firestoreProjects, setFirestoreProjects] = useState([]);
  const [firestoreServices, setFirestoreServices] = useState([]);
  const [firestoreFaqs, setFirestoreFaqs] = useState([]);
  const [firestoreTestimonials, setFirestoreTestimonials] = useState([]);
  const [firestoreCareers, setFirestoreCareers] = useState([]);
  const [firestoreBlogs, setFirestoreBlogs] = useState([]);
  const [firestoreSettings, setFirestoreSettings] = useState(null);
  const [firestoreAuditLogs, setFirestoreAuditLogs] = useState([]);
  const [collectionErrors, setCollectionErrors] = useState({});
  const [loadedCollections, setLoadedCollections] = useState({});
  const [, setStoreVersion] = useState(0);

  const [currentTab, setCurrentTab] = useState('dashboard');

  useEffect(() => {
    const handleUpdate = () => setStoreVersion((v) => v + 1);
    window.addEventListener('nexvora_store_update', handleUpdate);
    return () => window.removeEventListener('nexvora_store_update', handleUpdate);
  }, []);

  // Subscribe to shared Firestore collections + Nexvora settings ONLY while verified workspace is mounted
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;

    let disposed = false;

    const markLoaded = (collectionName) => {
      if (disposed) return;
      setLoadedCollections((prev) => ({ ...prev, [collectionName]: true }));
      setCollectionErrors((prev) => {
        if (!prev[collectionName]) return prev;
        const next = { ...prev };
        delete next[collectionName];
        return next;
      });
    };

    const handleListenerError = (collectionName) => (err) => {
      if (disposed) return;
      const msg =
        err?.code === 'permission-denied'
          ? `Read permission denied on "${collectionName}". Verify deployed Firestore Security Rules allow verified administrators.`
          : `Listener error on "${collectionName}": ${err?.message || 'Unknown error'}`;
      setCollectionErrors((prev) => ({ ...prev, [collectionName]: msg }));
    };

    const unsubscribers = [
      subscribeToLeads((d) => { setFirestoreLeads(d); markLoaded('leads'); }, handleListenerError('leads')),
      subscribeToProjects((d) => { setFirestoreProjects(d); markLoaded('projects'); }, handleListenerError('projects')),
      subscribeToServices((d) => { setFirestoreServices(d); markLoaded('services'); }, handleListenerError('services')),
      subscribeToFaqs((d) => { setFirestoreFaqs(d); markLoaded('faqs'); }, handleListenerError('faqs')),
      subscribeToReviews((d) => { setFirestoreTestimonials(d); markLoaded('clientReviews'); }, handleListenerError('clientReviews')),
      subscribeToCareers((d) => { setFirestoreCareers(d); markLoaded('careers'); }, handleListenerError('careers')),
      subscribeToBlogPosts((d) => { setFirestoreBlogs(d); markLoaded('blogPosts'); }, handleListenerError('blogPosts')),
      subscribeToSettings((d) => { setFirestoreSettings(d); markLoaded('companySettings'); }, handleListenerError('companySettings')),
      subscribeToAuditLogs((d) => { setFirestoreAuditLogs(d); markLoaded('auditLogs'); }, handleListenerError('auditLogs')),
      subscribeToUserProfile(
        adminUser.uid,
        (profile) => {
          if (disposed) return;
          if (!profile || profile.role !== 'admin') {
            onRevoked('unauthorized', 'Administrator privileges were revoked for this account.');
          } else if (profile.status !== 'Active') {
            onRevoked('disabled', 'Your administrator account has been disabled.');
          }
        },
        (err) => {
          if (disposed) return;
          if (err?.code === 'permission-denied') {
            onRevoked('unauthorized', 'Administrator profile access denied.');
          }
        }
      ),
    ];

    const teardown = () => {
      disposed = true;
      unsubscribers.forEach((u) => {
        try {
          u();
        } catch (_) {
          // Ignore already-closed listener cleanup
        }
      });
    };

    if (cleanupRef) {
      cleanupRef.current = teardown;
    }

    return () => {
      if (cleanupRef && cleanupRef.current === teardown) {
        cleanupRef.current = null;
      }
      teardown();
    };
  }, [adminUser.uid, cleanupRef, onRevoked]);

  const leads = isFirebaseConfigured ? firestoreLeads : adminStore.getLeads();
  const projects = isFirebaseConfigured ? firestoreProjects : adminStore.getProjects();
  const services = isFirebaseConfigured ? firestoreServices : adminStore.getServices();
  const faqs = isFirebaseConfigured ? firestoreFaqs : adminStore.getFaqs();
  const testimonials = isFirebaseConfigured ? firestoreTestimonials : adminStore.getTestimonials();
  const careers = isFirebaseConfigured ? firestoreCareers : adminStore.getCareers();
  const blogs = isFirebaseConfigured ? firestoreBlogs : adminStore.getBlogs();
  const settings = isFirebaseConfigured ? (firestoreSettings || {}) : adminStore.getSettings();
  const auditLogs = isFirebaseConfigured ? firestoreAuditLogs : adminStore.getAuditLogs();

  const activeErrorMessages = Object.values(collectionErrors);
  const hasAnyLoaded = !isFirebaseConfigured || Object.keys(loadedCollections).length > 0;
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;

  const navGroups = [
    {
      group: 'Analytics & Pipeline',
      items: [
        { id: 'dashboard', label: 'Executive Overview', icon: <LayoutDashboard size={17} /> },
        {
          id: 'leads',
          label: 'Leads CRM',
          icon: <Users size={17} />,
          badge: newLeadsCount > 0 ? `${newLeadsCount} New` : null,
          badgeColor: '#2996FF',
        },
        { id: 'checklist', label: 'Migration Checklist', icon: <CheckSquare size={17} /> },
      ],
    },
    {
      group: 'Content & Portfolio',
      items: [
        { id: 'projects', label: 'Solution Blueprints', icon: <Briefcase size={17} />, badge: projects.length },
        { id: 'services', label: 'Services Manager', icon: <Layers size={17} />, badge: services.length },
        { id: 'testimonials', label: 'Client Reviews', icon: <Star size={17} /> },
        { id: 'faqs', label: 'FAQs Manager', icon: <HelpCircle size={17} /> },
      ],
    },
    {
      group: 'Growth & System',
      items: [
        { id: 'careers', label: 'Careers & Internships', icon: <Briefcase size={17} /> },
        { id: 'blog', label: 'Blog / Insights', icon: <BookOpen size={17} /> },
        { id: 'settings', label: 'Nexvora Settings', icon: <SettingsIcon size={17} /> },
        { id: 'audit', label: 'Audit Trail', icon: <ShieldCheck size={17} /> },
      ],
    },
  ];

  return (
    <>
      <header
        style={{
          height: '64px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          background: 'var(--bg-surface)',
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <NexvoraLogo size={34} theme={theme} />
          <div style={{ height: '20px', width: '1px', background: 'var(--border-subtle)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Admin Console
            </span>
            <span className="badge badge-brand" style={{ fontSize: '9.5px', padding: '2px 8px' }}>
              TECH INDIA
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              padding: '5px 12px',
              borderRadius: '20px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.28)',
              fontSize: '0.78rem',
              color: '#10B981',
              fontWeight: 600,
            }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981' }} />
            {adminUser?.email}
          </div>

          <button type="button" onClick={onLogout} className="btn btn-sm btn-secondary" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
            <LogOut size={14} /> Logout
          </button>

          <button type="button" onClick={onClose} className="btn btn-sm btn-primary" style={{ padding: '7px 14px', fontSize: '0.8rem' }}>
            <Home size={14} /> View Live Site
          </button>
        </div>
      </header>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }} className="admin-workspace-container">
        <aside
          className="admin-sidebar"
          style={{
            width: '256px',
            flexShrink: 0,
            borderRight: '1px solid var(--border-subtle)',
            background: 'var(--bg-surface)',
            padding: '16px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            overflowY: 'auto',
          }}
        >
          {navGroups.map((grp, gIdx) => (
            <div key={gIdx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '4px 10px' }}>
                {grp.group}
              </div>

              {grp.items.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setCurrentTab(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: isActive ? 'rgba(41, 150, 255, 0.16)' : 'transparent',
                      color: isActive ? 'var(--brand-primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {item.icon}
                      <span>{item.label}</span>
                    </div>

                    {item.badge !== undefined && item.badge !== null && (
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '10px',
                          background: item.badgeColor || 'rgba(255, 255, 255, 0.10)',
                          color: '#FFFFFF',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </aside>

        <main style={{ flex: 1, padding: '24px 32px', overflowY: 'auto', background: 'var(--bg-canvas)' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {!isFirebaseConfigured && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: 'rgba(245, 158, 11, 0.10)',
                  border: '1px solid rgba(245, 158, 11, 0.32)',
                  fontSize: '0.82rem',
                  color: 'var(--text-primary)',
                }}
              >
                <AlertTriangle size={18} color="#F59E0B" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Local Development Fallback:</strong> Firebase is disabled (`VITE_FIREBASE_ENABLED=false`), so CMS operations are running against local storage (`nexvora_*`).
                </div>
              </div>
            )}

            {activeErrorMessages.length > 0 && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#FCA5A5',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                }}
              >
                <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Firestore Sync Error:</strong>
                  <ul style={{ margin: '4px 0 0 16px', padding: 0 }}>
                    {activeErrorMessages.map((msg, i) => (
                      <li key={i}>{msg}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {!hasAnyLoaded && activeErrorMessages.length === 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px 16px', borderRadius: '10px', background: 'var(--bg-surface-elevated)', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Syncing shared Firestore workspace...
              </div>
            )}

            {currentTab === 'dashboard' && (
              <DashboardView
                leads={leads}
                projects={projects}
                services={services}
                auditLogs={auditLogs}
                onNavigate={(tab) => setCurrentTab(tab)}
              />
            )}

            {currentTab === 'leads' && <LeadsView leads={leads} />}
            {currentTab === 'checklist' && <ChecklistView />}
            {currentTab === 'projects' && <ProjectsView projects={projects} />}
            {currentTab === 'services' && <ServicesView services={services} />}
            {currentTab === 'testimonials' && <TestimonialsView testimonials={testimonials} />}
            {currentTab === 'faqs' && <FaqsView faqs={faqs} />}

            {(currentTab === 'careers' || currentTab === 'blog' || currentTab === 'settings' || currentTab === 'audit') && (
              <CareersBlogSettingsView
                subTab={currentTab}
                careers={careers}
                blogs={blogs}
                settings={settings}
                auditLogs={auditLogs}
                theme={theme}
                onToggleTheme={onToggleTheme}
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
}

export default function AdminModal({ isOpen, onClose, theme = 'dark', onToggleTheme }) {
  const [adminUser, setAdminUser] = useState(null);
  const [authStatus, setAuthStatus] = useState('checking'); // 'checking' | 'unauthenticated' | 'authorized' | 'unauthorized' | 'disabled' | 'error'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const workspaceCleanupRef = useRef(null);
  const isLoginInProgressRef = useRef(false);

  const teardownWorkspaceListeners = useCallback(() => {
    if (typeof workspaceCleanupRef.current === 'function') {
      try {
        workspaceCleanupRef.current();
      } catch (_) {
        // Ignore cleanup errors
      }
      workspaceCleanupRef.current = null;
    }
  }, []);

  const handleRevoked = useCallback(
    async (status, message) => {
      teardownWorkspaceListeners();
      setAdminUser(null);
      setAuthStatus(status);
      setLoginError(message);
      await clearAuthSession();
    },
    [teardownWorkspaceListeners]
  );

  // Strict Firebase Authentication + Firestore users/{uid} role/status verification
  useEffect(() => {
    let active = true;

    const unsub = subscribeToAuthState(async (user) => {
      if (!active) return;

      if (isLoginInProgressRef.current) {
        return;
      }

      if (!user) {
        teardownWorkspaceListeners();
        setAdminUser(null);
        setAuthStatus('unauthenticated');
        return;
      }

      setAuthStatus('checking');
      const authCheck = await verifyAdminAuthorization(user.uid);
      if (!active) return;

      if (authCheck.status === 'authorized') {
        setAdminUser(user);
        setAuthStatus('authorized');
        setLoginError('');
      } else {
        teardownWorkspaceListeners();
        setAdminUser(null);
        setAuthStatus(authCheck.status);
        setLoginError(authCheck.message || 'Administrator authorization failed.');
        await clearAuthSession();
      }
    });

    return () => {
      active = false;
      unsub();
    };
  }, [teardownWorkspaceListeners]);

  if (!isOpen) return null;

  const isAuthorized = authStatus === 'authorized' && Boolean(adminUser);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    isLoginInProgressRef.current = true;

    try {
      const result = await loginAdmin(email, password);
      if (result.success) {
        setAdminUser(result.user);
        setAuthStatus('authorized');
        setPassword('');
      } else {
        setAdminUser(null);
        setAuthStatus(result.status || 'unauthenticated');
        setLoginError(result.message || 'Authentication failed.');
      }
    } finally {
      isLoginInProgressRef.current = false;
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    teardownWorkspaceListeners();
    await logoutAdmin(adminUser?.uid || '', adminUser?.email || '');
    setAdminUser(null);
    setAuthStatus('unauthenticated');
    setEmail('');
    setPassword('');
    setLoginError('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999,
        background: 'var(--bg-canvas)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        color: 'var(--text-primary)',
        animation: 'fadeIn 0.2s ease-out',
      }}
    >
      {!isAuthorized ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'radial-gradient(circle at 50% 28%, rgba(41, 150, 255, 0.12) 0%, var(--bg-canvas) 72%)',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-secondary"
            style={{ position: 'absolute', top: '24px', left: '24px', padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={16} /> Return to {NEXVORA_BRAND.displayName}
          </button>

          <div
            className="card"
            style={{
              maxWidth: '440px',
              width: '100%',
              textAlign: 'center',
              padding: '34px 30px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid rgba(41, 150, 255, 0.35)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(41, 150, 255, 0.16)',
            }}
          >
            <div style={{ marginBottom: '18px', display: 'flex', justifyContent: 'center' }}>
              <NexvoraLogo size={92} showWordmark={false} theme={theme} />
            </div>

            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(41, 150, 255, 0.12)',
                border: '1px solid rgba(41, 150, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px auto',
                color: 'var(--brand-primary)',
              }}
            >
              <Lock size={20} />
            </div>

            <span className="badge badge-brand" style={{ marginBottom: '8px' }}>
              {NEXVORA_BRAND.fullTitle} • Admin Portal
            </span>

            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
              NEXVORA Admin Console
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '22px', lineHeight: 1.5 }}>
              {isFirebaseConfigured
                ? 'Sign in with authorized Firebase Authentication credentials.'
                : 'Live Firebase is currently disabled (`VITE_FIREBASE_ENABLED=false`).'}
            </p>

            {authStatus === 'checking' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <Loader size={15} style={{ animation: 'spin 1s linear infinite' }} /> Verifying administrator authorization...
              </div>
            )}

            {loginError && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#FCA5A5',
                  fontSize: '0.82rem',
                  marginBottom: '16px',
                  textAlign: 'left',
                }}
              >
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
              <div>
                <label htmlFor="admin-email" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  placeholder={NEXVORA_BRAND.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label htmlFor="admin-password" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  placeholder="Enter Firebase password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.9rem' }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loginLoading || authStatus === 'checking'}
                style={{ marginTop: '6px', padding: '12px', fontWeight: 700, fontSize: '0.92rem', opacity: loginLoading ? 0.7 : 1 }}
              >
                {loginLoading ? (
                  <>
                    <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Authenticating...
                  </>
                ) : (
                  <>
                    Unlock Console <KeyRound size={16} />
                  </>
                )}
              </button>
            </form>

            <div style={{ marginTop: '20px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Secured by Firebase Authentication &amp; Firestore RBAC
            </div>
          </div>
        </div>
      ) : (
        <AdminWorkspace
          adminUser={adminUser}
          theme={theme}
          onToggleTheme={onToggleTheme}
          onClose={onClose}
          onLogout={handleLogout}
          onRevoked={handleRevoked}
          cleanupRef={workspaceCleanupRef}
        />
      )}
    </div>
  );
}
