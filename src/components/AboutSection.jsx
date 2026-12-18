import React from 'react';
import { CheckCircle, Code2, Eye, Cpu, Headphones, ArrowRight, Sparkles } from 'lucide-react';

export default function AboutSection({ onOpenContact }) {
  const differentiators = [
    {
      icon: <Code2 size={18} color="#2996FF" />,
      title: '100% Custom Engineering',
      desc: 'We write bespoke software tailored to your operational workflows rather than forcing rigid generic templates.',
      image: '/images/differentiators/custom-engineering.jpg',
    },
    {
      icon: <Eye size={18} color="#A12CFF" />,
      title: 'Transparent Delivery',
      desc: 'Regular milestone reviews, clear sprint tracking, and direct communication keep stakeholders aligned at every step.',
      image: '/images/differentiators/transparent-delivery.jpg',
    },
    {
      icon: <Cpu size={18} color="#2996FF" />,
      title: 'Scalable Architecture',
      desc: 'Clean modular codebases, structured database schemas, and cloud-ready backends engineered to grow with your business.',
      image: '/images/differentiators/enterprise-architecture.jpg',
    },
    {
      icon: <Headphones size={18} color="#A12CFF" />,
      title: 'Responsive Support',
      desc: 'Our team stays engaged post-launch with reliable technical support, monitoring, and continuous refinements.',
      image: '/images/differentiators/post-launch-support.jpg',
    },
    {
      icon: <CheckCircle size={18} color="#10B981" />,
      title: 'Structured QA Validation',
      desc: 'Multi-stage checks covering functional workflows, API payloads, cross-device UI, and security fundamentals before launch.',
      image: '/images/differentiators/quality-assurance.jpg',
    },
  ];

  const values = [
    { name: 'Quality', desc: 'Crafting maintainable, well-tested software without technical shortcuts.' },
    { name: 'Transparency', desc: 'Clear communication, realistic timelines, and honest scoping.' },
    { name: 'Innovation', desc: 'Applying modern frameworks, automation workflows, and practical AI.' },
    { name: 'Collaboration', desc: 'Working closely with your team as an aligned engineering partner.' },
    { name: 'Continuous Improvement', desc: 'Refining performance, usability, and reliability after release.' },
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: 'rgba(16, 18, 26, 0.55)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '32px', alignItems: 'center', marginBottom: '42px' }} className="about-grid">
          <div style={{ minWidth: 0 }}>
            <div className="section-badge" style={{ marginBottom: '12px' }}>
              <span>About NEXVORA • TECH INDIA</span>
            </div>
            <h2 style={{ marginBottom: '14px', lineHeight: 1.2, fontSize: 'clamp(1.7rem, 2.4vw + 0.6rem, 2.3rem)' }}>
              Engineering Reliable <span className="text-gradient-brand">Software &amp; Digital Platforms</span> For Modern Businesses
            </h2>
            <p style={{ marginBottom: '12px', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              <strong>NEXVORA (TECH INDIA)</strong> is a technology partner focused on engineering custom software,
              modern web platforms, cross-platform mobile apps, and intelligent business automations.
            </p>
            <p style={{ marginBottom: '20px', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              We connect business requirements with clean software architecture—combining modern frontend interfaces,
              scalable backend APIs, WhatsApp Business automation, and payment integrations to simplify complex operations.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => onOpenContact('')}
                className="btn btn-sm btn-primary"
                style={{ padding: '10px 18px', fontSize: '0.85rem' }}
              >
                Talk to Our Team <ArrowRight size={14} />
              </button>
              <a href="#process" className="btn btn-sm btn-secondary" style={{ padding: '10px 16px', fontSize: '0.85rem' }}>
                View Our 7-Stage Process
              </a>
            </div>
          </div>

          <div className="card" style={{ padding: '22px', background: 'var(--bg-surface-card)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} color="#2996FF" />
              Core Engineering Values
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {values.map((val, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--brand-gradient)', margin: '7px 0 0 0', flexShrink: 0 }} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{val.name}: </strong>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>{val.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Engineering • Design • QA • Support</div>
              <span className="badge badge-brand" style={{ fontSize: '10px', padding: '3px 8px' }}>NEXVORA TECH INDIA</span>
            </div>
          </div>
        </div>

        <div>
          <div className="section-header" style={{ marginBottom: '26px' }}>
            <h2 className="section-title">How NEXVORA Delivers Value</h2>
            <p className="section-subtitle">
              Practical engineering standards focused on clean execution, maintainability, and long-term reliability.
            </p>
          </div>

          <div
            className="differentiators-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '14px',
              alignItems: 'stretch',
            }}
          >
            {differentiators.map((diff, idx) => (
              <div
                key={idx}
                className="card differentiator-card"
                style={{
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  overflow: 'hidden',
                  borderRadius: '14px',
                  background: 'var(--bg-surface-card)',
                  border: '1px solid var(--border-medium)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                }}
              >
                <div style={{ position: 'relative', width: '100%', height: '115px', overflow: 'hidden', backgroundColor: '#08090D' }}>
                  <img
                    src={diff.image}
                    alt={diff.title}
                    className="differentiator-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                    loading="lazy"
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(8, 9, 13, 0.12) 0%, rgba(8, 9, 13, 0.78) 100%)',
                      pointerEvents: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '12px',
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'rgba(16, 18, 26, 0.92)',
                      border: '1px solid rgba(41, 150, 255, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2,
                    }}
                  >
                    {diff.icon}
                  </div>
                </div>

                <div style={{ padding: '14px 14px 16px 14px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h4 style={{ fontSize: '0.88rem', marginBottom: '6px', color: 'var(--text-primary)', fontWeight: 700, lineHeight: 1.35 }}>
                    {diff.title}
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                    {diff.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .differentiator-card:hover {
          border-color: rgba(41, 150, 255, 0.5) !important;
          transform: translateY(-3px);
          box-shadow: 0 12px 28px -5px rgba(41, 150, 255, 0.18) !important;
        }
        .differentiator-card:hover .differentiator-img { transform: scale(1.06); }
        @media (max-width: 1100px) {
          .differentiators-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
        @media (max-width: 768px) {
          .differentiators-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .differentiators-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
