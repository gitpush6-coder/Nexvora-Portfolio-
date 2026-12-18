import React from 'react';
import { ArrowRight, MessageSquare, Phone, Mail, Sparkles } from 'lucide-react';
import { NEXVORA_BRAND } from '../config/nexvoraBrand';

export default function FinalCta({ onOpenContact }) {
  return (
    <section id="contact" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div
          className="card"
          style={{
            padding: '40px 24px',
            textAlign: 'center',
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(161, 44, 255, 0.16) 0%, rgba(41, 150, 255, 0.08) 38%, var(--bg-surface-card) 78%)',
            border: '1px solid rgba(41, 150, 255, 0.28)',
            borderRadius: '18px',
            boxShadow: 'var(--shadow-card)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px', margin: '0 auto' }}>
            <div className="section-badge" style={{ marginBottom: '12px' }}>
              <Sparkles size={13} />
              <span>NEXVORA TECH INDIA • Start Your Build</span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.8rem, 2.8vw + 0.8rem, 2.5rem)', marginBottom: '12px', color: 'var(--text-primary)', lineHeight: 1.18 }}>
              Have an idea? <span className="text-gradient-brand">Let&apos;s engineer it.</span>
            </h2>

            <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
              Connect with NEXVORA TECH INDIA to discuss custom software, modern web platforms, mobile applications,
              or business workflow automation.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <button
                type="button"
                onClick={() => onOpenContact('')}
                className="btn btn-md btn-primary"
              >
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </button>

              <a
                href={NEXVORA_BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md btn-whatsapp"
              >
                <MessageSquare size={16} />
                <span>WhatsApp</span>
              </a>

              <a
                href={NEXVORA_BRAND.phoneHref}
                className="btn btn-md btn-secondary"
              >
                <Phone size={15} />
                <span>{NEXVORA_BRAND.phone}</span>
              </a>

              <a
                href={NEXVORA_BRAND.emailHref}
                className="btn btn-md btn-outline"
              >
                <Mail size={15} />
                <span>Email Us</span>
              </a>
            </div>

            <div style={{ marginTop: '20px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Official Contact: {NEXVORA_BRAND.email} • {NEXVORA_BRAND.phone}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
