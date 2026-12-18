import React from 'react';
import {
  Globe,
  Layers,
  Smartphone,
  Bot,
  MessageSquareCode,
  CreditCard,
  Palette,
  CheckCheck,
  ArrowRight,
} from 'lucide-react';

const ICON_MAP = {
  'website-development': Globe,
  'custom-software': Layers,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'whatsapp-api': MessageSquareCode,
  'payment-integration': CreditCard,
  'ui-ux-design': Palette,
  'qa-testing': CheckCheck,
  Globe,
  Layers,
  Smartphone,
  Bot,
  MessageSquareCode,
  CreditCard,
  Palette,
  CheckCheck,
};

export function renderServiceIcon(icon, serviceId, size = 24, color = '#2996FF') {
  if (React.isValidElement(icon)) return icon;
  let IconComponent = Globe;
  if (typeof icon === 'string' && ICON_MAP[icon]) {
    IconComponent = ICON_MAP[icon];
  } else if (serviceId && ICON_MAP[serviceId]) {
    IconComponent = ICON_MAP[serviceId];
  }
  return <IconComponent size={size} color={color} />;
}

export const SERVICES_DATA = [
  {
    id: 'website-development',
    title: 'Website Development',
    ctaText: 'Build My Website',
    icon: 'Globe',
    summary: 'High-performance business websites, landing pages, SEO-ready architecture, responsive UI, and reliable cloud deployment.',
    capabilities: [
      'Responsive Web Architecture',
      'SEO & Performance Optimization',
      'CMS & Headless Integrations',
      'Fast Load Times & Clean Markup',
      'Cross-Browser & Mobile Compatibility',
      'Secure Cloud Hosting & CI/CD',
    ],
    deliverables: 'Production-ready web platform, source code, hosting configuration, SEO metadata setup, and analytics integration.',
    workflow: ['Discovery & Requirements', 'Wireframing & UI Design', 'Frontend Engineering', 'SEO & Speed Optimization', 'Production Deployment'],
    useCases: 'Corporate websites, product landing pages, service portals, and scalable digital platforms.',
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    ctaText: 'Discuss Software',
    icon: 'Layers',
    summary: 'Tailored CRM, HRM, ERP systems, operational dashboards, workflow automation, and granular role-based permissions.',
    capabilities: [
      'Custom CRM & Lead Tracking',
      'HRM & Team Management',
      'ERP & Operations Pipelines',
      'Real-time Analytics Dashboards',
      'Role-Based Access Control (RBAC)',
      'Structured Database Architecture',
    ],
    deliverables: 'Custom web software application, source code repository, role permissions engine, database schemas, and documentation.',
    workflow: ['Process Mapping', 'System Architecture & ERD', 'Sprint Development', 'Security & Regression QA', 'Team Onboarding'],
    useCases: 'Organizations replacing manual spreadsheets, automating approvals, and centralizing internal operations.',
  },
  {
    id: 'mobile-applications',
    title: 'Mobile Applications',
    ctaText: 'Build an App',
    icon: 'Smartphone',
    summary: 'Native and cross-platform Android and iOS applications with smooth UX, robust API sync, notifications, and store readiness.',
    capabilities: [
      'Android & iOS Cross-Platform Apps',
      'Offline Storage & Data Sync',
      'Push Notifications & Alerts',
      'Secure Mobile Authentication',
      'Device Sensor & Location Integration',
      'Play Store & App Store Support',
    ],
    deliverables: 'Compiled app bundles (APK/AAB, IPA), clean source code, API integration layer, and release support.',
    workflow: ['Mobile UX/UI Prototyping', 'Client Architecture', 'API & Database Binding', 'Device Validation Testing', 'Store Release'],
    useCases: 'On-demand services, customer portals, field operations apps, and mobile commerce platforms.',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    ctaText: 'Explore Automation',
    icon: 'Bot',
    summary: 'Custom AI assistants, automated workflow orchestration, intelligent document processing, and smart support chatbots.',
    capabilities: [
      'Bespoke AI Conversational Assistants',
      'Intelligent Document & Invoice Parsing',
      'Multi-Step Workflow Automations',
      'Customer Support Chatbots',
      'Automated Data Extraction & Reports',
      'Knowledge Base Integration',
    ],
    deliverables: 'Automated workflow pipelines, AI assistant interface, webhook connectors, and operational documentation.',
    workflow: ['Bottleneck Analysis', 'AI Model & Prompt Strategy', 'Middleware Integration', 'Accuracy Tuning', 'Monitoring'],
    useCases: 'Automating document sorting, instant client support triage, lead routing, and repetitive manual tasks.',
  },
  {
    id: 'whatsapp-api',
    title: 'WhatsApp & API Integration',
    ctaText: 'Automate My Business',
    icon: 'MessageSquareCode',
    summary: 'Official WhatsApp Business API integration, automated notifications, conversational lead capture, and webhook middleware.',
    capabilities: [
      'Official WhatsApp Cloud API Setup',
      'Automated Order & Booking Alerts',
      'Interactive Chatbots & Menus',
      'Structured Template Messaging',
      'CRM & Database Real-Time Webhooks',
      'Agent Handover Integration',
    ],
    deliverables: 'WhatsApp Cloud API configuration, message template setup, automated webhook handlers, and CRM sync.',
    workflow: ['Business Verification', 'Template Approval', 'Webhook Wiring', 'Delivery Testing', 'Live Launch'],
    useCases: 'Order confirmations, payment links via chat, customer support ticketing, and appointment reminders.',
  },
  {
    id: 'payment-integration',
    title: 'Payment Integration',
    ctaText: 'Discuss Payments',
    icon: 'CreditCard',
    summary: 'Secure payment gateway integrations, frictionless checkout flows, automated webhooks, subscriptions, and reconciliation.',
    capabilities: [
      'Payment Gateway Setup & Verification',
      'UPI, Card & Netbanking Checkout',
      'Automated Webhooks & Error Handling',
      'Recurring Subscriptions & Invoicing',
      'Refund & Reconciliation Protocols',
      'Secure Signature Verification',
    ],
    deliverables: 'Tested checkout module, secure webhook listener, transaction logging, and sandbox testing docs.',
    workflow: ['Gateway Account Setup', 'Flow Architecture', 'API & Webhook Implementation', 'Sandbox Edge-Case QA', 'Production Rollout'],
    useCases: 'E-commerce checkouts, SaaS subscriptions, invoice payment links, and booking deposits.',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    ctaText: 'Improve My Product',
    icon: 'Palette',
    summary: 'User-centered wireframing, high-fidelity responsive interfaces, scalable design systems, and usability improvements.',
    capabilities: [
      'Interactive Clickable Prototypes',
      'Modern Scalable Design Systems',
      'Information Architecture & Flows',
      'Mobile-First Responsive Layouts',
      'Contrast & Accessibility Reviews',
      'Developer-Ready Handoff Specs',
    ],
    deliverables: 'Component libraries, design token specs, high-fidelity prototypes, and UI asset packages.',
    workflow: ['Research & UX Audit', 'Low-Fidelity Wireframes', 'Visual Design & Tokens', 'Prototype Testing', 'Developer Handoff'],
    useCases: 'Modernizing legacy software, designing new web/mobile apps, and improving product conversion flows.',
  },
  {
    id: 'qa-testing',
    title: 'QA & Testing',
    ctaText: 'Request QA Support',
    icon: 'CheckCheck',
    summary: 'Structured software quality validation, functional testing, regression checks, API validation, and pre-release audits.',
    capabilities: [
      'Functional & Regression Testing',
      'Cross-Device & Browser Checks',
      'REST API & Payload Validation',
      'Performance & Load Verification',
      'Edge-Case & Error Handling QA',
      'Detailed QA Sign-off Reports',
    ],
    deliverables: 'Test plans, bug reports, API verification suites, and pre-deployment release checklists.',
    workflow: ['Test Specification', 'Exploratory Testing', 'Automated Checks', 'Retesting & Verification', 'Release Sign-Off'],
    useCases: 'Pre-launch validation of web/mobile apps, regression sweeps before releases, and independent code/UI audits.',
  },
];

