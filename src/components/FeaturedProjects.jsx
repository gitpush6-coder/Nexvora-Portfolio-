import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Code, Layers, Smartphone, Bot, Globe, MapPin } from 'lucide-react';

// Clearly labeled capability showcase templates (editable in Admin CMS; no invented client metrics)
export const PROJECTS_DATA = [
  {
    id: 'blueprint-web-platform',
    title: 'Corporate Web Platform Blueprint',
    category: 'Websites',
    industry: 'B2B & Enterprise (Template)',
    summary:
      'Editable showcase template for a high-speed corporate web platform with structured service pages, SEO metadata, and lead capture workflows.',
    problem:
      'Businesses relying on static or slow brochure sites struggle to present capabilities clearly and convert visitors into qualified inquiries.',
    solution:
      'Architected a modular React & Vite web platform featuring responsive layouts, structured service specifications, and direct inquiry routing.',
    features: [
      'Responsive multi-breakpoint layout across desktop, tablet, and mobile',
      'Lead qualification modal with structured scope capture',
      'Clean semantic HTML and search-ready metadata architecture',
      'Theme-ready UI system with accessible navigation',
    ],
    techStack: ['React.js', 'Vite', 'JavaScript', 'Cloud Firestore'],
    outcome: '[Editable Placeholder — Update with verified client project outcomes in Admin CMS.]',
    accentColor: '#2996FF',
    badge: 'WEBSITES',
  },
  {
    id: 'blueprint-ecommerce',
    title: 'Omnichannel Storefront & Checkout Architecture',
    category: 'Websites',
    industry: 'Retail & Commerce (Template)',
    summary:
      'Editable showcase template for modern e-commerce storefronts with fast catalog filtering, payment gateway integration, and order status workflows.',
    problem:
      'Fragmented online stores with clunky checkout steps cause customer drop-offs and manual order reconciliation bottlenecks.',
    solution:
      'Designed a clean storefront architecture integrating UPI/card checkout webhooks, inventory synchronization, and automated order alerts.',
    features: [
      'Category-based product catalog and responsive mobile checkout',
      'Razorpay / Stripe payment gateway & webhook integration',
      'Automated invoice and order confirmation workflows',
      'Structured inventory tracking and admin controls',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Payment APIs'],
    outcome: '[Editable Placeholder — Update with verified client project outcomes in Admin CMS.]',
    accentColor: '#A12CFF',
    badge: 'WEBSITES',
  },
  {
    id: 'blueprint-crm-suite',
    title: 'Custom CRM & Lead Operations Portal',
    category: 'Software',
    industry: 'Sales & Operations (Template)',
    summary:
      'Editable capability blueprint for centralized lead management, pipeline stage tracking, team assignments, and audit logging.',
    problem:
      'Teams tracking prospects across disconnected spreadsheets miss follow-ups and lack visibility into pipeline status.',
    solution:
      'Built a role-based CRM workflow centralizing incoming inquiries, follow-up reminders, status filters, and activity audit logs.',
    features: [
      'Multi-channel inquiry capture (Web Form, WhatsApp, Call, Email)',
      'Filterable pipeline status tracking and team assignment',
      'Follow-up scheduling and internal engineering notes',
      'Real-time synchronization and activity audit trail',
    ],
    techStack: ['React.js', 'Node.js', 'Firebase Auth', 'Firestore'],
    outcome: '[Editable Placeholder — Update with verified client project outcomes in Admin CMS.]',
    accentColor: '#2996FF',
    badge: 'SOFTWARE',
  },
  {
    id: 'blueprint-erp-workflow',
    title: 'Operations & Approval Workflow Suite',
    category: 'Software',
    industry: 'Operations & Logistics (Template)',
    summary:
      'Editable blueprint for internal ERP modules covering multi-department approvals, role permissions, and reporting dashboards.',
    problem:
      'Manual approval chains and scattered records slow down procurement, billing, and operational reporting.',
    solution:
      'Engineered a unified web portal with Role-Based Access Control (RBAC), structured approval queues, and exportable records.',
    features: [
      'Granular role-based access control and user permissions',
      'Structured inventory and approval audit histories',
      'Automated document generation and status tracking',
      'Executive overview dashboards for operations teams',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    outcome: '[Editable Placeholder — Update with verified client project outcomes in Admin CMS.]',
    accentColor: '#38BDF8',
    badge: 'SOFTWARE',
  },
  {
    id: 'blueprint-whatsapp-automation',
    title: 'WhatsApp Business API & Lead Automation',
    category: 'AI / Automation',
    industry: 'Customer Engagement (Template)',
    summary:
      'Editable blueprint for official WhatsApp Cloud API workflows enabling automated inquiry responses, catalog menus, and CRM sync.',
    problem:
      'Manual message handling delays customer replies and overwhelms support teams with repetitive status requests.',
    solution:
      'Integrated official WhatsApp Business Cloud API webhooks with structured interactive menus and automated CRM lead logging.',
    features: [
      'Interactive WhatsApp menus and template message triggers',
      'Real-time webhook routing to internal CRM pipelines',
      'Automated appointment and order status notifications',
      'Seamless escalation to human support representatives',
    ],
    techStack: ['WhatsApp Cloud API', 'Node.js', 'Webhooks', 'AI Workflows'],
    outcome: '[Editable Placeholder — Update with verified client project outcomes in Admin CMS.]',
    accentColor: '#10B981',
    badge: 'AI / AUTOMATION',
  },
  {
    id: 'blueprint-mobile-field',
    title: 'Cross-Platform Field Operations Mobile App',
    category: 'Mobile Apps',
    industry: 'Field Services (Template)',
    summary:
      'Editable blueprint for Android & iOS field service applications featuring offline-capable task lists, status sync, and digital sign-off.',
    problem:
      'Field personnel in low-connectivity areas struggle with delayed updates and paper-based job completion forms.',
    solution:
      'Designed a cross-platform mobile architecture with local caching, automatic background sync, and instant dispatch notifications.',
    features: [
      'Offline-first local task storage with automatic sync',
      'Real-time job assignment and status updates',
      'Digital customer sign-off and photo attachment capture',
      'Push notification alerts for urgent dispatches',
    ],
    techStack: ['React Native', 'Android / iOS', 'Node.js', 'REST APIs'],
    outcome: '[Editable Placeholder — Update with verified client project outcomes in Admin CMS.]',
    accentColor: '#A12CFF',
    badge: 'MOBILE APPS',
  },
];

const isSafeHttpUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url.trim());

export default function FeaturedProjects({ onSelectProject, projects = null }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const projectList = Array.isArray(projects) ? projects : PROJECTS_DATA;
  const filters = ['All', 'Websites', 'Software', 'AI / Automation', 'Mobile Apps'];

  const filteredProjects =
    activeFilter === 'All' ? projectList : projectList.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>Capability Showcase • Editable Blueprints</span>
          </div>
          <h2 className="section-title">
            Solution <span className="text-gradient-brand">Architecture Blueprints</span>
          </h2>
          <p className="section-subtitle">
            Explore representative solution blueprints across custom software, web platforms, automation workflows, and mobile applications.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '26px' }}>
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="btn btn-sm"
              style={{
                background: activeFilter === filter ? 'var(--brand-gradient)' : 'var(--bg-surface-elevated)',
                color: activeFilter === filter ? '#FFFFFF' : 'var(--text-secondary)',
                borderColor: activeFilter === filter ? 'transparent' : 'var(--border-medium)',
                fontWeight: 600,
                fontSize: '0.8rem',
                padding: '7px 14px',
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '36px 20px', color: 'var(--text-secondary)' }}>
            No project blueprints found in the <strong>{activeFilter}</strong> category.
          </div>
        ) : (
          <div className="grid grid-3" style={{ gap: '16px' }}>
            {filteredProjects.map((project) => {
              const safeUrl = isSafeHttpUrl(project.liveUrl) ? project.liveUrl.trim() : null;
              return (
                <div
                  key={project.id}
                  className="card card-interactive"
                  style={{
                    padding: 0,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                  }}
                  onClick={() => onSelectProject(project)}
                >
                  <div
                    style={{
                      height: '124px',
                      background: 'linear-gradient(135deg, var(--bg-surface-elevated) 0%, var(--bg-surface) 100%)',
                      borderBottom: '1px solid var(--border-subtle)',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span className="badge badge-brand" style={{ fontSize: '10px', padding: '2px 8px' }}>
                        {project.badge || project.category}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {project.industry}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '8px',
                          background: `${project.accentColor || '#2996FF'}20`,
                          border: `1px solid ${project.accentColor || '#2996FF'}44`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: project.accentColor || '#2996FF',
                          flexShrink: 0,
                        }}
                      >
                        {project.category === 'GMB' ? <MapPin size={16} /> :
                         project.category === 'Websites' ? <Globe size={16} /> :
                         project.category === 'Software' ? <Layers size={16} /> :
                         project.category === 'Mobile Apps' ? <Smartphone size={16} /> :
                         project.category === 'AI / Automation' ? <Bot size={16} /> :
                         <Code size={16} />}
                      </div>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{project.title}</div>
                        <div style={{ fontSize: '10.5px', color: 'var(--text-secondary)' }}>
                          {project.category} Blueprint
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                        {project.summary}
                      </p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '14px' }}>
                        {(project.techStack || []).map((tech, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '10px',
                              padding: '3px 7px',
                              borderRadius: '4px',
                              background: 'var(--bg-surface)',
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

                    <div
                      style={{
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: 'var(--brand-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        View Blueprint <ArrowRight size={13} />
                      </button>

                      {safeUrl ? (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="btn btn-sm btn-secondary"
                          style={{ fontSize: '0.74rem', padding: '5px 10px' }}
                        >
                          <span>Live Link</span>
                          <ExternalLink size={11} />
                        </a>
                      ) : (
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          Architecture Spec
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
