import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection({ onOpenContact, faqs = null }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqList = (faqs && faqs.length > 0 ? faqs : []).filter((f) => f.published !== false);

  return (
    <section id="faq" className="section" style={{ backgroundColor: 'transparent' }}>
      <div className="container" style={{ maxWidth: '1120px' }}>
        <div className="section-header" style={{ marginBottom: '30px' }}>
          <div className="section-badge">
            <span>Pre-Sale &amp; Technical FAQ</span>
          </div>
          <h2 className="section-title">
            Answers to Common <span className="text-gradient-brand">Technical &amp; Delivery Queries</span>
          </h2>
          <p className="section-subtitle">
            Clear answers on how NEXVORA TECH INDIA scopes, builds, and supports software platforms.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.id || idx}
                className="faq-card"
                style={{
                  borderRadius: '12px',
                  background: isOpen ? 'var(--bg-surface-elevated)' : 'var(--bg-surface)',
                  border: isOpen ? '1px solid rgba(41, 150, 255, 0.5)' : '1px solid var(--border-subtle)',
                  boxShadow: isOpen ? '0 8px 24px -6px rgba(41, 150, 255, 0.16)' : 'none',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    padding: '17px 20px',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '7px',
                        background: isOpen ? 'var(--brand-gradient)' : 'rgba(41, 150, 255, 0.12)',
                        color: isOpen ? '#FFFFFF' : 'var(--brand-primary)',
                        fontSize: '12px',
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3
                      style={{
                        fontSize: '1rem',
                        color: isOpen ? 'var(--brand-primary)' : 'var(--text-primary)',
                        fontWeight: 600,
                        lineHeight: 1.4,
                        margin: 0,
                      }}
                    >
                      {faq.q || faq.question}
                    </h3>
                  </div>

                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen ? 'rgba(41, 150, 255, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                      border: isOpen ? '1px solid rgba(41, 150, 255, 0.32)' : '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? 'var(--brand-primary)' : 'var(--text-muted)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'all 0.25s ease',
                      flexShrink: 0,
                    }}
                  >
                    <ChevronDown size={17} />
                  </div>
                </button>

                {isOpen && (
                  <div
                    className="faq-answer-body"
                    style={{
                      padding: '14px 24px 20px 62px',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                      {faq.a || faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: '28px',
            textAlign: 'center',
            padding: '16px 24px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <HelpCircle size={18} color="var(--brand-primary)" />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Have a specific technical or custom software requirement?
          </span>
          <button
            type="button"
            onClick={() => onOpenContact('')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--brand-primary)',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              textDecoration: 'underline',
              padding: 0,
              marginLeft: '4px',
            }}
          >
            Ask Our Engineering Team Directly →
          </button>
        </div>
      </div>

      <style>{`
        .faq-card:hover { border-color: rgba(41, 150, 255, 0.4) !important; }
        @media (max-width: 640px) {
          .faq-card button { padding: 14px 16px !important; }
          .faq-answer-body { padding: 14px 16px 18px 16px !important; }
        }
      `}</style>
    </section>
  );
}
