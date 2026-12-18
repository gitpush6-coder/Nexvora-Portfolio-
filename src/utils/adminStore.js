// ==========================================================================
// NEXVORA TECH INDIA — LOCAL CMS DATA STORE (ISOLATED NAMESPACE)
// Uses `nexvora_*` localStorage keys and verified/editable neutral content.
// Zero Aasha-SM records, contacts, or fabricated claims.
// ==========================================================================

import { PROJECTS_DATA } from '../components/FeaturedProjects';
import { SERVICES_DATA } from '../components/ServicesSection';
import { NEXVORA_BRAND } from '../config/nexvoraBrand';

const STORAGE_KEYS = {
  LEADS: 'nexvora_admin_leads',
  PROJECTS: 'nexvora_admin_projects',
  SERVICES: 'nexvora_admin_services',
  FAQS: 'nexvora_admin_faqs',
  TESTIMONIALS: 'nexvora_admin_testimonials',
  CAREERS: 'nexvora_admin_careers',
  BLOG: 'nexvora_admin_blogs',
  SETTINGS: 'nexvora_admin_settings',
  AUDIT: 'nexvora_admin_audit_logs',
  CHECKLIST: 'nexvora_admin_checklist',
};

const INITIAL_LEADS = [];

const INITIAL_FAQS = [
  {
    id: 'faq-1',
    category: 'Timelines',
    question: 'What typical project timelines do you work with?',
    answer:
      'Timelines depend on project scope and technical complexity. Custom responsive websites typically take 2 to 4 weeks, while bespoke software (CRM/ERP), cross-platform mobile apps, or multi-step automations range from 6 to 12 weeks with milestone sprint deliveries.',
    status: 'Active',
    order: 1,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; },
  },
  {
    id: 'faq-2',
    category: 'Integrations',
    question: 'Can you integrate with existing ERPs, CRMs, or payment gateways?',
    answer:
      'Yes. We architect custom API connectors, webhooks, and middleware to synchronize data across existing databases, CRMs, payment gateways, and official WhatsApp Business Cloud APIs.',
    status: 'Active',
    order: 2,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; },
  },
  {
    id: 'faq-3',
    category: 'Ownership',
    question: 'Who owns the source code and intellectual property?',
    answer:
      'Clients retain 100% ownership of the custom source code, repositories, and project deliverables upon final milestone sign-off and handover.',
    status: 'Active',
    order: 3,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; },
  },
  {
    id: 'faq-4',
    category: 'Support',
    question: 'Do you provide post-launch maintenance and technical support?',
    answer:
      'Yes. Following deployment, NEXVORA TECH INDIA provides ongoing maintenance, uptime monitoring, security updates, and iterative feature enhancements.',
    status: 'Active',
    order: 4,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; },
  },
  {
    id: 'faq-5',
    category: 'Quality',
    question: 'How does NEXVORA TECH INDIA validate software quality?',
    answer:
      'Every release goes through structured multi-stage QA including functional verification, cross-browser and mobile responsive checks, API validation, and security reviews prior to launch.',
    status: 'Active',
    order: 5,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; },
  },
  {
    id: 'faq-6',
    category: 'Onboarding',
    question: 'How do we start a project with NEXVORA TECH INDIA?',
    answer:
      'Click "Start a Project", message us on WhatsApp (+91 90224 10301), or email nexvoratechofficial@gmail.com to schedule an engineering discovery session.',
    status: 'Active',
    order: 6,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; },
  },
];

