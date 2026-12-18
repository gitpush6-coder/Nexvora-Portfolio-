import React, { useState } from 'react';
import { Edit3, Trash2, X, Plus } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { isFirebaseConfigured } from '../../../firebase';
import {
  saveServiceToFirestore,
  deleteServiceFromFirestore,
  logActionToFirestore,
} from '../../../firebaseStore';

export default function ServicesView({ services }) {
  const [editingService, setEditingService] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    ctaText: '',
    summary: '',
    deliverables: '',
    useCases: '',
    capabilitiesText: '',
  });

  const handleOpenCreate = () => {
    setEditingService(null);
    setFormData({
      title: '',
      ctaText: 'Discuss Service',
      summary: '',
      deliverables: '',
      useCases: '',
      capabilitiesText: '',
    });
    setIsCreating(true);
  };

  const handleOpenEdit = (svc) => {
    setEditingService(svc);
    setFormData({
      title: svc.title,
      ctaText: svc.ctaText || 'Discuss Service',
      summary: svc.summary,
      deliverables: svc.deliverables || '',
      useCases: svc.useCases || '',
      capabilitiesText: Array.isArray(svc.capabilities) ? svc.capabilities.join('\n') : '',
    });
    setIsCreating(true);
  };

  const handleDeleteService = async (svc) => {
    if (!window.confirm(`Delete "${svc.title}"?`)) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteServiceFromFirestore(svc.id);
        await logActionToFirestore({
          action: 'Service Deleted',
          module: 'Services',
          recordId: svc.id,
          description: `Removed service ${svc.title || svc.id}`,
        });
      } else {
        adminStore.deleteService(svc.id);
      }
    } catch (err) {
      setActionError(err?.message || 'Failed to delete service from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    setActionError('');
    const capabilities = formData.capabilitiesText.split('\n').map((s) => s.trim()).filter(Boolean);
    const payload = {
      ...(editingService || {}),
      id: editingService ? editingService.id : (isFirebaseConfigured ? undefined : 'svc-' + Date.now()),
      icon: editingService?.icon || 'Globe',
      title: formData.title,
      ctaText: formData.ctaText || 'Discuss Service',
      summary: formData.summary,
      deliverables: formData.deliverables,
      useCases: formData.useCases,
      capabilities,
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        const savedId = await saveServiceToFirestore(payload);
        await logActionToFirestore({
          action: editingService ? 'Service Modified' : 'Service Created',
          module: 'Services',
          recordId: savedId,
          description: `${editingService ? 'Updated' : 'Created'} service: ${payload.title}`,
        });
      } else {
        adminStore.updateService(payload);
      }
      setIsCreating(false);
      setEditingService(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to save service to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Services &amp; Capabilities Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {isFirebaseConfigured
              ? 'Configure shared Firestore engineering service offerings.'
              : 'Configure NEXVORA engineering service offerings locally.'}
          </p>
          {actionError && (
            <p style={{ fontSize: '0.82rem', color: '#FCA5A5', margin: '6px 0 0 0' }}>{actionError}</p>
          )}
        </div>
        <button type="button" onClick={handleOpenCreate} className="btn btn-sm btn-primary">
          <Plus size={15} /> Add Service
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {services.map((svc) => (
          <div key={svc.id} className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
                <span className="badge badge-brand" style={{ fontSize: '10px' }}>{svc.id}</span>
                <span style={{ fontSize: '0.76rem', color: 'var(--brand-primary)', fontWeight: 600 }}>CTA: {svc.ctaText}</span>
              </div>
              <h3 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{svc.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>{svc.summary}</p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="button" onClick={() => handleDeleteService(svc)} className="btn btn-sm" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.25)', color: '#F87171', padding: '5px 10px', fontSize: '0.76rem' }}>
                <Trash2 size={13} /> Delete
              </button>
              <button type="button" onClick={() => handleOpenEdit(svc)} className="btn btn-sm btn-secondary" style={{ fontSize: '0.76rem', padding: '5px 12px' }}>
                <Edit3 size={13} /> Edit Spec
              </button>
            </div>
          </div>
        ))}
      </div>

      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px', padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{editingService ? `Edit Service: ${editingService.title}` : 'Add Service'}</h3>
              <button type="button" onClick={() => setIsCreating(false)} aria-label="Close modal" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="modal-grid-2">
                <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Service Title *" className="form-input" />
                <input type="text" required value={formData.ctaText} onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })} placeholder="CTA Text *" className="form-input" />
              </div>
              <textarea rows={3} required value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} placeholder="Summary *" className="form-textarea" />
              <textarea rows={4} value={formData.capabilitiesText} onChange={(e) => setFormData({ ...formData, capabilitiesText: e.target.value })} placeholder="Capabilities (one per line)" className="form-textarea" />
              <input type="text" value={formData.deliverables} onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })} placeholder="Expected Deliverables" className="form-input" />
              <input type="text" value={formData.useCases} onChange={(e) => setFormData({ ...formData, useCases: e.target.value })} placeholder="Use Cases" className="form-input" />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" onClick={() => setIsCreating(false)} className="btn btn-sm btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-sm btn-primary">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