export default function ServicesSection({ onSelectService, services = null }) {
  const serviceList = Array.isArray(services) ? services : SERVICES_DATA;

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>What We Do • Core Capabilities</span>
          </div>
          <h2 className="section-title">
            Digital Engineering &amp; <span className="text-gradient-brand">Software Solutions</span>
          </h2>
          <p className="section-subtitle">
            Explore our specialized engineering services built by NEXVORA TECH INDIA to help businesses modernize,
            automate workflows, and scale reliably.
          </p>
        </div>

        <div className="grid grid-4" style={{ gap: '16px' }}>
          {serviceList.map((service) => (
            <div
              key={service.id}
              className="card card-interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '18px',
                cursor: 'pointer',
              }}
              onClick={() => onSelectService(service)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: 'rgba(41, 150, 255, 0.10)',
                      border: '1px solid rgba(41, 150, 255, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {renderServiceIcon(service.icon, service.id, 22, '#2996FF')}
                  </div>
                  <span className="badge badge-subtle" style={{ fontSize: '10px', padding: '3px 8px' }}>
                    Specification
                  </span>
                </div>

                <h3 style={{ fontSize: '1.06rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                  {service.title}
                </h3>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                  {service.summary}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--brand-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  {service.ctaText} <ArrowRight size={13} />
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service);
                  }}
                  className="btn btn-sm btn-secondary"
                  style={{ padding: '5px 10px', fontSize: '0.74rem' }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
