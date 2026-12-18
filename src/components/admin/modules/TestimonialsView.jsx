import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Star, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { isFirebaseConfigured } from '../../../firebase';
import {
  saveReviewToFirestore,
  deleteReviewFromFirestore,
  logActionToFirestore,
} from '../../../firebaseStore';

export default function TestimonialsView({ testimonials }) {
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [formData, setFormData] = useState({
    quote: '',
    author: '',
    company: '',
    service: '',
    rating: 5,
    visible: true,
  });

  const handleOpenCreate = () => {
    setFormData({
      quote: '',
      author: '',
      company: '',
      service: 'Custom Software Engineering',
      rating: 5,
      visible: true,
    });
    setEditingTestimonial(null);
    setIsCreating(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTestimonial(t);
    setFormData({
      quote: t.quote || t.review || '',
      author: t.author || t.clientName || '',
      company: t.company || '',
      service: t.service || '',
      rating: t.rating || 5,
      visible: t.visible ?? true,
    });
    setIsCreating(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    setActionError('');
    const payload = {
      id: editingTestimonial ? editingTestimonial.id : undefined,
      quote: formData.quote,
      review: formData.quote,
      author: formData.author,
      clientName: formData.author,
      company: formData.company,
      service: formData.service,
      rating: Number(formData.rating),
      visible: formData.visible,
      featured: formData.visible,
      status: formData.visible ? 'Published' : 'Draft',
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        const savedId = await saveReviewToFirestore(payload);
        await logActionToFirestore({
          action: editingTestimonial ? 'Testimonial Updated' : 'Testimonial Added',
          module: 'Testimonials',
          recordId: savedId,
          description: `${editingTestimonial ? 'Updated' : 'Added'} review by ${formData.author}`,
        });
      } else {
        adminStore.saveTestimonial(payload);
      }
      setIsCreating(false);
      setEditingTestimonial(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to save review to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client review?')) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteReviewFromFirestore(id);
        await logActionToFirestore({
          action: 'Testimonial Removed',
          module: 'Testimonials',
          recordId: id,
          description: `Removed review ${id}`,
        });
      } else {
        adminStore.deleteTestimonial(id);
      }
    } catch (err) {
      setActionError(err?.message || 'Failed to delete review from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Client Reviews Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {isFirebaseConfigured
              ? 'Manage shared Firestore client endorsements.'
              : 'Replace placeholder entries with verified NEXVORA client endorsements.'}
          </p>
          {actionError && (
            <p style={{ fontSize: '0.82rem', color: '#FCA5A5', margin: '6px 0 0 0' }}>{actionError}</p>
          )}
        </div>

        <button type="button" onClick={handleOpenCreate} className="btn btn-sm btn-primary">
          <Plus size={16} /> Add Review
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {testimonials.map((t) => (
          <div key={t.id} className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '3px', color: '#F59E0B' }}>
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} size={14} fill="#F59E0B" />
                  ))}
                </div>
                <span style={{ fontSize: '0.74rem', color: t.visible ? '#10B981' : '#F87171', fontWeight: 600 }}>
                  {t.visible ? '• Displayed' : '• Hidden'}
                </span>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.5, marginBottom: '14px' }}>
                "{t.quote || t.review}"
              </p>

              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t.author || t.clientName}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>{t.company}</div>
              {t.service && <div style={{ fontSize: '0.72rem', color: 'var(--brand-primary)', marginTop: '4px' }}>{t.service}</div>}
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button type="button" onClick={() => handleOpenEdit(t)} className="btn btn-sm btn-secondary" style={{ fontSize: '0.75rem', padding: '5px 10px' }}>
                <Edit3 size={13} /> Edit
              </button>
              <button type="button" onClick={() => handleDelete(t.id)} className="btn btn-sm" style={{ fontSize: '0.75rem', padding: '5px 10px', background: 'rgba(239, 68, 68, 0.1)', color: '#F87171', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '560px', padding: '26px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{editingTestimonial ? 'Edit Review' : 'Add Review'}</h3>
              <button type="button" onClick={() => setIsCreating(false)} aria-label="Close modal" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <textarea rows={3} required value={formData.quote} onChange={(e) => setFormData({ ...formData, quote: e.target.value })} placeholder="Verified client quote *" className="form-textarea" />
              <div className="modal-grid-2">
                <input type="text" required value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} placeholder="Client Name / Role *" className="form-input" />
                <input type="text" required value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="Company *" className="form-input" />
              </div>
              <div className="modal-grid-2">
                <input type="text" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} placeholder="Service Delivered" className="form-input" />
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                  <input type="checkbox" checked={formData.visible} onChange={(e) => setFormData({ ...formData, visible: e.target.checked })} />
                  Display on Website
                </label>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" onClick={() => setIsCreating(false)} className="btn btn-sm btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-sm btn-primary">Save Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
