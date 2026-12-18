import React, { useState, useEffect } from 'react';
import NexvoraLogo from './NexvoraLogo';
import { NEXVORA_BRAND } from '../config/nexvoraBrand';
import { MessageSquare, ArrowRight, Menu, X, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Industries', href: '#industries', id: 'industries' },
  { label: 'Tech Stack', href: '#tech', id: 'tech' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenContact, theme = 'dark', onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.94)' : 'rgba(8, 9, 13, 0.90)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.10)',
          boxShadow: theme === 'light' ? '0 2px 14px rgba(15, 23, 42, 0.05)' : 'none',
          padding: isScrolled ? '10px 0' : '13px 0',
        }}
      >
        {/* Subtle Bottom Purple-to-Blue Accent Line */}
        <div
          style={{
            position: 'absolute',
            bottom: '-1px',
            left: '15%',
            right: '15%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent 0%, rgba(161, 44, 255, 0.75) 35%, rgba(41, 150, 255, 0.85) 65%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
          >
            <NexvoraLogo size={38} theme={theme} />
          </a>

          <nav
            style={{ display: 'flex', alignItems: 'center', gap: '18px' }}
            className="desktop-nav"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const defaultColor = theme === 'light' ? '#334155' : '#A5A9B8';
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    position: 'relative',
                    fontSize: '0.84rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#2996FF' : defaultColor,
                    transition: 'color 0.2s ease',
                    padding: '6px 2px',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = '#2996FF';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = defaultColor;
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: 'var(--brand-gradient)',
                        borderRadius: '2px',
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div
            style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
            className="desktop-actions"
          >
            <a
              href={NEXVORA_BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-whatsapp"
              style={{ fontSize: '0.80rem', padding: '7px 14px', borderRadius: '8px' }}
              title="Instant WhatsApp Consultation"
            >
              <MessageSquare size={14} color="#FFFFFF" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Dark/Light Mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: theme === 'light' ? '#F1F5F9' : 'rgba(255, 255, 255, 0.05)',
                color: theme === 'light' ? '#0F172A' : '#FFFFFF',
                border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.14)' : '1px solid rgba(255, 255, 255, 0.14)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flexShrink: 0,
              }}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="btn btn-sm btn-primary"
              style={{ fontSize: '0.80rem', fontWeight: 700, padding: '8px 16px', borderRadius: '8px' }}
            >
              <span>Start a Project</span>
              <ArrowRight size={14} color="#FFFFFF" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle navigation"
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: theme === 'light' ? '#0F172A' : '#FFFFFF',
              cursor: 'pointer',
              padding: '6px',
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '62px',
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: theme === 'light' ? '#FFFFFF' : '#08090D',
            borderTop: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.10)',
            zIndex: 999,
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const linkColor = isActive ? '#2996FF' : (theme === 'light' ? '#0F172A' : '#A5A9B8');
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: isActive ? 700 : 500,
                    color: linkColor,
                    padding: '8px 0',
                    borderBottom: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.06)' : '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{link.label}</span>
                  {isActive && <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--brand-gradient)' }} />}
                </a>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginTop: '24px',
              paddingTop: '16px',
              borderTop: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.10)',
            }}
          >
            <a
              href={NEXVORA_BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-md btn-whatsapp"
              style={{ width: '100%' }}
            >
              <MessageSquare size={16} />
              <span>WhatsApp Consultation</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              className="btn btn-md btn-secondary"
              style={{ width: '100%' }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="btn btn-md btn-primary"
              style={{ width: '100%' }}
            >
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1080px) {
          .desktop-nav { gap: 12px !important; }
          .desktop-nav a { font-size: 0.78rem !important; }
        }
        @media (max-width: 920px) {
          .desktop-nav, .desktop-actions { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </>
  );
}
