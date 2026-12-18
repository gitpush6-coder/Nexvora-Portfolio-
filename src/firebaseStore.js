// ==========================================================================
// NEXVORA TECH INDIA — FIREBASE STORE (Schema-Aligned, Shared Collections)
// Shares content, leads, users, and auditLogs collections with AASHA-SM
// while isolating company settings in:
//   - companySettings/nexvora_general
//   - companySettings/nexvora_internal
// ==========================================================================

import { db, auth, isFirebaseConfigured } from './firebase';
import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  where,
  serverTimestamp,
  onSnapshot,
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------

const requireFirebaseDb = () => {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase live connection is disabled.');
  }
  return db;
};

const docToObj = (d) => {
  const data = d.data();
  return {
    id: d.id,
    ...data,
    createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt || null,
    updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt || null,
    publishedAt: data.publishedAt?.toDate?.()?.toISOString() || data.publishedAt || null,
    timestamp: data.timestamp?.toDate?.()?.toISOString() || data.timestamp || null,
    date: data.createdAt?.toDate?.()?.toISOString() || data.date || new Date().toISOString(),
  };
};

const toSlug = (title) =>
  String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const toTimestampMillis = (value) => {
  if (!value) return 0;
  if (typeof value?.toMillis === 'function') {
    const ms = value.toMillis();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (typeof value?.toDate === 'function') {
    const ms = value.toDate().getTime();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (value instanceof Date) {
    const ms = value.getTime();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  if (typeof value === 'string') {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : 0;
  }
  return 0;
};

const toFiniteOrder = (value) => {
  if (value === null || value === undefined || value === '') {
    return Number.MAX_SAFE_INTEGER;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : Number.MAX_SAFE_INTEGER;
};

// ==========================================================================
// LEADS — Firestore CRUD (collection: "leads")
// ==========================================================================

export const addLeadToFirestore = async (leadData) => {
  const firestore = requireFirebaseDb();
  const docRef = await addDoc(collection(firestore, 'leads'), {
    name: typeof leadData.name === 'string' ? leadData.name.trim() : '',
    email: typeof leadData.email === 'string' ? leadData.email.trim() : '',
    phone: typeof leadData.phone === 'string' ? leadData.phone.trim() : '',
    company: typeof leadData.company === 'string' ? leadData.company.trim() : '',
    service: typeof leadData.service === 'string' ? leadData.service : '',
    projectType: typeof leadData.projectType === 'string' ? leadData.projectType.trim() : '',
    budget: typeof leadData.budget === 'string' ? leadData.budget : 'standard',
    contactMethod: ['whatsapp', 'phone', 'email'].includes(leadData.contactMethod)
      ? leadData.contactMethod
      : 'email',
    message: typeof leadData.message === 'string' ? leadData.message.trim() : '',
    status: 'New',
    priority: 'High',
    notes: '',
    followUpDate: '',
    assignedTo: 'Unassigned',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getLeadsFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('Error getting leads:', error);
    return [];
  }
};

export const subscribeToLeads = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(docToObj)), onError);
};

export const updateLeadInFirestore = async (id, updates) => {
  const firestore = requireFirebaseDb();
  await updateDoc(doc(firestore, 'leads', id), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
};

export const deleteLeadFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'leads', id));
};

// ==========================================================================
// PROJECTS — Firestore CRUD (collection: "projects")
// ==========================================================================

