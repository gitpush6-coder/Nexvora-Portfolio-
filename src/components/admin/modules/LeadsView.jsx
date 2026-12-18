import React, { useState } from 'react';
import { Search, Phone, Mail, MessageSquare, CheckCircle2, Trash2, X, Edit3 } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { isFirebaseConfigured } from '../../../firebase';
import {
  updateLeadInFirestore,
  deleteLeadFromFirestore,
  logActionToFirestore,
} from '../../../firebaseStore';

export default function LeadsView({ leads }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editFollowUp, setEditFollowUp] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editAssignee, setEditAssignee] = useState('');
  const [showSuccessCard, setShowSuccessCard] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [actionError, setActionError] = useState('');
  const [saving, setSaving] = useState(false);

  const [editName, setEditName] = useState('');
  const [editCompany, setEditCompany] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editService, setEditService] = useState('');
  const [editProjectType, setEditProjectType] = useState('');
  const [editBudget, setEditBudget] = useState('');
  const [editMessage, setEditMessage] = useState('');

  const filteredLeads = leads.filter((l) => {
    const matchesFilter = filterStatus === 'All' || l.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (l.name && l.name.toLowerCase().includes(q)) ||
      (l.company && l.company.toLowerCase().includes(q)) ||
      (l.email && l.email.toLowerCase().includes(q)) ||
      (l.phone && l.phone.toLowerCase().includes(q)) ||
      (l.projectType && l.projectType.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  const openLeadDrawer = (lead) => {
    setSelectedLead(lead);
    setEditNotes(lead.notes || '');
    setEditFollowUp(lead.followUpDate || '');
    setEditStatus(lead.status || 'New');
    setEditAssignee(lead.assignedTo || 'Engineering Lead');
    setEditName(lead.name || '');
    setEditCompany(lead.company || '');
    setEditEmail(lead.email || '');
    setEditPhone(lead.phone || '');
    setEditService(lead.service || '');
    setEditProjectType(lead.projectType || '');
    setEditBudget((lead.budget || 'growth').toLowerCase());
    setEditMessage(lead.message || '');
    setIsEditMode(false);
  };

  const handleUpdateLead = async () => {
    if (!selectedLead || saving) return;
    setActionError('');
    const updates = {
      name: editName,
      company: editCompany,
      email: editEmail,
      phone: editPhone,
      service: editService,
      projectType: editProjectType,
      budget: editBudget,
      message: editMessage,
      status: editStatus,
      notes: editNotes,
      followUpDate: editFollowUp,
      assignedTo: editAssignee,
    };

    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await updateLeadInFirestore(selectedLead.id, updates);
        await logActionToFirestore({
          action: 'Lead Updated',
          module: 'Leads CRM',
          recordId: selectedLead.id,
          description: `Updated lead ${editName || selectedLead.name} (status: ${editStatus})`,
        });
      } else {
        adminStore.updateLead(selectedLead.id, updates);
      }
      setIsEditMode(false);
      setShowSuccessCard(true);
      setTimeout(() => {
        setShowSuccessCard(false);
        setSelectedLead(null);
      }, 1800);
    } catch (err) {
      setActionError(err?.message || 'Failed to update lead in Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLead = async (id) => {
    if (!window.confirm('Delete this lead record?')) return;
    setActionError('');
    try {
      setSaving(true);
      if (isFirebaseConfigured) {
        await deleteLeadFromFirestore(id);
        await logActionToFirestore({
          action: 'Lead Deleted',
          module: 'Leads CRM',
          recordId: id,
          description: `Deleted lead record ${id}`,
        });
      } else {
        adminStore.deleteLead(id);
      }
      setSelectedLead(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to delete lead from Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const getCleanPhone = (phone) => {
    if (!phone) return '';
    let digits = phone.replace(/[^0-9]/g, '');
    if (digits.length === 10) digits = '91' + digits;
    return digits;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            NEXVORA Leads CRM
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {isFirebaseConfigured
              ? 'Manage shared Firestore client inquiries in real time.'
              : 'Local development fallback mode (Firebase disabled).'}
          </p>
          {actionError && (
            <p style={{ fontSize: '0.82rem', color: '#FCA5A5', margin: '6px 0 0 0' }}>{actionError}</p>
          )}
        </div>

        <div style={{ display: 'flex', gap: '6px', background: 'var(--bg-surface-elevated)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
          {['All', 'New', 'Contacted', 'In Progress', 'Closed'].map((status) => (
            <button
              type="button"
              key={status}
              onClick={() => setFilterStatus(status)}
              style={{
                border: 'none',
                background: filterStatus === status ? 'var(--brand-gradient)' : 'transparent',
                color: filterStatus === status ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '220px' }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search by client name, company, email, phone or requirement..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              borderRadius: '8px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.86rem',
            }}
          />
        </div>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          Showing {filteredLeads.length} of {leads.length}
        </span>
      </div>

      <div style={{ overflowX: 'auto', background: 'var(--bg-surface-elevated)', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', background: 'var(--bg-surface)' }}>
              <th style={{ padding: '12px 14px' }}>Client / Organization</th>
              <th style={{ padding: '12px 14px' }}>Requirement &amp; Budget</th>
              <th style={{ padding: '12px 14px' }}>Channel</th>
              <th style={{ padding: '12px 14px' }}>Date</th>
              <th style={{ padding: '12px 14px' }}>Status</th>
              <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No NEXVORA inquiries found matching current filters.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  style={{ borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }}
                  onClick={() => openLeadDrawer(lead)}
                >
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{lead.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{lead.company || 'Direct Client'}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{lead.email}</div>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{lead.projectType || lead.service}</div>
                    <span className="badge badge-subtle" style={{ fontSize: '10px', marginTop: '4px', textTransform: 'capitalize' }}>
                      Budget: {lead.budget || 'standard'}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    {lead.contactMethod === 'whatsapp' ? (
                      <span style={{ color: '#25D366', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <MessageSquare size={13} /> WhatsApp
                      </span>
                    ) : lead.contactMethod === 'email' ? (
                      <span style={{ color: '#A12CFF', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Mail size={13} /> Email
                      </span>
                    ) : (
                      <span style={{ color: '#2996FF', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Phone size={13} /> Call
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {new Date(lead.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span className="badge badge-brand" style={{ fontSize: '0.74rem' }}>{lead.status}</span>
                  </td>
                  <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLeadDrawer(lead);
                      }}
                      className="btn btn-sm btn-secondary"
                      style={{ fontSize: '0.75rem', padding: '5px 10px' }}
                    >
                      <Edit3 size={12} /> Manage
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedLead && (
        <div className="modal-backdrop" onClick={() => setSelectedLead(null)} style={{ zIndex: 1100 }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px', padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <div>
                <span className="badge badge-brand" style={{ marginBottom: '6px' }}>Lead #{selectedLead.id}</span>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: '4px 0 0 0' }}>{isEditMode ? editName : selectedLead.name}</h3>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button type="button" onClick={() => setIsEditMode(!isEditMode)} className={`btn btn-sm ${isEditMode ? 'btn-primary' : 'btn-secondary'}`}>
                  <Edit3 size={13} /> {isEditMode ? 'Editing' : 'Edit'}
                </button>
                <button type="button" onClick={() => setSelectedLead(null)} aria-label="Close lead modal" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  <X size={20} />
                </button>
              </div>
            </div>

            {isEditMode && (
              <div className="modal-grid-2" style={{ marginBottom: '16px' }}>
                <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="form-input" placeholder="Name" />
                <input type="text" value={editCompany} onChange={(e) => setEditCompany(e.target.value)} className="form-input" placeholder="Company" />
                <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="form-input" placeholder="Email" />
                <input type="text" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="form-input" placeholder="Phone" />
                <select value={editBudget} onChange={(e) => setEditBudget(e.target.value)} className="form-select">
                  <option value="starter">Starter</option>
                  <option value="growth">Growth</option>
                  <option value="enterprise">Enterprise</option>
                  <option value="standard">Standard</option>
                </select>
                <input type="text" value={editProjectType} onChange={(e) => setEditProjectType(e.target.value)} className="form-input" placeholder="Project Type" />
              </div>
            )}

            <div className="modal-grid-2" style={{ marginBottom: '16px' }}>
              <button
                type="button"
                onClick={() => {
                  const num = getCleanPhone(editPhone || selectedLead.phone);
                  window.open(`https://wa.me/${num}?text=Hello%20${encodeURIComponent(editName || selectedLead.name)},%20this%20is%20NEXVORA%20TECH%20INDIA%20regarding%20your%20project%20inquiry.`, '_blank', 'noopener,noreferrer');
                }}
                className="btn btn-sm btn-whatsapp"
              >
                <MessageSquare size={15} /> WhatsApp
              </button>
              <button
                type="button"
                onClick={() => window.open(`mailto:${editEmail || selectedLead.email}?subject=NEXVORA%20TECH%20INDIA%20Consultation`)}
                className="btn btn-sm btn-secondary"
              >
                <Mail size={15} /> Send Email
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
              <div className="modal-grid-2">
                <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)} className="form-select">
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Closed">Closed</option>
                </select>
                <input type="date" value={editFollowUp} onChange={(e) => setEditFollowUp(e.target.value)} className="form-input" />
              </div>
              <input type="text" value={editAssignee} onChange={(e) => setEditAssignee(e.target.value)} className="form-input" placeholder="Assignee" />
              <textarea rows={3} value={editNotes} onChange={(e) => setEditNotes(e.target.value)} className="form-textarea" placeholder="Internal notes..." />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px' }}>
              <button type="button" onClick={() => handleDeleteLead(selectedLead.id)} style={{ background: 'none', border: 'none', color: '#F87171', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Trash2 size={15} /> Delete
              </button>
              <button type="button" onClick={handleUpdateLead} className="btn btn-sm btn-primary">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccessCard && (
        <div className="modal-backdrop" style={{ zIndex: 1200 }}>
          <div className="modal-content" style={{ maxWidth: '360px', padding: '32px', textAlign: 'center' }}>
            <CheckCircle2 size={54} color="#10B981" style={{ margin: '0 auto 14px auto', display: 'block' }} />
            <h2 style={{ color: '#10B981', margin: '0 0 6px 0', fontSize: '1.3rem' }}>Saved Successfully</h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.88rem' }}>Local lead record updated.</p>
          </div>
        </div>
      )}
    </div>
  );
}
