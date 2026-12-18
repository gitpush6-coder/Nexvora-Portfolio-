import React from 'react';
import { X, CheckCircle, ArrowRight, Layers, Workflow, PackageCheck } from 'lucide-react';
import { renderServiceIcon } from './ServicesSection';

export default function ServiceDetailModal({ service, isOpen, onClose, onStartProject }) {
  if (!isOpen || !service) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', padding: '36px', maxHeight: '90vh', overflowY: 'auto' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details modal"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '22px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'rgba(41, 150, 255, 0.12)',
                border: '1px solid rgba(41, 150, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {renderServiceIcon(service.icon, service.id, 26, '#2996FF')}
            </div>
            <div>
              <span className="badge badge-brand" style={{ marginBottom: '6px' }}>NEXVORA Service Spec</span>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--text-primary)', margin: 0 }}>{service.title}</h2>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>
          {service.summary}
        </p>

        <button
          type="button"
          onClick={() => {
            onClose();
            onStartProject(service.id);
          }}
          className="btn btn-md btn-primary"
          style={{ marginBottom: '26px' }}
        >
          {service.ctaText} <ArrowRight size={16} />
        </button>

        {service.capabilities && service.capabilities.length > 0 && (
          <div style={{ marginBottom: '26px' }}>
            <h4 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={18} color="#2996FF" />
              Core Capabilities
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
              {service.capabilities.map((cap, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-surface-elevated)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <CheckCircle size={16} color="#10B981" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{cap}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {service.workflow && service.workflow.length > 0 && (
          <div style={{ marginBottom: '26px' }}>
            <h4 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Workflow size={18} color="#A12CFF" />
              Engineering Workflow
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              {service.workflow.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span style={{ fontSize: '0.86rem', padding: '6px 12px', borderRadius: '6px', background: 'rgba(41, 150, 255, 0.10)', border: '1px solid rgba(41, 150, 255, 0.25)', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {idx + 1}. {step}
                  </span>
                  {idx < service.workflow.length - 1 && <span style={{ color: 'var(--text-muted)' }}>→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <div className="modal-grid-2" style={{ marginBottom: '24px' }}>
          {service.deliverables && (
            <div style={{ background: 'var(--bg-surface-elevated)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <h5 style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <PackageCheck size={16} color="#2996FF" /> Expected Deliverables
              </h5>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                {service.deliverables}
              </p>
            </div>
          )}

          {service.useCases && (
            <div style={{ background: 'var(--bg-surface-elevated)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <h5 style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                Target Business Use Cases
              </h5>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                {service.useCases}
              </p>
            </div>
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Ready to scope this capability with NEXVORA?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartProject(service.id);
            }}
            className="btn btn-md btn-primary"
          >
            {service.ctaText} Now <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
