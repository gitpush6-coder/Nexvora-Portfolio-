import React, { useState, useRef } from 'react';
import NexvoraLogo from './NexvoraLogo';
import { NEXVORA_BRAND } from '../config/nexvoraBrand';
import { Mail, Phone, MapPin, ArrowUp, MessageSquare } from 'lucide-react';

export default function Footer({ onOpenContact, onOpenAdmin, onOpenLegal, theme = 'dark' }) {
  const [clickCount, setClickCount] = useState(0);
  const [showClickBadge, setShowClickBadge] = useState(false);
  const timerRef = useRef(null);

  const handleLogoClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);
    setShowClickBadge(true);

    if (timerRef.current) clearTimeout(timerRef.current);

    if (nextCount >= 5) {
      setClickCount(0);
      setShowClickBadge(false);
      if (onOpenAdmin) onOpenAdmin();
    } else {
      timerRef.current = setTimeout(() => {
        setClickCount(0);
        setShowClickBadge(false);
      }, 2500);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'Industries', href: '#industries' },
    { label: 'FAQ', href: '#faq' },
  ];

  const engineeringServices = [
    'Website Development',
    'Custom Software',
    'Mobile Applications',
    'UI / UX Design',
  ];

  const solutionsServices = [
    'AI & Automation',
    'WhatsApp / API Integration',
    'Payment Integration',
    'QA & Testing',
  ];

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        paddingTop: '34px',
        paddingBottom: '24px',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 0.85fr 1fr 1.05fr 1.25fr',
            gap: '24px',
            marginBottom: '24px',
            alignItems: 'start',
          }}
          className="footer-grid"
        >
          {/* Brand Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              onClick={handleLogoClick}
              title="NEXVORA TECH INDIA"
              style={{
                cursor: 'pointer',
                position: 'relative',
                display: 'inline-block',
                width: 'fit-content',
                userSelect: 'none',
              }}
            >
              <NexvoraLogo size={42} theme={theme} />
              {showClickBadge && clickCount > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-22px',
                    left: 0,
                    fontSize: '9px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '10px',
                    background: clickCount >= 4 ? '#10B981' : 'var(--brand-gradient)',
                    color: '#FFFFFF',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    zIndex: 20,
                  }}
                >
                  {clickCount >= 5 ? 'Opening Admin...' : `Admin Gate: ${clickCount}/5`}
                </div>
              )}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0, maxWidth: '280px' }}>
              Engineering custom software, high-performing web platforms, mobile apps, and intelligent business automations.
            </p>
            <div>
              <span className="badge badge-brand" style={{ fontSize: '10px', padding: '4px 9px' }}>
                NEXVORA • TECH INDIA
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0 }}>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Engineering
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0 }}>
              {engineeringServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Solutions &amp; QA
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0 }}>
              {solutionsServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Direct Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={13} color="#2996FF" style={{ flexShrink: 0 }} />
                <a href={NEXVORA_BRAND.emailHref} style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>
                  {NEXVORA_BRAND.email}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={13} color="#2996FF" style={{ flexShrink: 0 }} />
                <a href={NEXVORA_BRAND.phoneHref} style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  {NEXVORA_BRAND.phone}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageSquare size={13} color="#25D366" style={{ flexShrink: 0 }} />
                <a href={NEXVORA_BRAND.whatsappHref} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  WhatsApp Consultation
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={13} color="#A12CFF" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {NEXVORA_BRAND.location}
                </span>
              </div>
            </div>

            <div style={{ marginTop: '12px' }}>
              <button
                type="button"
                onClick={() => onOpenContact('')}
                className="btn btn-sm btn-outline"
                style={{ width: '100%', fontSize: '0.76rem', padding: '7px 12px' }}
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>© {new Date().getFullYear()} NEXVORA TECH INDIA. All rights reserved.</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('privacy')}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.75rem', padding: 0 }}
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegal && onOpenLegal('terms')}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.75rem', padding: 0 }}
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={scrollToTop}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--brand-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 600,
                padding: 0,
              }}
            >
              Back to Top <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1040px) {
          .footer-grid { grid-template-columns: 1.4fr 1fr 1fr !important; gap: 20px !important; }
        }
        @media (max-width: 720px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 20px !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 22px !important; }
        }
      `}</style>
    </footer>
  );
}
