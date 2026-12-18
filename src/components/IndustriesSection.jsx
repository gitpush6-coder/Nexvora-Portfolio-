import React from 'react';
import { ShoppingCart, GraduationCap, HeartPulse, Briefcase, Rocket, ArrowRight } from 'lucide-react';

export default function IndustriesSection({ onOpenContact }) {
  const industries = [
    {
      icon: <ShoppingCart size={24} color="#2996FF" />,
      title: 'Retail & E-Commerce',
      challenges: 'Checkout friction, inventory sync issues across channels, and manual customer order updates.',
      solution: 'Custom storefronts, WhatsApp Cloud API order alerts, payment gateway flows, and unified inventory tracking.',
    },
    {
      icon: <GraduationCap size={24} color="#A12CFF" />,
      title: 'Education & EdTech',
      challenges: 'Manual student tracking, delayed fee notifications, and fragmented course portals.',
      solution: 'Custom LMS portals, automated fee payment links, and structured student progress dashboards.',
    },
    {
      icon: <HeartPulse size={24} color="#2996FF" />,
      title: 'Healthcare & Clinics',
      challenges: 'Appointment scheduling bottlenecks, manual report sharing, and disjointed patient follow-ups.',
      solution: 'Booking portals, automated WhatsApp notifications, secure record workflows, and clinic CRMs.',
    },
    {
      icon: <Briefcase size={24} color="#A12CFF" />,
      title: 'Corporate & Field Ops',
      challenges: 'Disconnected field teams, delayed job sign-offs, and manual invoice reconciliation.',
      solution: 'Offline-capable mobile field apps, role-based approval workflows, and automated invoicing.',
    },
    {
      icon: <Rocket size={24} color="#2996FF" />,
      title: 'Startups & Scaleups',
      challenges: 'Need to ship a dependable MVP quickly without accumulating fragile technical debt.',
      solution: 'Focused MVP sprint engineering, clean modular codebases, and scalable cloud architecture.',
    },
  ];

  return (
    <section id="industries" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>Industries &amp; Domains</span>
          </div>
          <h2 className="section-title">
            Engineering Solutions For <span className="text-gradient-brand">Real Business Domains</span>
          </h2>
          <p className="section-subtitle">
            We tailor software architecture to solve concrete operational challenges across diverse industries.
          </p>
        </div>

        <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px' }}>
          {industries.map((ind, idx) => (
            <div key={idx} className="card card-interactive" style={{ padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      background: 'rgba(41, 150, 255, 0.10)',
                      border: '1px solid rgba(41, 150, 255, 0.24)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {ind.icon}
                  </div>
                  <h3 style={{ fontSize: '1.02rem', color: 'var(--text-primary)' }}>{ind.title}</h3>
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '10px', color: '#F87171', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginBottom: '2px' }}>
                    Challenge
                  </div>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.45, margin: 0 }}>
                    {ind.challenges}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '10px', color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginBottom: '2px' }}>
                    NEXVORA Solution
                  </div>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-primary)', lineHeight: 1.45, margin: 0 }}>
                    {ind.solution}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '14px', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => onOpenContact('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand-primary)',
                    padding: 0,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  Discuss {ind.title.split(' ')[0]} <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