export const saveProjectToFirestore = async (project) => {
  const firestore = requireFirebaseDb();
  const baseFields = {
    projectName: project.projectName || project.title || '',
    title: project.title || project.projectName || '',
    category: project.category || '',
    industry: project.industry || '',
    liveUrl: project.liveUrl || '',
    description: project.description || project.summary || '',
    summary: project.summary || project.description || '',
    problem: project.problem || '',
    solution: project.solution || '',
    features: project.features || [],
    techStack: project.techStack || project.technologies || [],
    technologies: project.technologies || project.techStack || [],
    outcome: project.outcome || '',
    accentColor: project.accentColor || '#2996FF',
    badge: project.badge || project.category || 'Featured',
    updatedAt: serverTimestamp(),
  };

  if (project.id) {
    const updatePayload = { ...baseFields };
    if (project.clientId !== undefined) updatePayload.clientId = project.clientId;
    if (project.status !== undefined) updatePayload.status = project.status;
    if (project.startDate !== undefined) updatePayload.startDate = project.startDate;
    if (project.deadline !== undefined) updatePayload.deadline = project.deadline;
    if (project.teamMembers !== undefined) updatePayload.teamMembers = project.teamMembers;
    if (project.caseStudyEnabled !== undefined) updatePayload.caseStudyEnabled = project.caseStudyEnabled;
    if (project.subtitle !== undefined) updatePayload.subtitle = project.subtitle;

    await updateDoc(doc(firestore, 'projects', project.id), updatePayload);
    return project.id;
  }

  const docRef = await addDoc(collection(firestore, 'projects'), {
    ...baseFields,
    clientId: project.clientId || '',
    status: project.status || 'Active',
    startDate: project.startDate || '',
    deadline: project.deadline || '',
    teamMembers: project.teamMembers || [],
    caseStudyEnabled: project.caseStudyEnabled ?? true,
    subtitle: project.subtitle || '',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getProjectsFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('Error getting projects:', error);
    return [];
  }
};

export const subscribeToProjects = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(docToObj)), onError);
};

export const deleteProjectFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'projects', id));
};

// ==========================================================================
// SERVICES — Firestore CRUD (collection: "services")
// ==========================================================================

export const saveServiceToFirestore = async (service) => {
  const firestore = requireFirebaseDb();
  const resolvedTitle = service.title !== undefined ? service.title : service.serviceName;
  const resolvedServiceName = service.serviceName !== undefined ? service.serviceName : service.title;

  if (service.id) {
    const updatePayload = {
      updatedAt: serverTimestamp(),
    };

    if (resolvedTitle !== undefined) updatePayload.title = resolvedTitle;
    if (resolvedServiceName !== undefined) updatePayload.serviceName = resolvedServiceName;
    if (service.ctaText !== undefined) updatePayload.ctaText = service.ctaText;
    if (service.summary !== undefined) updatePayload.summary = service.summary;
    if (service.description !== undefined) updatePayload.description = service.description;
    if (service.category !== undefined) updatePayload.category = service.category;
    if (service.price !== undefined) updatePayload.price = service.price;
    if (service.status !== undefined) updatePayload.status = service.status;
    if (service.features !== undefined) updatePayload.features = service.features;
    if (service.capabilities !== undefined) updatePayload.capabilities = service.capabilities;
    if (service.deliverables !== undefined) updatePayload.deliverables = service.deliverables;
    if (service.useCases !== undefined) updatePayload.useCases = service.useCases;
    if (service.workflow !== undefined) updatePayload.workflow = service.workflow;
    if (service.image !== undefined) updatePayload.image = service.image;
    if (service.highlights !== undefined) updatePayload.highlights = service.highlights;
    if (service.order !== undefined) updatePayload.order = service.order;
    if (service.icon !== undefined) {
      updatePayload.icon = typeof service.icon === 'string' ? service.icon : (service.id || 'Globe');
    }

    await updateDoc(doc(firestore, 'services', service.id), updatePayload);
    return service.id;
  }

  const docRef = await addDoc(collection(firestore, 'services'), {
    title: resolvedTitle || '',
    serviceName: resolvedServiceName || '',
    ctaText: service.ctaText || 'Discuss Service',
    summary: service.summary || service.description || '',
    description: service.description || service.summary || '',
    category: service.category || '',
    price: service.price || '',
    status: service.status || 'Active',
    features: service.features || service.capabilities || [],
    capabilities: service.capabilities || service.features || [],
    deliverables: service.deliverables || '',
    useCases: service.useCases || '',
    workflow: service.workflow || [],
    image: service.image || '',
    icon: typeof service.icon === 'string' ? service.icon : 'Globe',
    highlights: service.highlights || [],
    order: service.order ?? 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getServicesFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'services'), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        title: obj.title || obj.serviceName || '',
        summary: obj.summary || obj.description || '',
      };
    });
  } catch (error) {
    console.error('Error getting services:', error);
    return [];
  }
};

export const subscribeToServices = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'services'), orderBy('order', 'asc'));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return {
            ...obj,
            title: obj.title || obj.serviceName || '',
            summary: obj.summary || obj.description || '',
          };
        })
      ),
    onError
  );
};

