import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, RotateCcw, Sun, Moon, Edit3, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { NEXVORA_BRAND } from '../../../config/nexvoraBrand';
import { isFirebaseConfigured } from '../../../firebase';
import {
  saveCareerToFirestore,
  deleteCareerFromFirestore,
  saveBlogPostToFirestore,
  deleteBlogPostFromFirestore,
  saveCompanySettingsToFirestore,
  logActionToFirestore,
} from '../../../firebaseStore';

export default function CareersBlogSettingsView({ subTab = 'careers', careers, blogs, settings, auditLogs, theme = 'dark', onToggleTheme }) {
  const [activeTab, setActiveTab] = useState(subTab);

  useEffect(() => {
    setActiveTab(subTab);
  }, [subTab]);

  const [settingsForm, setSettingsForm] = useState(settings || {});
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (settings) setSettingsForm(settings);
  }, [settings]);

  const [newCareerTitle, setNewCareerTitle] = useState('');
  const [newCareerDept, setNewCareerDept] = useState('Engineering');
  const [newCareerType, setNewCareerType] = useState('Full-Time');
  const [newCareerExp, setNewCareerExp] = useState('1-3 Years');
  const [editingCareerId, setEditingCareerId] = useState(null);

  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState('Engineering');
  const [newBlogSummary, setNewBlogSummary] = useState('');
  const [editingBlogId, setEditingBlogId] = useState(null);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (saving) return;
    setActionError('');
    const payload = {
      companyName: settingsForm.companyName || NEXVORA_BRAND.fullTitle,
      tagline: settingsForm.tagline || NEXVORA_BRAND.tagline,
      email: settingsForm.email || NEXVORA_BRAND.email,
      phone: settingsForm.phone || NEXVORA_BRAND.phone,
      whatsapp: settingsForm.whatsapp || settingsForm.phone || NEXVORA_BRAND.phone,
      logo: settingsForm.logo || '/Nexvora.jpeg',
      address: settingsForm.address || NEXVORA_BRAND.location,
      workingHours: settingsForm.workingHours || NEXVORA_BRAND.workingHours,
      website: settingsForm.website || '',
      seoTitle: settingsForm.seoTitle || NEXVORA_BRAND.seoTitle,
      seoDescription: settingsForm.seoDescription || NEXVORA_BRAND.seoDescription,
      ...(settingsForm.socialLinks ? { socialLinks: settingsForm.socialLinks } : {}),
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await saveCompanySettingsToFirestore(payload);
        await logActionToFirestore({
          action: 'Settings Updated',
          module: 'Settings',
          recordId: 'nexvora_general',
          description: 'Updated NEXVORA company settings (nexvora_general).',
        });
      } else {
        adminStore.saveSettings({
          ...settingsForm,
          ...payload,
        });
      }
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 2000);
    } catch (err) {
      setActionError(err?.message || 'Failed to save settings to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddCareer = async (e) => {
    e.preventDefault();
    if (!newCareerTitle.trim() || saving) return;
    setActionError('');
    const payload = {
      ...(editingCareerId ? { id: editingCareerId } : {}),
      jobTitle: newCareerTitle,
      title: newCareerTitle,
      department: newCareerDept,
      employmentType: newCareerType,
      type: newCareerType,
      experience: newCareerExp,
      location: NEXVORA_BRAND.location,
      description: `Join the engineering team at ${NEXVORA_BRAND.fullTitle}.`,
      status: 'Active',
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        const savedId = await saveCareerToFirestore(payload);
        await logActionToFirestore({
          action: editingCareerId ? 'Career Opening Updated' : 'Career Opening Created',
          module: 'Careers',
          recordId: savedId,
          description: `${editingCareerId ? 'Updated' : 'Posted'} position: ${newCareerTitle}`,
        });
      } else {
        adminStore.saveCareer(payload);
      }
      setNewCareerTitle('');
      setNewCareerDept('Engineering');
      setNewCareerType('Full-Time');
      setNewCareerExp('1-3 Years');
      setEditingCareerId(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to save career opening to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleEditCareer = (job) => {
    setEditingCareerId(job.id);
    setNewCareerTitle(job.title || job.jobTitle || '');
    setNewCareerDept(job.department || 'Engineering');
    setNewCareerType(job.type || job.employmentType || 'Full-Time');
    setNewCareerExp(job.experience || '1-3 Years');
  };

  const handleCancelEditCareer = () => {
    setNewCareerTitle('');
    setNewCareerDept('Engineering');
    setNewCareerType('Full-Time');
    setNewCareerExp('1-3 Years');
    setEditingCareerId(null);
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    if (!newBlogTitle.trim() || saving) return;
    setActionError('');
    const payload = {
      ...(editingBlogId ? { id: editingBlogId } : {}),
      title: newBlogTitle,
      category: newBlogCategory,
      summary: newBlogSummary,
      excerpt: newBlogSummary,
      author: `${NEXVORA_BRAND.displayName} Engineering Team`,
      authorId: `${NEXVORA_BRAND.displayName} Engineering Team`,
      status: 'Published',
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        const savedId = await saveBlogPostToFirestore(payload);
        await logActionToFirestore({
          action: editingBlogId ? 'Blog Updated' : 'Blog Published',
          module: 'Blog',
          recordId: savedId,
          description: `${editingBlogId ? 'Updated' : 'Published'} article: ${newBlogTitle}`,
        });
      } else {
        adminStore.saveBlog(payload);
      }
      setNewBlogTitle('');
      setNewBlogCategory('Engineering');
      setNewBlogSummary('');
      setEditingBlogId(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to save blog post to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCareer = async (id) => {
    if (!window.confirm('Delete this opening?')) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteCareerFromFirestore(id);
        await logActionToFirestore({
          action: 'Career Deleted',
          module: 'Careers',
          recordId: id,
          description: `Removed job ${id}`,
        });
      } else {
        adminStore.deleteCareer(id);
      }
    } catch (err) {
      setActionError(err?.message || 'Failed to delete career opening from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('Delete this article?')) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteBlogPostFromFirestore(id);
        await logActionToFirestore({
          action: 'Blog Deleted',
          module: 'Blog',
          recordId: id,
          description: `Removed article ${id}`,
        });
      } else {
        adminStore.deleteBlog(id);
      }
    } catch (err) {
      setActionError(err?.message || 'Failed to delete blog post from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {actionError && (
        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#FCA5A5', fontSize: '0.82rem' }}>
          {actionError}
        </div>
      )}
      {activeTab === 'careers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Careers &amp; Internships (Local Drafts)
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Manage open NEXVORA roles locally before connecting a dedicated NEXVORA database.
            </p>
          </div>

          <form onSubmit={handleAddCareer} className="card admin-form-5col" style={{ padding: '16px', background: 'var(--bg-surface-elevated)' }}>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Position Title</label>
              <input type="text" required placeholder="e.g. React Engineer" value={newCareerTitle} onChange={(e) => setNewCareerTitle(e.target.value)} className="form-input" />
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Department</label>
              <select value={newCareerDept} onChange={(e) => setNewCareerDept(e.target.value)} className="form-select">
                <option value="Engineering">Engineering</option>
                <option value="Quality Assurance">Quality Assurance</option>
                <option value="Design (UI/UX)">Design (UI/UX)</option>
                <option value="Operations">Operations</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Type</label>
              <select value={newCareerType} onChange={(e) => setNewCareerType(e.target.value)} className="form-select">
                <option value="Full-Time">Full-Time</option>
                <option value="Internship (6 Months)">Internship (6 Mo)</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Experience</label>
              <input type="text" value={newCareerExp} onChange={(e) => setNewCareerExp(e.target.value)} className="form-input" />
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {editingCareerId && (
                <button type="button" onClick={handleCancelEditCareer} className="btn btn-sm btn-secondary" title="Cancel">
                  <X size={14} />
                </button>
              )}
              <button type="submit" className="btn btn-sm btn-primary">
                {editingCareerId ? <><Edit3 size={14} /> Update</> : <><Plus size={14} /> Add</>}
              </button>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {careers.map((job) => (
              <div key={job.id} className="card" style={{ padding: '14px 18px', background: 'var(--bg-surface-elevated)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>{job.title || job.jobTitle}</span>
                    <span className="badge badge-brand" style={{ fontSize: '10px' }}>{job.type || job.employmentType}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {[job.department, job.experience, job.location].filter(Boolean).join(' • ')}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="button" onClick={() => handleEditCareer(job)} aria-label="Edit opening" style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px' }}>
                    <Edit3 size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete opening"
                    onClick={() => handleDeleteCareer(job.id)}
                    style={{ background: 'none', border: 'none', color: '#F87171', cursor: 'pointer', padding: '6px' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'blog' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Blog &amp; Insights (Local Drafts)
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Draft NEXVORA engineering insights locally.
            </p>
          </div>

          <form onSubmit={handleSaveBlog} className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="modal-grid-2">
              <input type="text" required placeholder="Article Title *" value={newBlogTitle} onChange={(e) => setNewBlogTitle(e.target.value)} className="form-input" />
              <input type="text" placeholder="Category" value={newBlogCategory} onChange={(e) => setNewBlogCategory(e.target.value)} className="form-input" />
            </div>
            <textarea rows={2} required placeholder="Article summary..." value={newBlogSummary} onChange={(e) => setNewBlogSummary(e.target.value)} className="form-textarea" />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              {editingBlogId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingBlogId(null);
                    setNewBlogTitle('');
                    setNewBlogSummary('');
                  }}
                  className="btn btn-sm btn-secondary"
                >
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-sm btn-primary">
                <Plus size={14} /> {editingBlogId ? 'Update Article' : 'Publish Draft'}
              </button>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {blogs.map((b) => (
              <div key={b.id} className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span className="badge badge-brand" style={{ fontSize: '10px' }}>{b.category}</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{b.date} • {b.author}</span>
                  </div>
                  <h4 style={{ fontSize: '0.98rem', color: 'var(--text-primary)', margin: '4px 0' }}>{b.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>{b.summary}</p>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    aria-label="Edit article"
                    onClick={() => {
                      setEditingBlogId(b.id);
                      setNewBlogTitle(b.title);
                      setNewBlogCategory(b.category || 'Engineering');
                      setNewBlogSummary(b.summary || '');
                    }}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px' }}
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete article"
                    onClick={() => handleDeleteBlog(b.id)}
                    style={{ background: 'none', border: 'none', color: '#F87171', cursor: 'pointer', padding: '6px' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              NEXVORA Settings &amp; Theme
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Official NEXVORA contact details are enforced across the public frontend and never overwritten by legacy shared Firestore documents.
            </p>
          </div>

          <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ padding: '14px 16px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h4 style={{ fontSize: '0.88rem', margin: '0 0 3px 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {theme === 'dark' ? <Moon size={15} color="#2996FF" /> : <Sun size={15} color="#F59E0B" />}
                  Theme Mode (Current: {theme === 'dark' ? 'Nexvora Dark' : 'Clean Light'})
                </h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                  Preference persists across reloads in localStorage (`nexvora_theme`).
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={() => theme !== 'dark' && onToggleTheme && onToggleTheme()} className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}>
                  <Moon size={14} /> Dark
                </button>
                <button type="button" onClick={() => theme !== 'light' && onToggleTheme && onToggleTheme()} className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}>
                  <Sun size={14} /> Light
                </button>
              </div>
            </div>

            <div className="modal-grid-2">
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Company Name</label>
                <input type="text" readOnly value={NEXVORA_BRAND.fullTitle} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Official Phone</label>
                <input type="text" readOnly value={NEXVORA_BRAND.phone} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Official Email</label>
                <input type="email" readOnly value={NEXVORA_BRAND.email} className="form-input" />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Location / Operations</label>
                <input type="text" value={settingsForm.address || ''} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} className="form-input" />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', flexWrap: 'wrap', gap: '10px' }}>
              {!isFirebaseConfigured ? (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset local NEXVORA store to defaults?')) {
                      adminStore.resetToDefaults();
                    }
                  }}
                  className="btn btn-sm"
                  style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#F87171', border: '1px solid rgba(239, 68, 68, 0.25)' }}
                >
                  <RotateCcw size={13} /> Reset Local Defaults
                </button>
              ) : (
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Saved to `companySettings/nexvora_general`
                </span>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {settingsSaved && (
                  <span style={{ fontSize: '0.8rem', color: '#10B981', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Saved!
                  </span>
                )}
                <button type="submit" className="btn btn-sm btn-primary">Save Settings</button>
              </div>
            </div>
          </div>
        </form>
      )}

      {activeTab === 'audit' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Operations Audit Trail
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              {isFirebaseConfigured
                ? 'Shared Firestore audit log entries (`auditLogs`).'
                : 'Local NEXVORA session actions (Firebase disabled).'}
            </p>
          </div>

          <div className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '8px 10px' }}>Timestamp</th>
                  <th style={{ padding: '8px 10px' }}>Action</th>
                  <th style={{ padding: '8px 10px' }}>Module</th>
                  <th style={{ padding: '8px 10px' }}>Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '8px 10px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{new Date(log.timestamp).toLocaleString()}</td>
                    <td style={{ padding: '8px 10px', fontWeight: 600, color: 'var(--text-primary)' }}>{log.action}</td>
                    <td style={{ padding: '8px 10px' }}><span className="badge badge-brand" style={{ fontSize: '10px' }}>{log.module}</span></td>
                    <td style={{ padding: '8px 10px', color: 'var(--text-secondary)' }}>{log.details || log.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
