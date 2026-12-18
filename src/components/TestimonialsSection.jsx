import React from 'react';
import { Quote, Building2 } from 'lucide-react';

export default function TestimonialsSection({ testimonials = null }) {
  const list = (testimonials && testimonials.length > 0 ? testimonials : []).filter(
    (t) => t.visible !== false
  );

  if (list.length === 0) return null;

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>Client Endorsements • Editable Slots</span>
          </div>
          <h2 className="section-title">
            Client Trust &amp; <span className="text-gradient-brand">Feedback Showcase</span>
          </h2>
          <p className="section-subtitle">
            Verified client endorsements and delivery feedback managed cleanly through the NEXVORA CMS.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {list.map((t, idx) => (
            <div
              key={t.id || idx}
              className="card card-interactive"
              style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <Quote size={22} color="#2996FF" style={{ opacity: 0.7, marginBottom: '10px' }} />
                <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.58, marginBottom: '14px' }}>
                  "{t.quote || t.review}"
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                  {t.author || t.clientName}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                  <Building2 size={13} color="var(--text-muted)" />
                  <span>{t.company}</span>
                </div>
                {t.service && (
                  <div style={{ marginTop: '8px' }}>
                    <span className="badge badge-brand" style={{ fontSize: '10px', padding: '3px 8px' }}>
                      {t.service}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
