import React from 'react';
import { Users, Briefcase, Layers, CheckCircle2, TrendingUp, ArrowUpRight, Clock, MessageSquare } from 'lucide-react';
import { NEXVORA_BRAND } from '../../../config/nexvoraBrand';
import { isFirebaseConfigured } from '../../../firebase';

export default function DashboardView({ leads, projects, services, auditLogs, onNavigate }) {
  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const inProgressLeadsCount = leads.filter((l) => l.status === 'In Progress').length;
  const closedLeadsCount = leads.filter((l) => l.status === 'Closed').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.38rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            {NEXVORA_BRAND.fullTitle} — Operations Overview
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {isFirebaseConfigured
              ? 'Live shared Firestore workspace metrics & pipeline overview.'
              : 'Local NEXVORA workspace metrics (Firebase disabled).'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => onNavigate('leads')} className="btn btn-sm btn-primary" style={{ fontSize: '0.82rem', padding: '7px 14px' }}>
            <Users size={15} /> View Inquiries ({newLeadsCount} New)
          </button>
          <button type="button" onClick={() => onNavigate('projects')} className="btn btn-sm btn-secondary" style={{ fontSize: '0.82rem', padding: '7px 14px' }}>
            <Briefcase size={15} /> Manage Blueprints
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Nexvora Inquiries</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(41, 150, 255, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2996FF' }}>
              <Users size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{leads.length}</div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={13} /> {newLeadsCount} Pending Review
          </div>
        </div>

        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Solution Blueprints</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(161, 44, 255, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A12CFF' }}>
              <Briefcase size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{projects.length}</div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Editable Capability Templates</div>
        </div>

        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Core Services</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(41, 150, 255, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2996FF' }}>
              <Layers size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{services.length}</div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CheckCircle2 size={13} /> Configured Specs
          </div>
        </div>

        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Closed Engagements</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{closedLeadsCount}</div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{inProgressLeadsCount} Currently in Progress</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.9fr', gap: '18px' }} className="admin-split-grid">
        <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.02rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={17} color="#2996FF" />
              Recent Nexvora Inquiries
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}
            >
              All Leads <ArrowUpRight size={14} />
            </button>
          </div>

          {leads.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.86rem', border: '1px dashed var(--border-subtle)', borderRadius: '8px' }}>
              No local Nexvora inquiries captured yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {leads.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => onNavigate('leads')}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{lead.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{lead.projectType || lead.service}</div>
                  </div>
                  <span className="badge badge-brand" style={{ fontSize: '10px' }}>{lead.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.02rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={17} color="#A12CFF" />
              Local Activity Log
            </h3>
            <span className="badge badge-subtle" style={{ fontSize: '10px' }}>Isolated</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '280px', overflowY: 'auto' }}>
            {auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} style={{ padding: '9px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{log.action}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.76rem' }}>{log.details || log.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
