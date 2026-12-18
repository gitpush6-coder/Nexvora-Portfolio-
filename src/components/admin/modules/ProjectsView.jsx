import React, { useState } from 'react';
import { Plus, Edit3, Trash2, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { isFirebaseConfigured } from '../../../firebase';
import {
  saveProjectToFirestore,
  deleteProjectFromFirestore,
  logActionToFirestore,
} from '../../../firebaseStore';

export default function ProjectsView({ projects }) {
  const [editingProject, setEditingProject] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const ADMIN_CATEGORIES = ['All', 'Websites', 'Software', 'AI / Automation', 'Mobile Apps'];

  const [formData, setFormData] = useState({
    title: '',
    category: 'Websites',
    industry: '',
    liveUrl: '',
    summary: '',
    problem: '',
    solution: '',
    featuresText: '',
    techStackText: '',
    outcome: '',
    accentColor: '#2996FF',
    badge: 'WEBSITES',
  });

  const handleOpenCreate = () => {
    const cat = activeCategory !== 'All' ? activeCategory : 'Websites';
    setFormData({
      title: '',
      category: cat,
      industry: '',
      liveUrl: '',
      summary: '',
      problem: '',
      solution: '',
      featuresText: 'Responsive architecture\nRole-based workflow\nAPI integration',
      techStackText: 'React, Node.js, Firestore',
      outcome: '[Editable Placeholder — Update with verified outcomes]',
      accentColor: '#2996FF',
      badge: cat.toUpperCase(),
    });
    setEditingProject(null);
    setIsCreating(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title || '',
      category: project.category || 'Websites',
      industry: project.industry || '',
      liveUrl: project.liveUrl || '',
      summary: project.summary || '',
      problem: project.problem || '',
      solution: project.solution || '',
      featuresText: Array.isArray(project.features) ? project.features.join('\n') : '',
      techStackText: Array.isArray(project.techStack) ? project.techStack.join(', ') : '',
      outcome: project.outcome || '',
      accentColor: project.accentColor || '#2996FF',
      badge: project.badge || project.category || 'BLUEPRINT',
    });
    setIsCreating(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    setActionError('');
    const features = formData.featuresText.split('\n').map((s) => s.trim()).filter(Boolean);
    const techStack = formData.techStackText.split(',').map((s) => s.trim()).filter(Boolean);
    const payload = {
      id: editingProject ? editingProject.id : undefined,
      title: formData.title || 'Untitled Blueprint',
      category: formData.category,
      industry: formData.industry || 'General',
      liveUrl: formData.liveUrl || '',
      summary: formData.summary,
      problem: formData.problem,
      solution: formData.solution,
      features: features.length > 0 ? features : ['Custom Architecture'],
      techStack: techStack.length > 0 ? techStack : ['React', 'Node.js'],
      outcome: formData.outcome,
      accentColor: formData.accentColor || '#2996FF',
      badge: formData.badge || formData.category.toUpperCase(),
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        const savedId = await saveProjectToFirestore(payload);
        await logActionToFirestore({
          action: editingProject ? 'Project Updated' : 'Project Created',
          module: 'Projects',
          recordId: savedId,
          description: `${editingProject ? 'Updated' : 'Created'} project: ${payload.title}`,
        });
      } else {
        adminStore.saveProject(payload);
      }
      setIsCreating(false);
      setEditingProject(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to save project to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this project?')) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteProjectFromFirestore(id);
        await logActionToFirestore({
          action: 'Project Deleted',
          module: 'Projects',
          recordId: id,
          description: `Removed project ${id}`,
        });
      } else {
        adminStore.deleteProject(id);
      }
    } catch (err) {
      setActionError(err?.message || 'Failed to delete project from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const filteredProjects = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Solution Blueprints Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {isFirebaseConfigured
              ? 'Manage shared Firestore projects and case studies.'
              : 'Manage NEXVORA solution templates and client case studies locally.'}
          </p>
          {actionError && (
            <p style={{ fontSize: '0.82rem', color: '#FCA5A5', margin: '6px 0 0 0' }}>{actionError}</p>
          )}
        </div>

        <button type="button" onClick={handleOpenCreate} className="btn btn-sm btn-primary" style={{ fontSize: '0.82rem', padding: '8px 16px' }}>
          <Plus size={16} /> Add Blueprint
        </button>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
        {ADMIN_CATEGORIES.map((cat) => {
          const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="btn btn-sm"
              style={{
                fontSize: '0.78rem',
                padding: '5px 14px',
                background: isActive ? 'var(--brand-gradient)' : 'var(--bg-surface-elevated)',
                color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {filteredProjects.map((project) => (
          <div key={project.id} className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
                <span className="badge badge-brand" style={{ fontSize: '10px' }}>{project.category}</span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{project.industry}</span>
              </div>
              <h3 style={{ fontSize: '1.04rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{project.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>{project.summary}</p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" onClick={() => handleOpenEdit(project)} className="btn btn-sm btn-secondary" style={{ fontSize: '0.76rem', padding: '5px 10px' }}>
                <Edit3 size={13} /> Edit
              </button>
              <button type="button" onClick={() => handleDelete(project.id)} className="btn btn-sm" style={{ fontSize: '0.76rem', padding: '5px 10px', background: 'rgba(239, 68, 68, 0.1)', color: '#F87171', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px', padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{editingProject ? 'Edit Blueprint' : 'Create Blueprint'}</h3>
              <button type="button" onClick={() => setIsCreating(false)} aria-label="Close modal" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Blueprint Title *" className="form-input" />
              <div className="modal-grid-2">
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="form-select">
                  <option value="Websites">Websites</option>
                  <option value="Software">Software</option>
                  <option value="Mobile Apps">Mobile Apps</option>
                  <option value="AI / Automation">AI / Automation</option>
                </select>
                <input type="text" required value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })} placeholder="Target Domain *" className="form-input" />
              </div>
              <input type="url" value={formData.liveUrl} onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })} placeholder="https://... (Optional)" className="form-input" />
              <textarea rows={2} required value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} placeholder="Summary *" className="form-textarea" />
              <div className="modal-grid-2">
                <textarea rows={2} required value={formData.problem} onChange={(e) => setFormData({ ...formData, problem: e.target.value })} placeholder="Challenge *" className="form-textarea" />
                <textarea rows={2} required value={formData.solution} onChange={(e) => setFormData({ ...formData, solution: e.target.value })} placeholder="Solution *" className="form-textarea" />
              </div>
              <input type="text" value={formData.techStackText} onChange={(e) => setFormData({ ...formData, techStackText: e.target.value })} placeholder="Tech stack (comma separated)" className="form-input" />
              <textarea rows={3} value={formData.featuresText} onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })} placeholder="Features (one per line)" className="form-textarea" />
              <input type="text" value={formData.outcome} onChange={(e) => setFormData({ ...formData, outcome: e.target.value })} placeholder="Outcome" className="form-input" />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" onClick={() => setIsCreating(false)} className="btn btn-sm btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-sm btn-primary">Save Blueprint</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