export const deleteServiceFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'services', id));
};

// ==========================================================================
// CLIENT REVIEWS — Firestore CRUD (collection: "clientReviews")
// ==========================================================================

export const saveReviewToFirestore = async (review) => {
  const firestore = requireFirebaseDb();
  const payload = {
    clientName: review.clientName || review.author || '',
    company: review.company || '',
    rating: Number(review.rating) || 5,
    review: review.review || review.quote || '',
    service: review.service !== undefined ? review.service : '',
    projectId: review.projectId || '',
    status: review.status || 'Published',
    featured: review.featured ?? review.visible ?? true,
    updatedAt: serverTimestamp(),
  };

  if (review.id) {
    if (review.service === undefined) delete payload.service;
    if (review.projectId === undefined) delete payload.projectId;
    if (review.status === undefined) delete payload.status;
    await updateDoc(doc(firestore, 'clientReviews', review.id), payload);
    return review.id;
  }

  const docRef = await addDoc(collection(firestore, 'clientReviews'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getReviewsFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'clientReviews'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      return { ...obj, author: obj.clientName, quote: obj.review, visible: obj.featured };
    });
  } catch (error) {
    console.error('Error getting reviews:', error);
    return [];
  }
};

export const subscribeToReviews = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'clientReviews'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return { ...obj, author: obj.clientName, quote: obj.review, visible: obj.featured };
        })
      ),
    onError
  );
};

export const deleteReviewFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'clientReviews', id));
};

// ==========================================================================
// FAQS — Firestore CRUD (collection: "faqs")
// ==========================================================================

export const saveFaqToFirestore = async (faq) => {
  const firestore = requireFirebaseDb();
  const payload = {
    question: faq.question || faq.q || '',
    answer: faq.answer || faq.a || '',
    category: faq.category || 'General',
    status: faq.status || (faq.published !== false ? 'Active' : 'Draft'),
    order: faq.order ?? 0,
    updatedAt: serverTimestamp(),
  };

  if (faq.id) {
    await updateDoc(doc(firestore, 'faqs', faq.id), payload);
    return faq.id;
  }

  const docRef = await addDoc(collection(firestore, 'faqs'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getFaqsFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'faqs'), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      return { ...obj, q: obj.question, a: obj.answer, published: obj.status === 'Active' };
    });
  } catch (error) {
    console.error('Error getting FAQs:', error);
    return [];
  }
};

export const subscribeToFaqs = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'faqs'), orderBy('order', 'asc'));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return { ...obj, q: obj.question, a: obj.answer, published: obj.status === 'Active' };
        })
      ),
    onError
  );
};

export const deleteFaqFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'faqs', id));
};

// ==========================================================================
// CAREERS — Firestore CRUD (collection: "careers")
// ==========================================================================

export const saveCareerToFirestore = async (career) => {
  const firestore = requireFirebaseDb();
  const payload = {
    jobTitle: career.jobTitle || career.title || '',
    department: career.department || '',
    employmentType: career.employmentType || career.type || 'Full-Time',
    location: career.location || 'India / Remote',
    description: career.description || '',
    requirements: career.requirements || [],
    salaryRange: career.salaryRange || '',
    status: career.status || 'Active',
    deadline: career.deadline || '',
    title: career.title || career.jobTitle || '',
    type: career.type || career.employmentType || 'Full-Time',
    experience: career.experience || '',
  };

  if (career.id) {
    await updateDoc(doc(firestore, 'careers', career.id), {
      ...payload,
      updatedAt: serverTimestamp(),
    });
    return career.id;
  }

  const docRef = await addDoc(collection(firestore, 'careers'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getCareersFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'careers'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('Error getting careers:', error);
    return [];
  }
};

export const subscribeToCareers = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'careers'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(docToObj)), onError);
};

export const deleteCareerFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'careers', id));
};

// ==========================================================================
// INTERNSHIPS — Firestore CRUD (collection: "internships")
// ==========================================================================

