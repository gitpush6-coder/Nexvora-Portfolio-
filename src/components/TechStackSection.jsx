import React from 'react';
import { Code, Server, Database, Smartphone, Cloud, CheckCheck, Sparkles, ShieldCheck } from 'lucide-react';

export default function TechStackSection() {
  const categories = [
    {
      id: 'frontend',
      name: 'Frontend',
      icon: <Code size={19} />,
      techs: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'backend',
      name: 'Backend & APIs',
      icon: <Server size={19} />,
      techs: ['Node.js', 'Express.js', 'REST APIs', 'Webhooks', 'Role-Based Access (RBAC)', 'Modular Services'],
    },
    {
      id: 'database',
      name: 'Databases & Storage',
      icon: <Database size={19} />,
      techs: ['Cloud Firestore', 'PostgreSQL', 'MongoDB', 'Redis Caching', 'Cloud Storage'],
    },
    {
      id: 'mobile',
      name: 'Mobile Engineering',
      icon: <Smartphone size={19} />,
      techs: ['React Native', 'Android', 'iOS', 'Cross-Platform UI', 'Offline Local Sync'],
    },
    {
      id: 'cloud',
      name: 'Cloud & Deployment',
      icon: <Cloud size={19} />,
      techs: ['Firebase', 'Vercel / Netlify', 'AWS Infrastructure', 'Docker', 'CI/CD Workflows', 'SSL & DNS'],
    },
    {
      id: 'testing',
      name: 'Testing & QA',
      icon: <CheckCheck size={19} />,
      techs: ['Functional QA', 'Regression Testing', 'API Payload Checks', 'Responsive Audits', 'Performance Checks'],
    },
    {
      id: 'ai-integrations',
      name: 'AI & Integrations',
      icon: <Sparkles size={19} />,
      techs: ['WhatsApp Cloud API', 'Razorpay / Stripe', 'LLM Integrations', 'Workflow Automation', 'Document Parsing'],
    },
    {
      id: 'security',
      name: 'Security Standards',
      icon: <ShieldCheck size={19} />,
      techs: ['Firebase Auth', 'JWT & OAuth 2.0', 'HTTPS / TLS', 'Role Permissions', 'Audit Trails'],
    },
  ];

  return (
    <section id="tech" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>Technology Stack</span>
          </div>
          <h2 className="section-title">
            Engineered With Modern, <span className="text-gradient-brand">Dependable Technologies</span>
          </h2>
          <p className="section-subtitle">
            Technology selections focused on maintainability, responsive performance, and clean integration.
          </p>
        </div>

        <div className="tech-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="card card-interactive"
              style={{
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      background: 'rgba(41, 150, 255, 0.10)',
                      border: '1px solid rgba(41, 150, 255, 0.24)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#2996FF',
                    }}
                  >
                    {cat.icon}
                  </div>
                  <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{cat.name}</h3>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {cat.techs.map((tech, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '11px',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: 'var(--bg-canvas)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-secondary)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '12px', borderTop: '1px solid var(--border-subtle)', paddingTop: '8px', fontSize: '10px', color: 'var(--text-muted)' }}>
                NEXVORA TECH INDIA Standard
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
