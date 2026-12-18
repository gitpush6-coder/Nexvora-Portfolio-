import React from 'react';
import { X, CheckCircle2, ArrowRight, Code, TrendingUp } from 'lucide-react';

export default function CaseStudyModal({ project, isOpen, onClose, onStartProject }) {
  if (!isOpen || !project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '820px', padding: '36px' }}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project blueprint modal"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '22px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
            <span className="badge badge-brand">{project.badge || project.category}</span>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Domain: {project.industry}</span>
          </div>

          <h2 style={{ fontSize: '1.7rem', color: 'var(--text-primary)', marginBottom: '12px', lineHeight: 1.25 }}>
            {project.title}
          </h2>

          <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.62, margin: 0 }}>
            {project.summary}
          </p>
        </div>

        <div className="modal-grid-2" style={{ marginBottom: '24px' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.22)', padding: '18px', borderRadius: '10px' }}>
            <div style={{ fontSize: '11.5px', color: '#F87171', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '8px' }}>
              Business Challenge
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.55, margin: 0 }}>
              {project.problem}
            </p>
          </div>

          <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.22)', padding: '18px', borderRadius: '10px' }}>
            <div style={{ fontSize: '11.5px', color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '8px' }}>
              Engineered Solution
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.55, margin: 0 }}>
              {project.solution}
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
            Key Capabilities &amp; Modules
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
            {(project.features || []).map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-surface-elevated)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <CheckCircle2 size={16} color="#2996FF" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code size={18} color="#2996FF" /> Technology Stack
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(project.techStack || []).map((tech, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '12px',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-medium)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div style={{ background: 'linear-gradient(120deg, rgba(161, 44, 255, 0.10) 0%, rgba(41, 150, 255, 0.10) 100%)', border: '1px solid rgba(41, 150, 255, 0.28)', padding: '20px', borderRadius: '12px', marginBottom: '26px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <TrendingUp size={18} color="#2996FF" />
            <h5 style={{ fontSize: '1rem', color: 'var(--text-primary)', margin: 0 }}>Expected / Documented Outcome</h5>
          </div>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
            {project.outcome}
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Need a similar custom system built by NEXVORA?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="btn btn-md btn-primary"
          >
            Start a Similar Project <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
