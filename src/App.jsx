import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import FeaturedProjects from './components/FeaturedProjects';
import ProcessSection from './components/ProcessSection';
import IndustriesSection from './components/IndustriesSection';
import TechStackSection from './components/TechStackSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ServiceDetailModal from './components/ServiceDetailModal';
import CaseStudyModal from './components/CaseStudyModal';
import LegalModal from './components/LegalModal';
import AdminModal from './components/admin/AdminModal';
import { adminStore } from './utils/adminStore';
import { NEXVORA_BRAND } from './config/nexvoraBrand';
import { isFirebaseConfigured } from './firebase';
import {
  subscribeToSettings,
  getPublicProjects,
  getPublicServices,
  getPublicReviews,
  getPublicFaqs,
} from './firebaseStore';

export default function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState('');
  const [activeServiceModal, setActiveServiceModal] = useState(null);
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [legalModalType, setLegalModalType] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [, setStoreVersion] = useState(0);
  const [firestoreSettings, setFirestoreSettings] = useState(null);
  const [firestoreProjects, setFirestoreProjects] = useState(null);
  const [firestoreServices, setFirestoreServices] = useState(null);
  const [firestoreTestimonials, setFirestoreTestimonials] = useState(null);
  const [firestoreFaqs, setFirestoreFaqs] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const handleUpdate = () => setStoreVersion((v) => v + 1);
    window.addEventListener('nexvora_store_update', handleUpdate);

    let unsubSettings = () => {};
    if (isFirebaseConfigured) {
      unsubSettings = subscribeToSettings(
        (s) => {
          if (isMounted) setFirestoreSettings(s);
        },
        (err) => {
          console.warn(
            'Public Nexvora company settings subscription error; retaining fallback:',
            err?.code || err?.message || 'Unknown error'
          );
        }
      );

      const loadPublicCollection = (fetcher, setter, label) => {
        fetcher()
          .then((data) => {
            if (isMounted && Array.isArray(data)) {
              setter(data);
            }
          })
          .catch((err) => {
            console.warn(
              `Public ${label} fetch failed:`,
              err?.code || err?.message || 'Unknown error'
            );
            if (isMounted) {
              setter([]);
            }
          });
      };

      loadPublicCollection(getPublicProjects, setFirestoreProjects, 'projects');
      loadPublicCollection(getPublicServices, setFirestoreServices, 'services');
      loadPublicCollection(getPublicReviews, setFirestoreTestimonials, 'reviews');
      loadPublicCollection(getPublicFaqs, setFirestoreFaqs, 'FAQs');
    }

    return () => {
      isMounted = false;
      window.removeEventListener('nexvora_store_update', handleUpdate);
      try {
        unsubSettings();
      } catch (_) {
        // Ignore listener cleanup errors
      }
    };
  }, []);

  const projects = isFirebaseConfigured ? (firestoreProjects ?? []) : adminStore.getProjects();
  const services = isFirebaseConfigured ? (firestoreServices ?? []) : adminStore.getServices();
  const faqs = isFirebaseConfigured ? (firestoreFaqs ?? []) : adminStore.getFaqs();
  const testimonials = isFirebaseConfigured ? (firestoreTestimonials ?? []) : adminStore.getTestimonials();
  const baseSettings = isFirebaseConfigured ? (firestoreSettings || {}) : adminStore.getSettings();
  const settings = {
    ...baseSettings,
    companyName: baseSettings?.companyName || NEXVORA_BRAND.fullTitle,
    tagline: baseSettings?.tagline || NEXVORA_BRAND.tagline,
    email: baseSettings?.email || NEXVORA_BRAND.email,
    phone: baseSettings?.phone || NEXVORA_BRAND.phone,
    whatsapp: baseSettings?.whatsapp || baseSettings?.phone || NEXVORA_BRAND.phone,
    logo: baseSettings?.logo || '/Nexvora.jpeg',
    seoTitle: baseSettings?.seoTitle || NEXVORA_BRAND.seoTitle,
    seoDescription: baseSettings?.seoDescription || NEXVORA_BRAND.seoDescription,
  };

  useEffect(() => {
    const nextTitle = settings?.seoTitle || NEXVORA_BRAND.seoTitle;
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }

    const nextDesc = settings?.seoDescription || NEXVORA_BRAND.seoDescription;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', nextDesc);
  }, [settings?.seoTitle, settings?.seoDescription]);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('nexvora_theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('nexvora_theme', nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);
    } catch {
      // Ignored
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleOpenContact = (serviceId = '') => {
    const safeService = typeof serviceId === 'string' ? serviceId : '';
    setSelectedServiceForContact(safeService);
    setContactModalOpen(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        onOpenContact={() => handleOpenContact('')}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main style={{ flex: 1 }}>
        <Hero onOpenContact={handleOpenContact} />

        <TrustStrip />

        <ServicesSection
          services={services}
          onSelectService={(service) => setActiveServiceModal(service)}
          onOpenContact={handleOpenContact}
        />

        <AboutSection onOpenContact={() => handleOpenContact('')} />

        <FeaturedProjects
          projects={projects}
          onSelectProject={(project) => setActiveProjectModal(project)}
        />

        <ProcessSection />

        <IndustriesSection onOpenContact={() => handleOpenContact('')} />

        <TechStackSection />

        <TestimonialsSection testimonials={testimonials} />

        <FaqSection
          faqs={faqs}
          onOpenContact={() => handleOpenContact('')}
        />

        <FinalCta onOpenContact={() => handleOpenContact('')} />
      </main>

      <Footer
        onOpenContact={() => handleOpenContact('')}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenLegal={(type) => setLegalModalType(type)}
        theme={theme}
        settings={settings}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        preselectedService={selectedServiceForContact}
      />

      <ServiceDetailModal
        service={activeServiceModal}
        isOpen={!!activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
        onStartProject={(serviceId) => {
          setActiveServiceModal(null);
          handleOpenContact(serviceId);
        }}
      />

      <CaseStudyModal
        project={activeProjectModal}
        isOpen={!!activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
        onStartProject={() => {
          setActiveProjectModal(null);
          handleOpenContact('');
        }}
      />

      <LegalModal
        type={legalModalType}
        isOpen={!!legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
