import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { NEXVORA_BRAND } from '../config/nexvoraBrand';

export default function LegalModal({ type, isOpen, onClose }) {
  if (!isOpen || !type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '32px' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal information modal"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(41, 150, 255, 0.12)',
              border: '1px solid rgba(41, 150, 255, 0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--brand-primary)',
            }}
          >
            {isPrivacy ? <ShieldCheck size={20} /> : <FileText size={20} />}
          </div>
          <div>
            <span className="badge badge-brand" style={{ fontSize: '10px', marginBottom: '4px' }}>
              {NEXVORA_BRAND.fullTitle}
            </span>
            <h2 style={{ fontSize: '1.35rem', margin: 0 }}>
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
          </div>
        </div>

        {isPrivacy ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <p>
              {NEXVORA_BRAND.fullTitle} collects contact details submitted voluntarily through our inquiry form (such as name, email, phone number, company name, and project brief) solely to respond to consultation requests.
            </p>
            <p>
              We do not sell or rent submitted contact information to third parties. Submitted inquiries are reviewed strictly for project scoping and client communication.
            </p>
            <p>
              For privacy questions or data removal requests, contact{' '}
              <a href={NEXVORA_BRAND.emailHref} style={{ color: 'var(--brand-primary)', textDecoration: 'underline' }}>
                {NEXVORA_BRAND.email}
              </a>{' '}
              or call{' '}
              <a href={NEXVORA_BRAND.phoneHref} style={{ color: 'var(--brand-primary)' }}>
                {NEXVORA_BRAND.phone}
              </a>.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <p>
              Information presented on this website by {NEXVORA_BRAND.fullTitle} is for informational and project consultation purposes. Project scope, timelines, and deliverables are governed by formal written agreements executed with clients.
            </p>
            <p>
              All Nexvora brand marks and original website content remain the property of {NEXVORA_BRAND.fullTitle}.
            </p>
            <p>
              For commercial inquiries, please reach out to{' '}
              <a href={NEXVORA_BRAND.emailHref} style={{ color: 'var(--brand-primary)', textDecoration: 'underline' }}>
                {NEXVORA_BRAND.email}
              </a>.
            </p>
          </div>
        )}

        <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose} className="btn btn-sm btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
