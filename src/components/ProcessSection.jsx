import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Analysis',
    clientJourney: 'You share business objectives, operational bottlenecks, and technical expectations.',
    deliverables: 'Requirements specification, project scope, feasibility assessment, and user role definitions.',
  },
  {
    num: '02',
    title: 'Strategy',
    clientJourney: 'Review the proposed system architecture, technology stack, and sprint milestone roadmap.',
    deliverables: 'Architecture blueprint, database schema design, API plan, and phased delivery schedule.',
  },
  {
    num: '03',
    title: 'Design',
    clientJourney: 'Review interactive wireframes, NEXVORA-aligned UI systems, and responsive layouts.',
    deliverables: 'Wireframes, clickable prototypes, design tokens, and mobile-first interface specs.',
  },
  {
    num: '04',
    title: 'Development',
    clientJourney: 'Receive regular milestone demonstrations on staging environments with transparent progress.',
    deliverables: 'Modular frontend UI, backend APIs, database integrations, payment/WhatsApp workflows, and docs.',
  },
  {
    num: '05',
    title: 'QA & Testing',
    clientJourney: 'Review staging validation results and participate in structured user acceptance testing (UAT).',
    deliverables: 'Functional, API, responsive cross-device, regression, and security verification sign-off.',
  },
  {
    num: '06',
    title: 'Deployment',
    clientJourney: 'Approve production cutover and verify live domain, SSL, and environment configuration.',
    deliverables: 'Cloud hosting deployment, SSL/DNS setup, environment config, and production release.',
  },
  {
    num: '07',
    title: 'Support',
    clientJourney: 'Operate confidently with ongoing monitoring, maintenance, and iterative improvements.',
    deliverables: 'Bug resolution, uptime checks, performance tuning, and scheduled feature updates.',
  },
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="section" style={{ backgroundColor: 'rgba(16, 18, 26, 0.55)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>Delivery Framework • 7-Stage Process</span>
          </div>
          <h2 className="section-title">
            Transparent <span className="text-gradient-brand">7-Stage Roadmap</span> From Idea to Launch
          </h2>
          <p className="section-subtitle">
            Every NEXVORA TECH INDIA engagement follows a structured 7-step framework linking client checkpoints to concrete engineering deliverables.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '22px' }}>
          {STEPS.map((step, idx) => (
            <button
              type="button"
              key={step.num}
              onClick={() => setActiveStep(idx)}
              className="btn btn-sm"
              style={{
                background: activeStep === idx ? 'var(--brand-gradient)' : 'var(--bg-surface-elevated)',
                color: activeStep === idx ? '#FFFFFF' : 'var(--text-secondary)',
                borderColor: activeStep === idx ? 'transparent' : 'var(--border-medium)',
                fontWeight: 600,
                fontSize: '0.78rem',
                padding: '7px 13px',
                gap: '6px',
              }}
            >
              <span style={{ opacity: 0.85, fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>{step.num}</span>
              <span>{step.title}</span>
            </button>
          ))}
        </div>

        <div className="card" style={{ padding: '24px', background: 'var(--bg-surface-card)', border: '1px solid rgba(41, 150, 255, 0.25)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'center' }} className="process-details-grid">
            <div style={{ paddingRight: '16px', borderRight: '1px solid var(--border-subtle)', minWidth: 0 }} className="process-col-left">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                <span className="badge badge-brand" style={{ fontSize: '11px', padding: '3px 9px' }}>
                  Stage {STEPS[activeStep].num} • {STEPS[activeStep].title}
                </span>
                <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 600 }}>Client Checkpoint</span>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                What You Experience
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.58, marginBottom: '14px' }}>
                {STEPS[activeStep].clientJourney}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={15} color="#2996FF" />
                <span>Clear milestone visibility with zero guesswork</span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--brand-gradient)' }} />
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-secondary)', fontWeight: 700 }}>
                  Engineering Deliverables
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                What NEXVORA Delivers
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.58, marginBottom: '16px' }}>
                {STEPS[activeStep].deliverables}
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {activeStep > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="btn btn-sm btn-secondary"
                    style={{ padding: '7px 12px', fontSize: '0.78rem' }}
                  >
                    ← {STEPS[activeStep - 1].title}
                  </button>
                )}
                {activeStep < STEPS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="btn btn-sm btn-primary"
                    style={{ padding: '7px 12px', fontSize: '0.78rem' }}
                  >
                    Next: {STEPS[activeStep + 1].title} →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .process-details-grid { grid-template-columns: 1fr !important; gap: 22px !important; }
          .process-col-left {
            padding-right: 0 !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
            padding-bottom: 18px;
          }
        }
      `}</style>
    </section>
  );
}