export const saveInternshipToFirestore = async (internship) => {
  const firestore = requireFirebaseDb();
  const payload = {
    title: internship.title || '',
    department: internship.department || 'Engineering',
    duration: internship.duration || '6 Months',
    skills: internship.skills || [],
    description: internship.description || '',
    stipend: internship.stipend || '',
    status: internship.status || 'Active',
  };

  if (internship.id) {
    await updateDoc(doc(firestore, 'internships', internship.id), {
      ...payload,
      updatedAt: serverTimestamp(),
    });
    return internship.id;
  }

  const docRef = await addDoc(collection(firestore, 'internships'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getInternshipsFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'internships'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('Error getting internships:', error);
    return [];
  }
};

export const subscribeToInternships = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'internships'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(docToObj)), onError);
};

export const deleteInternshipFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'internships', id));
};

// ==========================================================================
// BLOG POSTS — Firestore CRUD (collection: "blogPosts")
// ==========================================================================

export const saveBlogPostToFirestore = async (post) => {
  const firestore = requireFirebaseDb();
  const slug = post.slug || toSlug(post.title || '');
  const payload = {
    title: post.title || '',
    slug,
    content: post.content || post.summary || '',
    excerpt: post.excerpt || post.summary || '',
    category: post.category || 'General',
    authorId: post.authorId || post.author || '',
    coverImage: post.coverImage || '',
    tags: post.tags || [],
    status: post.status || 'Published',
    author: post.author || post.authorId || '',
    summary: post.excerpt || post.summary || '',
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
  };

  if (post.id) {
    await updateDoc(doc(firestore, 'blogPosts', post.id), {
      ...payload,
      updatedAt: serverTimestamp(),
    });
    return post.id;
  }

  const docRef = await addDoc(collection(firestore, 'blogPosts'), {
    ...payload,
    publishedAt: serverTimestamp(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getBlogPostsFromFirestore = async () => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('Error getting blog posts:', error);
    return [];
  }
};

export const subscribeToBlogPosts = (callback, onError) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map(docToObj)), onError);
};

export const deleteBlogPostFromFirestore = async (id) => {
  const firestore = requireFirebaseDb();
  await deleteDoc(doc(firestore, 'blogPosts', id));
};

// ==========================================================================
// COMPANY SETTINGS — Isolated Nexvora Documents
//   - companySettings/nexvora_general  (public get; admin write)
//   - companySettings/nexvora_internal (admin-only read & write)
// ==========================================================================

const getSettingsDoc = () => (db ? doc(db, 'companySettings', 'nexvora_general') : null);
const getInternalSettingsDoc = () => (db ? doc(db, 'companySettings', 'nexvora_internal') : null);

export const getCompanySettingsFromFirestore = async () => {
  if (!isFirebaseConfigured) return null;
  const ref = getSettingsDoc();
  if (!ref) return null;
  try {
    const snap = await getDoc(ref);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (error) {
    console.error('Error getting Nexvora company settings:', error);
    return null;
  }
};

export const saveCompanySettingsToFirestore = async (settings) => {
  requireFirebaseDb();
  const ref = getSettingsDoc();
  if (!ref) throw new Error('Firebase live connection is disabled.');

  const payload = {
    updatedAt: serverTimestamp(),
  };

  const stringFields = [
    'companyName',
    'logo',
    'tagline',
    'phone',
    'whatsapp',
    'email',
    'website',
    'address',
    'workingHours',
    'seoTitle',
    'seoDescription',
  ];
  for (const key of stringFields) {
    if (typeof settings?.[key] === 'string') {
      payload[key] = settings[key];
    }
  }

  if (settings?.socialLinks && typeof settings.socialLinks === 'object') {
    const rawSocial = settings.socialLinks;
    payload.socialLinks = {
      linkedin: typeof rawSocial.linkedin === 'string' ? rawSocial.linkedin : '',
      twitter: typeof rawSocial.twitter === 'string' ? rawSocial.twitter : '',
      instagram: typeof rawSocial.instagram === 'string' ? rawSocial.instagram : '',
      facebook: typeof rawSocial.facebook === 'string' ? rawSocial.facebook : '',
    };
  }

  await setDoc(ref, payload, { merge: true });
};

export const subscribeToSettings = (callback, onError) => {
  if (!isFirebaseConfigured) return () => {};
  const ref = getSettingsDoc();
  if (!ref) return () => {};
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        callback({ id: snap.id, ...snap.data() });
      } else {
        callback(null);
      }
    },
    onError
  );
};

