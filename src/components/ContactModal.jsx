import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, MessageSquare, ArrowRight, Loader } from 'lucide-react';
import { adminStore } from '../utils/adminStore';
import { addLeadToFirestore } from '../firebaseStore';
import { isFirebaseConfigured } from '../firebase';
import { NEXVORA_BRAND } from '../config/nexvoraBrand';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  company: '',
  service: 'custom-software',
  projectType: '',
  budget: 'growth',
  contactMethod: 'whatsapp',
  message: '',
  consent: true,
};

export default function ContactModal({ isOpen, onClose, preselectedService = '' }) {
  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    service: preselectedService || 'custom-software',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  // Sync preselected service when modal opens with a specific service
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService || prev.service || 'custom-software',
      }));
      setSubmitError('');
      setErrors({});
    }
  }, [isOpen, preselectedService]);

  const handleClose = () => {
    setSubmitted(false);
    setSubmitError('');
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone / WhatsApp number is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.projectType.trim()) newErrors.projectType = 'Please specify your project type';
    if (!formData.message.trim()) newErrors.message = 'Please provide a brief project description';
    if (!formData.consent) newErrors.consent = 'Please confirm consultation consent';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      if (isFirebaseConfigured) {
        await addLeadToFirestore({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          company: formData.company,
          service: formData.service,
          projectType: formData.projectType,
          budget: formData.budget,
          contactMethod: formData.contactMethod,
          message: formData.message,
        });
      } else {
        adminStore.saveLead(formData);
      }
      setSubmitted(true);
    } catch (err) {
      console.error('Firestore lead submission error:', err);
      setSubmitError(
        err?.code === 'permission-denied'
          ? `Unable to submit inquiry due to database permissions. Please reach us directly via WhatsApp (${NEXVORA_BRAND.phone}) or email ${NEXVORA_BRAND.email}.`
          : `Unable to reach the inquiry server right now. Please connect directly via WhatsApp (${NEXVORA_BRAND.phone}) or email ${NEXVORA_BRAND.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '32px' }}>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close contact inquiry modal"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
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

        {!submitted ? (
          <div>
            <div className="section-badge" style={{ marginBottom: '12px' }}>
              <span>NEXVORA TECH INDIA • Project Inquiry</span>
            </div>
            <h2 style={{ fontSize: '1.55rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
              Let&apos;s Architect Your Solution
            </h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Share your requirements below or reach us directly at{' '}
              <a href={NEXVORA_BRAND.emailHref} style={{ color: 'var(--brand-primary)' }}>{NEXVORA_BRAND.email}</a>{' '}
              or <a href={NEXVORA_BRAND.phoneHref} style={{ color: 'var(--brand-primary)' }}>{NEXVORA_BRAND.phone}</a>.
            </p>

            {submitError && (
              <div
                role="alert"
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#FCA5A5',
                  fontSize: '0.84rem',
                  marginBottom: '14px',
                }}
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="modal-grid-2">
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Aarav Patel"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <span style={{ fontSize: '11px', color: '#F87171' }}>{errors.name}</span>}
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-phone">Phone / WhatsApp *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="form-input"
                    placeholder="+91 90224 10301"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  {errors.phone && <span style={{ fontSize: '11px', color: '#F87171' }}>{errors.phone}</span>}
                </div>
              </div>

              <div className="modal-grid-2">
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-email">Business Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <span style={{ fontSize: '11px', color: '#F87171' }}>{errors.email}</span>}
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-company">
                    Company Name <span className="optional">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    className="form-input"
                    placeholder="Your Organization"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-grid-2">
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-service">Interested Service *</label>
                  <select
                    id="contact-service"
                    className="form-select"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="custom-software">Custom Software (CRM, HRM, ERP)</option>
                    <option value="website-development">Website Development (Responsive, SEO)</option>
                    <option value="mobile-applications">Mobile Applications (Android, iOS)</option>
                    <option value="ai-automation">AI &amp; Automation (Chatbots, Workflows)</option>
                    <option value="whatsapp-api">WhatsApp / API Integration</option>
                    <option value="payment-integration">Payment Gateway Integration</option>
                    <option value="ui-ux-design">UI / UX Design &amp; Prototypes</option>
                    <option value="qa-testing">QA &amp; Validation Testing</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-project-type">Project Type *</label>
                  <input
                    id="contact-project-type"
                    type="text"
                    className="form-input"
                    placeholder="e.g. New Build, Redesign, API"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  />
                  {errors.projectType && <span style={{ fontSize: '11px', color: '#F87171' }}>{errors.projectType}</span>}
                </div>
              </div>

              <div className="modal-grid-2">
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label" htmlFor="contact-budget">Budget Scope (Optional)</label>
                  <select
                    id="contact-budget"
                    className="form-select"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="starter">Starter / MVP Scope</option>
                    <option value="growth">Growth / Dedicated Application</option>
                    <option value="enterprise">Enterprise Custom Ecosystem</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <span className="form-label">Preferred Contact Method</span>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '6px', flexWrap: 'wrap' }}>
                    {['whatsapp', 'phone', 'email'].map((method) => (
                      <label key={method} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer', textTransform: 'capitalize' }}>
                        <input
                          type="radio"
                          name="contactMethod"
                          value={method}
                          checked={formData.contactMethod === method}
                          onChange={() => setFormData({ ...formData, contactMethod: method })}
                        />
                        {method === 'phone' ? 'Call' : method}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label" htmlFor="contact-message">Project Description &amp; Objectives *</label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Briefly describe your workflow goals, key features, and target timeline..."
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <span style={{ fontSize: '11px', color: '#F87171' }}>{errors.message}</span>}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  id="consentCheckbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--brand-primary)' }}
                />
                <label htmlFor="consentCheckbox" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  I agree to receive consultation responses from {NEXVORA_BRAND.fullTitle}.
                </label>
              </div>
              {errors.consent && <span style={{ fontSize: '11px', color: '#F87171' }}>{errors.consent}</span>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-lg btn-primary"
                style={{ width: '100%', marginTop: '6px', opacity: isSubmitting ? 0.75 : 1 }}
              >
                {isSubmitting ? (
                  <>
                    <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} /> Submitting Inquiry...
                  </>
                ) : (
                  <>
                    Submit Project Inquiry <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '28px 12px' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: '#10B981',
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '10px' }}>
              Project Inquiry Received!
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '460px', margin: '0 auto 24px' }}>
              Thank you, <strong>{formData.name}</strong>. The {NEXVORA_BRAND.fullTitle} team will review your requirements
              and follow up via <strong>{formData.contactMethod.toUpperCase()}</strong>.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href={`https://wa.me/${NEXVORA_BRAND.whatsappDigits}?text=Hello%20NEXVORA%20TECH%20INDIA,%20I%20just%20submitted%20an%20inquiry%20for%20${encodeURIComponent(formData.service)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md btn-whatsapp"
              >
                <MessageSquare size={16} /> Instant WhatsApp Connect
              </a>

              <button
                type="button"
                onClick={() => {
                  setFormData({ ...INITIAL_FORM, service: preselectedService || 'custom-software' });
                  handleClose();
                }}
                className="btn btn-md btn-secondary"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
