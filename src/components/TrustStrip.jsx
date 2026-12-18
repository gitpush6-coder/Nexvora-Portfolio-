import React from 'react';
import { CheckCircle2, Users2, Clock, Shield } from 'lucide-react';

export default function TrustStrip() {
  const metrics = [
    {
      icon: <CheckCircle2 size={18} color="#2996FF" />,
      number: 'Custom Built',
      label: 'Tailored Engineering',
      subtext: 'Architected to your workflow',
    },
    {
      icon: <Shield size={18} color="#A12CFF" />,
      number: '7-Stage',
      label: 'Structured Delivery',
      subtext: 'From analysis to post-launch',
    },
    {
      icon: <Users2 size={18} color="#2996FF" />,
      number: 'End-to-End',
      label: 'Full-Stack Solutions',
      subtext: 'Software, web, mobile & AI',
    },
    {
      icon: <Clock size={18} color="#10B981" />,
      number: 'Dedicated',
      label: 'Post-Launch Support',
      subtext: 'Reliable maintenance & updates',
    },
  ];

  return (
    <section
      style={{
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
        padding: '18px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            alignItems: 'center',
          }}
          className="trust-grid"
        >
          {metrics.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '6px 12px',
                borderRight: idx !== 3 ? '1px solid var(--border-subtle)' : 'none',
              }}
              className="trust-item"
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(41, 150, 255, 0.10)',
                  border: '1px solid rgba(41, 150, 255, 0.24)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1.15 }}>
                  {item.number}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '1px' }}>
                  {item.subtext}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .trust-item { border-right: none !important; }
        }
        @media (max-width: 540px) {
          .trust-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