export const getInternalSettingsFromFirestore = async () => {
  if (!isFirebaseConfigured) return null;
  const ref = getInternalSettingsDoc();
  if (!ref) return null;
  try {
    const snap = await getDoc(ref);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (error) {
    console.error('Error getting Nexvora internal settings:', error);
    return null;
  }
};

export const saveInternalSettingsToFirestore = async (internalSettings) => {
  requireFirebaseDb();
  const ref = getInternalSettingsDoc();
  if (!ref) throw new Error('Firebase live connection is disabled.');

  const payload = {
    updatedAt: serverTimestamp(),
  };
  if (typeof internalSettings?.maintenanceMode === 'boolean') {
    payload.maintenanceMode = internalSettings.maintenanceMode;
  }
  await setDoc(ref, payload, { merge: true });
};

export const subscribeToInternalSettings = (callback, onError) => {
  if (!isFirebaseConfigured) return () => {};
  const ref = getInternalSettingsDoc();
  if (!ref) return () => {};
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) callback({ id: snap.id, ...snap.data() });
    },
    onError
  );
};

// ==========================================================================
// AUDIT LOGS — Firestore (collection: "auditLogs", append-only)
// ==========================================================================

export const logActionToFirestore = async ({
  userId = '',
  userName = '',
  action,
  module,
  recordId = '',
  description,
  metadata = {},
}) => {
  if (!isFirebaseConfigured || !db) return;
  try {
    const resolvedUserId = userId || auth?.currentUser?.uid || '';
    const resolvedUserName = userName || auth?.currentUser?.email || 'Admin';
    await addDoc(collection(db, 'auditLogs'), {
      userId: resolvedUserId,
      userName: resolvedUserName,
      action,
      module,
      recordId,
      description,
      ipAddress: '',
      metadata,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Audit log write failed (non-blocking):', error);
  }
};

export const getAuditLogsFromFirestore = async (limitCount = 100) => {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(collection(db, 'auditLogs'), orderBy('timestamp', 'desc'), limit(limitCount));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      return { ...obj, user: obj.userName, details: obj.description };
    });
  } catch (error) {
    console.error('Error getting audit logs:', error);
    return [];
  }
};

export const subscribeToAuditLogs = (callback, onError, limitCount = 100) => {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, 'auditLogs'), orderBy('timestamp', 'desc'), limit(limitCount));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return { ...obj, user: obj.userName, details: obj.description };
        })
      ),
    onError
  );
};

// ==========================================================================
// USERS — Firestore (collection: "users", read-only from client)
// ==========================================================================

export const getUserProfileFromFirestore = async (uid) => {
  const firestore = requireFirebaseDb();
  const snap = await getDoc(doc(firestore, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

/**
 * Verify whether an authenticated Firebase user is an Active administrator.
 * Never writes or auto-provisions admin roles from the client.
 */
export const verifyAdminAuthorization = async (uid) => {
  if (!uid) {
    return { status: 'unauthorized', profile: null, message: 'No authenticated user.' };
  }
  if (!isFirebaseConfigured || !db) {
    return { status: 'error', profile: null, message: 'Firebase live connection is disabled.' };
  }

  try {
    const profile = await getUserProfileFromFirestore(uid);
    if (!profile || profile.role !== 'admin') {
      return {
        status: 'unauthorized',
        profile: profile || null,
        message: 'Access denied. This account is not authorized as an administrator.',
      };
    }

    if (profile.status !== 'Active') {
      return {
        status: 'disabled',
        profile,
        message: 'This administrator account is currently disabled. Please contact the organization owner.',
      };
    }

    return { status: 'authorized', profile };
  } catch (error) {
    console.error('Error verifying administrator profile:', error);
    return {
      status: 'error',
      code: error?.code || 'unknown',
      profile: null,
      message: `Unable to verify administrator authorization (${error?.code || 'Firestore error'}).`,
    };
  }
};

export const subscribeToUserProfile = (uid, callback, onError) => {
  if (!isFirebaseConfigured || !db || !uid) return () => {};
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    },
    onError
  );
};

// ==========================================================================
// FIREBASE AUTHENTICATION — Strict Firebase Auth + Firestore Admin RBAC
// ==========================================================================

function mapFirebaseAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
      return 'Invalid email or password.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/user-not-found':
      return 'No account exists for this email address.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This Firebase Authentication account has been disabled.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please wait a few minutes and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is disabled in Firebase Authentication.';
    case 'auth/network-request-failed':
      return 'Network error connecting to Firebase Authentication. Please check your connection.';
    default:
      return error?.message || `Authentication failed (${code || 'unknown error'}).`;
  }
}