// Clearly marked editable placeholders (no invented client testimonials)
const INITIAL_TESTIMONIALS = [
  {
    id: 'test-placeholder-1',
    clientName: 'Client Feedback Placeholder',
    company: '[Editable in Admin CMS — Pending Verified Review]',
    service: 'Custom Software Engineering',
    rating: 5,
    review:
      'Placeholder slot for verified client feedback regarding custom software architecture, milestone transparency, and production rollout.',
    projectId: '',
    status: 'Published',
    featured: true,
    get author() { return this.clientName; },
    get quote() { return this.review; },
    get visible() { return this.featured; },
  },
  {
    id: 'test-placeholder-2',
    clientName: 'Client Feedback Placeholder',
    company: '[Editable in Admin CMS — Pending Verified Review]',
    service: 'Web & API Integration',
    rating: 5,
    review:
      'Placeholder slot for verified client endorsement covering responsive web platforms, WhatsApp Business API workflows, and payment integrations.',
    projectId: '',
    status: 'Published',
    featured: true,
    get author() { return this.clientName; },
    get quote() { return this.review; },
    get visible() { return this.featured; },
  },
  {
    id: 'test-placeholder-3',
    clientName: 'Client Feedback Placeholder',
    company: '[Editable in Admin CMS — Pending Verified Review]',
    service: 'Mobile & QA Engineering',
    rating: 5,
    review:
      'Placeholder slot for verified client feedback on cross-platform mobile applications, UI/UX execution, and quality assurance.',
    projectId: '',
    status: 'Published',
    featured: true,
    get author() { return this.clientName; },
    get quote() { return this.review; },
    get visible() { return this.featured; },
  },
];

const INITIAL_CAREERS = [
  {
    id: 'career-placeholder-1',
    jobTitle: 'Full Stack Engineer (Editable Opening)',
    department: 'Engineering',
    employmentType: 'Full-Time',
    location: 'India / Remote',
    description: 'Editable role template for React, Node.js, and modern cloud engineering.',
    requirements: ['React & modern JavaScript', 'Backend API design', 'Database modeling'],
    salaryRange: 'Competitive / Editable',
    status: 'Active',
    deadline: '',
    get title() { return this.jobTitle; },
    get type() { return this.employmentType; },
    experience: 'Editable',
  },
];

const INITIAL_BLOGS = [
  {
    id: 'blog-placeholder-1',
    title: 'Engineering Insights (Editable Draft Placeholder)',
    slug: 'engineering-insights-placeholder',
    excerpt: 'Editable article placeholder for NEXVORA TECH INDIA technical articles and architecture notes.',
    content: '',
    category: 'Engineering',
    authorId: 'NEXVORA Engineering Team',
    coverImage: '',
    tags: ['Architecture', 'Software'],
    status: 'Published',
    publishedAt: 'Editable Date',
    get summary() { return this.excerpt; },
    get author() { return this.authorId; },
    get date() { return this.publishedAt; },
  },
];

const INITIAL_SETTINGS = {
  companyName: NEXVORA_BRAND.fullTitle,
  logo: '/Nexvora.jpeg',
  tagline: NEXVORA_BRAND.tagline,
  phone: NEXVORA_BRAND.phone,
  whatsapp: NEXVORA_BRAND.phone,
  email: NEXVORA_BRAND.email,
  website: '',
  address: NEXVORA_BRAND.location,
  workingHours: NEXVORA_BRAND.workingHours,
  socialLinks: {
    linkedin: '',
    twitter: '',
    instagram: '',
    facebook: '',
  },
  seoTitle: NEXVORA_BRAND.seoTitle,
  seoDescription: NEXVORA_BRAND.seoDescription,
  maintenanceMode: false,
};

const INITIAL_AUDIT = [
  {
    id: 'log-init-1',
    timestamp: new Date().toISOString(),
    action: 'Nexvora Workspace Initialized',
    module: 'System',
    userId: '',
    userName: 'System',
    recordId: '',
    description: 'NEXVORA TECH INDIA local CMS store initialized cleanly.',
    ipAddress: '',
    metadata: {},
    get user() { return this.userName; },
    get details() { return this.description; },
  },
];

const emitStoreUpdate = (key) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nexvora_store_update', { detail: { key } }));
  }
};

const getStored = (key, defaultVal) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultVal;
  } catch {
    return defaultVal;
  }
};

