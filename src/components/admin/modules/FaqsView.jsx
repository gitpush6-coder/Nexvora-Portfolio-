import React, { useState } from 'react';
import { Plus, Edit3, Trash2, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { isFirebaseConfigured } from '../../../firebase';
import {
  saveFaqToFirestore,
  deleteFaqFromFirestore,
  logActionToFirestore,
} from '../../../firebaseStore';

export default function FaqsView({ faqs }) {
  const [editingFaq, setEditingFaq] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [formData, setFormData] = useState({ q: '', a: '', category: 'General', published: true });

  const handleOpenCreate = () => {
    setFormData({ q: '', a: '', category: 'General', published: true });
    setEditingFaq(null);
    setIsCreating(true);
  };

  const handleOpenEdit = (faq) => {
    setEditingFaq(faq);
    setFormData({
      q: faq.q || faq.question || '',
      a: faq.a || faq.answer || '',
      category: faq.category || 'General',
      published: faq.published ?? true,
    });
    setIsCreating(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving) return;
    setActionError('');
    const payload = {
      q: formData.q,
      a: formData.a,
      question: formData.q,
      answer: formData.a,
      category: formData.category,
      published: formData.published,
      status: formData.published ? 'Active' : 'Draft',
      id: editingFaq?.id,
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        const savedId = await saveFaqToFirestore(payload);
        await logActionToFirestore({
          action: editingFaq ? 'FAQ Updated' : 'FAQ Created',
          module: 'FAQs',
          recordId: savedId,
          description: `${editingFaq ? 'Edited' : 'Added'} FAQ: "${formData.q.slice(0, 40)}"`,
        });
      } else {
        adminStore.saveFaq(payload);
      }
      setIsCreating(false);
      setEditingFaq(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to save FAQ to Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this FAQ entry?')) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteFaqFromFirestore(id);
        await logActionToFirestore({
          action: 'FAQ Deleted',
          module: 'FAQs',
          recordId: id,
          description: `Removed FAQ ${id}`,
        });
      } else {
        adminStore.deleteFaq(id);
      }
    } catch (err) {
      setActionError(err?.message || 'Failed to delete FAQ from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            FAQs Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {isFirebaseConfigured
              ? 'Manage shared Firestore pre-sale and technical FAQs.'
              : 'Manage pre-sale and technical FAQs displayed on the NEXVORA website.'}
          </p>
          {actionError && (
            <p style={{ fontSize: '0.82rem', color: '#FCA5A5', margin: '6px 0 0 0' }}>{actionError}</p>
          )}
        </div>

        <button type="button" onClick={handleOpenCreate} className="btn btn-sm btn-primary">
          <Plus size={16} /> Add FAQ
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {faqs.map((faq, idx) => (
          <div key={faq.id || idx} className="card" style={{ padding: '16px 20px', background: 'var(--bg-surface-elevated)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '240px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="badge badge-subtle" style={{ fontSize: '10px' }}>{faq.category || 'General'}</span>
                <span style={{ fontSize: '0.74rem', color: faq.published ? '#10B981' : '#F87171', fontWeight: 600 }}>
                  {faq.published ? '• Published' : '• Hidden'}
                </span>
              </div>
              <h4 style={{ fontSize: '0.98rem', color: 'var(--text-primary)', marginBottom: '6px' }}>{faq.q || faq.question}</h4>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{faq.a || faq.answer}</p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <button type="button" onClick={() => handleOpenEdit(faq)} className="btn btn-sm btn-secondary" style={{ fontSize: '0.75rem', padding: '5px 10px' }}>
                <Edit3 size={13} /> Edit
              </button>
              <button type="button" onClick={() => handleDelete(faq.id)} className="btn btn-sm" style={{ fontSize: '0.75rem', padding: '5px 10px', background: 'rgba(239, 68, 68, 0.1)', color: '#F87171', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px', padding: '26px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{editingFaq ? 'Edit FAQ' : 'Add FAQ'}</h3>
              <button type="button" onClick={() => setIsCreating(false)} aria-label="Close modal" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input type="text" required value={formData.q} onChange={(e) => setFormData({ ...formData, q: e.target.value })} placeholder="Question *" className="form-input" />
              <textarea rows={4} required value={formData.a} onChange={(e) => setFormData({ ...formData, a: e.target.value })} placeholder="Answer *" className="form-textarea" />
              <div className="modal-grid-2">
                <input type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder="Category" className="form-input" />
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                  <input type="checkbox" checked={formData.published} onChange={(e) => setFormData({ ...formData, published: e.target.checked })} />
                  Published on Website
                </label>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" onClick={() => setIsCreating(false)} className="btn btn-sm btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-sm btn-primary">Save FAQ</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