export const loginAdmin = async (email, password) => {
  if (!isFirebaseConfigured || !auth) {
    return {
      success: false,
      status: 'unauthenticated',
      message: 'Live Firebase connection is disabled.',
    };
  }

  const trimmedEmail = (email || '').trim();
  if (!trimmedEmail || !password) {
    return { success: false, status: 'unauthenticated', message: 'Email and password are required.' };
  }

  let userCredential;
  try {
    userCredential = await signInWithEmailAndPassword(auth, trimmedEmail, password);
  } catch (error) {
    console.warn('Firebase authentication failed:', error?.code || error?.message);
    return {
      success: false,
      status: 'unauthenticated',
      code: error?.code || '',
      message: mapFirebaseAuthError(error),
    };
  }

  const { user } = userCredential;
  const authCheck = await verifyAdminAuthorization(user.uid);

  if (authCheck.status !== 'authorized') {
    await signOut(auth).catch(() => {});
    return {
      success: false,
      status: authCheck.status,
      code: authCheck.code || '',
      message: authCheck.message,
    };
  }

  logActionToFirestore({
    userId: user.uid,
    userName: user.email,
    action: 'Admin Login',
    module: 'Authentication',
    description: `Admin logged in via NEXVORA portal: ${user.email}`,
  }).catch(() => {});

  return { success: true, status: 'authorized', user, profile: authCheck.profile };
};

export const logoutAdmin = async (userId = '', userEmail = '') => {
  if (!isFirebaseConfigured || !auth) return { success: true };

  const activeUid = auth.currentUser?.uid || userId;
  const activeEmail = auth.currentUser?.email || userEmail;

  try {
    if (activeUid) {
      await logActionToFirestore({
        userId: activeUid,
        userName: activeEmail,
        action: 'Admin Logout',
        module: 'Authentication',
        description: `Admin logged out from NEXVORA portal: ${activeEmail}`,
      });
    }
  } catch (_) {
    // Non-blocking
  }

  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Sign-out error:', error);
    return { success: false, message: error?.message || 'Sign-out failed.' };
  }
};

export const clearAuthSession = async () => {
  if (!isFirebaseConfigured || !auth) return { success: true };
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Clear auth session error:', error);
    return { success: false, message: error?.message || 'Sign-out failed.' };
  }
};

export const subscribeToAuthState = (callback) => {
  if (!isFirebaseConfigured || !auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};

// ==========================================================================
// PUBLIC READ HELPERS (Unauthenticated Status-Filtered Reads)
// ==========================================================================

export const getPublicProjects = async () => {
  const firestore = requireFirebaseDb();
  const q = query(collection(firestore, 'projects'), where('status', '==', 'Active'));
  const snap = await getDocs(q);
  return snap.docs
    .map(docToObj)
    .sort((a, b) => toTimestampMillis(b.createdAt) - toTimestampMillis(a.createdAt));
};

export const getPublicServices = async () => {
  const firestore = requireFirebaseDb();
  const q = query(collection(firestore, 'services'), where('status', '==', 'Active'));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        title: obj.title || obj.serviceName || '',
        summary: obj.summary || obj.description || '',
      };
    })
    .sort((a, b) => toFiniteOrder(a.order) - toFiniteOrder(b.order));
};

export const getPublicReviews = async () => {
  const firestore = requireFirebaseDb();
  const q = query(collection(firestore, 'clientReviews'), where('status', '==', 'Published'));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        author: obj.author || obj.clientName || '',
        quote: obj.quote || obj.review || '',
      };
    })
    .sort((a, b) => toTimestampMillis(b.createdAt) - toTimestampMillis(a.createdAt));
};

export const getPublicFaqs = async () => {
  const firestore = requireFirebaseDb();
  const q = query(collection(firestore, 'faqs'), where('status', '==', 'Active'));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        q: obj.q || obj.question || '',
        a: obj.a || obj.answer || '',
        published: obj.status === 'Active',
      };
    })
    .sort((a, b) => toFiniteOrder(a.order) - toFiniteOrder(b.order));
};