const setStored = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    emitStoreUpdate(key);
  } catch (e) {
    console.error('Storage error:', e);
  }
};

export const adminStore = {
  getAuditLogs: () => getStored(STORAGE_KEYS.AUDIT, INITIAL_AUDIT),
  logAction: (action, module, description, userName = 'Admin', { userId = '', recordId = '', metadata = {} } = {}) => {
    const current = adminStore.getAuditLogs();
    const entry = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toISOString(),
      action,
      module,
      userId,
      userName,
      recordId,
      description,
      ipAddress: '',
      metadata,
      get user() { return this.userName; },
      get details() { return this.description; },
    };
    setStored(STORAGE_KEYS.AUDIT, [entry, ...current.slice(0, 99)]);
  },

  getLeads: () => getStored(STORAGE_KEYS.LEADS, INITIAL_LEADS),
  saveLead: (lead) => {
    const leads = adminStore.getLeads();
    const newLead = {
      ...lead,
      id: 'lead-' + Date.now(),
      date: new Date().toISOString(),
      status: lead.status || 'New',
      priority: lead.priority || 'High',
      notes: lead.notes || '',
      followUpDate: lead.followUpDate || '',
      assignedTo: lead.assignedTo || 'Unassigned',
    };
    setStored(STORAGE_KEYS.LEADS, [newLead, ...leads]);
    adminStore.logAction('New Lead Captured', 'Leads CRM', `Lead from ${newLead.name} (${newLead.company || 'Individual'})`);
    return newLead;
  },
  updateLead: (id, updates) => {
    const leads = adminStore.getLeads();
    const updated = leads.map((l) => (l.id === id ? { ...l, ...updates } : l));
    setStored(STORAGE_KEYS.LEADS, updated);
    adminStore.logAction('Lead Updated', 'Leads CRM', `Lead ID ${id} updated`);
  },
  deleteLead: (id) => {
    const leads = adminStore.getLeads().filter((l) => l.id !== id);
    setStored(STORAGE_KEYS.LEADS, leads);
    adminStore.logAction('Lead Deleted', 'Leads CRM', `Deleted lead record ${id}`);
  },

  getProjects: () => {
    const stored = getStored(STORAGE_KEYS.PROJECTS, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      return PROJECTS_DATA;
    }
    return stored;
  },
  saveProject: (project) => {
    const projects = adminStore.getProjects();
    if (project.id && projects.some((p) => p.id === project.id)) {
      const updated = projects.map((p) => (p.id === project.id ? project : p));
      setStored(STORAGE_KEYS.PROJECTS, updated);
      adminStore.logAction('Project Updated', 'Projects', `Updated project: ${project.title}`);
    } else {
      const newProj = {
        ...project,
        id: project.id || 'proj-' + Date.now(),
        accentColor: project.accentColor || '#2996FF',
        badge: project.badge || project.category || 'Blueprint',
      };
      setStored(STORAGE_KEYS.PROJECTS, [newProj, ...projects]);
      adminStore.logAction('Project Created', 'Projects', `Created project: ${newProj.title}`);
    }
  },
  deleteProject: (id) => {
    const projects = adminStore.getProjects().filter((p) => p.id !== id);
    setStored(STORAGE_KEYS.PROJECTS, projects);
    adminStore.logAction('Project Deleted', 'Projects', `Removed project ${id}`);
  },

  getServices: () => {
    const services = getStored(STORAGE_KEYS.SERVICES, SERVICES_DATA);
    if (!Array.isArray(services)) return SERVICES_DATA;
    return services.map((s) => (s && typeof s.icon === 'object' && s.icon !== null ? { ...s, icon: s.id || 'Globe' } : s));
  },
  updateService: (updatedService) => {
    const services = adminStore.getServices();
    const cleanService = {
      ...updatedService,
      icon: typeof updatedService.icon === 'string' ? updatedService.icon : (updatedService.id || 'Globe'),
    };
    const exists = services.some((s) => s.id === cleanService.id);
    const updated = exists
      ? services.map((s) => (s.id === cleanService.id ? cleanService : s))
      : [cleanService, ...services];
    setStored(STORAGE_KEYS.SERVICES, updated);
    adminStore.logAction('Service Modified', 'Services', `Saved service spec: ${cleanService.title}`);
  },
  deleteService: (id) => {
    const services = adminStore.getServices().filter((s) => s.id !== id);
    setStored(STORAGE_KEYS.SERVICES, services);
    adminStore.logAction('Service Deleted', 'Services', `Removed service record ${id}`);
  },

  getFaqs: () => {
    const faqs = getStored(STORAGE_KEYS.FAQS, INITIAL_FAQS);
    return faqs.map((f) => ({
      ...f,
      question: f.question || f.q || '',
      answer: f.answer || f.a || '',
      status: f.status || (f.published !== false ? 'Active' : 'Draft'),
      get q() { return this.question; },
      get a() { return this.answer; },
      get published() { return this.status === 'Active'; },
    }));
  },
  saveFaq: (faq) => {
    const faqs = adminStore.getFaqs();
    const question = faq.question || faq.q || '';
    const answer = faq.answer || faq.a || '';
    const status = faq.status || (faq.published !== false ? 'Active' : 'Draft');
    const normalised = { ...faq, question, answer, status };
    if (faq.id && faqs.some((f) => f.id === faq.id)) {
      setStored(STORAGE_KEYS.FAQS, faqs.map((f) => (f.id === faq.id ? normalised : f)));
      adminStore.logAction('FAQ Updated', 'FAQs', `Edited FAQ: "${question.slice(0, 30)}..."`);
    } else {
      const newFaq = { ...normalised, id: 'faq-' + Date.now() };
      setStored(STORAGE_KEYS.FAQS, [...faqs, newFaq]);
      adminStore.logAction('FAQ Created', 'FAQs', `Added FAQ: "${question.slice(0, 30)}..."`);
    }
  },
  deleteFaq: (id) => {
    setStored(STORAGE_KEYS.FAQS, adminStore.getFaqs().filter((f) => f.id !== id));
    adminStore.logAction('FAQ Deleted', 'FAQs', `Removed FAQ ${id}`);
  },

  getTestimonials: () => {
    const list = getStored(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
    return list.map((t) => ({
      ...t,
      clientName: t.clientName || t.author || '',
      review: t.review || t.quote || '',
      featured: t.featured ?? t.visible ?? true,
      status: t.status || 'Published',
      projectId: t.projectId || '',
      get author() { return this.clientName; },
      get quote() { return this.review; },
      get visible() { return this.featured; },
    }));
  },
  saveTestimonial: (t) => {
    const list = adminStore.getTestimonials();
    const clientName = t.clientName || t.author || '';
    const review = t.review || t.quote || '';
    const featured = t.featured ?? t.visible ?? true;
    const normalised = { ...t, clientName, review, featured, status: t.status || 'Published', projectId: t.projectId || '' };
    if (t.id && list.some((item) => item.id === t.id)) {
      setStored(STORAGE_KEYS.TESTIMONIALS, list.map((item) => (item.id === t.id ? normalised : item)));
      adminStore.logAction('Testimonial Updated', 'Testimonials', `Updated review by ${clientName}`);
    } else {
      const newT = { ...normalised, id: 'test-' + Date.now() };
      setStored(STORAGE_KEYS.TESTIMONIALS, [newT, ...list]);
      adminStore.logAction('Testimonial Added', 'Testimonials', `Added review by ${clientName}`);
    }
  },
  deleteTestimonial: (id) => {
    setStored(STORAGE_KEYS.TESTIMONIALS, adminStore.getTestimonials().filter((t) => t.id !== id));
    adminStore.logAction('Testimonial Removed', 'Testimonials', `Removed review ${id}`);
  },

  getCareers: () => {
    const list = getStored(STORAGE_KEYS.CAREERS, INITIAL_CAREERS);
    return list.map((j) => ({
      ...j,
      jobTitle: j.jobTitle || j.title || '',
      employmentType: j.employmentType || j.type || 'Full-Time',
      requirements: j.requirements || [],
      salaryRange: j.salaryRange || '',
      deadline: j.deadline || '',
      get title() { return this.jobTitle; },
      get type() { return this.employmentType; },
    }));
  },
  saveCareer: (job) => {
    const list = adminStore.getCareers();
    const jobTitle = job.jobTitle || job.title || '';
    const normalised = {
      ...job,
      jobTitle,
      employmentType: job.employmentType || job.type || 'Full-Time',
      requirements: job.requirements || [],
      salaryRange: job.salaryRange || '',
      deadline: job.deadline || '',
      status: job.status || 'Active',
    };
    if (job.id && list.some((j) => j.id === job.id)) {
      setStored(STORAGE_KEYS.CAREERS, list.map((j) => (j.id === job.id ? normalised : j)));
      adminStore.logAction('Career Updated', 'Careers', `Updated position: ${jobTitle}`);
    } else {
      const newJob = { ...normalised, id: 'career-' + Date.now() };
      setStored(STORAGE_KEYS.CAREERS, [newJob, ...list]);
      adminStore.logAction('Career Created', 'Careers', `Posted position: ${jobTitle}`);
    }
  },
  deleteCareer: (id) => {
    setStored(STORAGE_KEYS.CAREERS, adminStore.getCareers().filter((j) => j.id !== id));
    adminStore.logAction('Career Deleted', 'Careers', `Removed job ${id}`);
  },

  getBlogs: () => {
    const list = getStored(STORAGE_KEYS.BLOG, INITIAL_BLOGS);
    return list.map((p) => ({
      ...p,
      slug: p.slug || p.title?.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') || '',
      excerpt: p.excerpt || p.summary || '',
      authorId: p.authorId || p.author || '',
      coverImage: p.coverImage || '',
      tags: p.tags || [],
      publishedAt: p.publishedAt || p.date || '',
      get summary() { return this.excerpt; },
      get author() { return this.authorId; },
      get date() { return this.publishedAt; },
    }));
  },
  saveBlog: (post) => {
    const list = adminStore.getBlogs();
    const slug = post.slug || post.title?.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') || '';
    const publishedAt = post.publishedAt || post.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const normalised = {
      ...post,
      slug,
      excerpt: post.excerpt || post.summary || '',
      authorId: post.authorId || post.author || '',
      coverImage: post.coverImage || '',
      tags: post.tags || [],
      status: post.status || 'Published',
      publishedAt,
    };
    if (post.id && list.some((p) => p.id === post.id)) {
      setStored(STORAGE_KEYS.BLOG, list.map((p) => (p.id === post.id ? normalised : p)));
      adminStore.logAction('Blog Updated', 'Blog', `Updated article: ${post.title}`);
    } else {
      const newPost = { ...normalised, id: 'blog-' + Date.now() };
      setStored(STORAGE_KEYS.BLOG, [newPost, ...list]);
      adminStore.logAction('Blog Published', 'Blog', `Published article: ${newPost.title}`);
    }
  },
  deleteBlog: (id) => {
    setStored(STORAGE_KEYS.BLOG, adminStore.getBlogs().filter((p) => p.id !== id));
    adminStore.logAction('Blog Deleted', 'Blog', `Removed article ${id}`);
  },

  getSettings: () => getStored(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS),
  saveSettings: (settings) => {
    setStored(STORAGE_KEYS.SETTINGS, settings);
    adminStore.logAction('Settings Updated', 'Settings', 'Updated NEXVORA local profile configuration.');
  },

  resetToDefaults: () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    emitStoreUpdate('all');
  },
};
