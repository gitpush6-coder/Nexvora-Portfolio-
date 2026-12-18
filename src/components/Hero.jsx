import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Globe, Layers, CreditCard, MessageSquare, ExternalLink, Activity } from 'lucide-react';

const SOLUTIONS_TABS = [
  {
    id: 'web',
    serviceId: 'website-development',
    label: 'Web Platforms',
    icon: Globe,
    title: 'Modern Web Apps & Business Portals',
    subtitle: 'Responsive · SEO Architecture',
    metric: 'Modern Stack',
    description: 'Fast, responsive web applications built with React, clean CSS architecture, and search-ready structure.',
    tags: ['React 19', 'Vite', 'Firestore', 'Responsive UI'],
  },
  {
    id: 'erp',
    serviceId: 'custom-software',
    label: 'Custom Software',
    icon: Layers,
    title: 'Custom CRM & Workflow Portals',
    subtitle: 'Role Access · Modular Data',
    metric: 'Scalable Core',
    description: 'Tailored business software engineered for operational workflows, role permissions, inventory, and reporting.',
    tags: ['Node.js', 'PostgreSQL', 'REST APIs', 'RBAC'],
  },
  {
    id: 'payment',
    serviceId: 'payment-integration',
    label: 'Payment APIs',
    icon: CreditCard,
    title: 'Payment Gateway & Billing Integrations',
    subtitle: 'Webhooks · Checkout Flows',
    metric: 'Verified Flow',
    description: 'Integration for Razorpay, Stripe, automated invoicing, recurring billing, and UPI checkout collections.',
    tags: ['Razorpay', 'Stripe', 'Webhooks', 'UPI Flows'],
  },
  {
    id: 'ai',
    serviceId: 'whatsapp-api',
    label: 'AI & WhatsApp',
    icon: MessageSquare,
    title: 'WhatsApp Cloud API & Automation',
    subtitle: 'Workflows · Lead Routing',
    metric: 'Automated Sync',
    description: 'Official Meta WhatsApp Business Cloud API integration, structured auto-replies, and CRM lead routing.',
    tags: ['WhatsApp API', 'LLM Workflows', 'Webhooks', 'Node.js'],
  },
];

export default function Hero({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState(SOLUTIONS_TABS[0]);

  return (
    <section
      id="home"
      style={{
        paddingTop: '96px',
        paddingBottom: '48px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '620px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(161, 44, 255, 0.14) 0%, rgba(41, 150, 255, 0.08) 45%, rgba(8, 9, 13, 0) 75%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '36px', alignItems: 'center' }} className="hero-grid">
          <div style={{ minWidth: 0 }}>
            <div className="section-badge">
              <span className="badge-dot" style={{ backgroundColor: '#2996FF', animation: 'pulse 2s infinite' }} />
              <span>NEXVORA • TECH INDIA</span>
            </div>

            <h1 style={{ marginBottom: '16px', lineHeight: 1.14, letterSpacing: '-0.025em', fontSize: 'clamp(1.72rem, 3.2vw + 0.65rem, 3.25rem)', overflowWrap: 'break-word' }}>
              Building Scalable <span className="text-gradient-brand">Digital Solutions</span> &amp; Custom Software For Modern Businesses
            </h1>

            <p style={{ fontSize: '1.04rem', lineHeight: 1.62, color: 'var(--text-secondary)', marginBottom: '26px', maxWidth: '640px' }}>
              NEXVORA TECH INDIA engineers custom business software, responsive web platforms, cross-platform mobile applications,
              WhatsApp Business API workflows, payment gateway integrations, and practical AI automation.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '26px' }}>
              <button
                type="button"
                onClick={() => onOpenContact('')}
                className="btn btn-md btn-primary"
              >
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </button>

              <a href="#projects" className="btn btn-md btn-secondary">
                <span>Explore Capabilities</span>
              </a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={14} color="#2996FF" />
                <span>Transparent Delivery Roadmap</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={14} color="#A12CFF" />
                <span>Custom Architecture (No Templates)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={14} color="#10B981" />
                <span>Dedicated Post-Launch Support</span>
              </div>
            </div>
          </div>

          {/* Interactive Solutions Hub */}
          <div style={{ position: 'relative', minWidth: 0, maxWidth: '100%' }}>
            <div
              style={{
                borderRadius: '16px',
                background: 'var(--bg-surface-card)',
                border: '1px solid var(--border-medium)',
                boxShadow: 'var(--shadow-card)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 18px',
                  borderBottom: '1px solid var(--border-subtle)',
                  background: 'rgba(255, 255, 255, 0.02)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
                  <span
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      marginLeft: '6px',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    nexvora-tech-india // solutions-hub
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#2996FF',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <Activity size={13} style={{ animation: 'pulse 1.8s infinite' }} />
                  <span>READY</span>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border-subtle)',
                  background: 'rgba(255, 255, 255, 0.01)',
                  overflowX: 'auto',
                  scrollbarWidth: 'none',
                }}
              >
                {SOLUTIONS_TABS.map((tab) => {
                  const isActive = activeTab.id === tab.id;
                  const TabIcon = tab.icon;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 14px',
                        fontSize: '12.5px',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? 'var(--brand-primary)' : 'var(--text-secondary)',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: isActive ? '2px solid var(--brand-primary)' : '2px solid transparent',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'all var(--transition-fast)',
                      }}
                    >
                      <TabIcon size={14} color={isActive ? 'var(--brand-primary)' : 'currentColor'} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ padding: '18px' }}>
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          background: 'rgba(41, 150, 255, 0.12)',
                          border: '1px solid rgba(41, 150, 255, 0.28)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--brand-primary)',
                          flexShrink: 0,
                        }}
                      >
                        <activeTab.icon size={19} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--text-primary)', margin: 0, lineHeight: 1.3 }}>
                          {activeTab.title}
                        </h4>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {activeTab.subtitle}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '3px 9px',
                        borderRadius: '6px',
                        background: 'rgba(161, 44, 255, 0.12)',
                        border: '1px solid rgba(161, 44, 255, 0.3)',
                        color: '#C084FC',
                        fontSize: '11px',
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      {activeTab.metric}
                    </div>
                  </div>

                  <p style={{ fontSize: '12.5px', lineHeight: 1.55, color: 'var(--text-secondary)', margin: 0 }}>
                    {activeTab.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {activeTab.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '11px',
                          fontWeight: 500,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: 'var(--bg-surface-elevated)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', paddingTop: '4px' }}>
                  <a
                    href="#services"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span>Explore Services</span>
                    <ExternalLink size={13} />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenContact(activeTab.serviceId)}
                    className="btn btn-sm btn-primary"
                    style={{ fontSize: '12.5px', padding: '8px 16px' }}
                  >
                    <span>Inquire Solution</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </section>
  );
}
