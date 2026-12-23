import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  Play,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROJECT_INFO } from '../../data/artefino.data';
import { saveBrochureEnquiryRecord } from '../../services/enquiry.service';
import { isValidEmail, isValidIndianMobile } from '../../utils/validation';
import { useModalBehavior } from '../../hooks/use-modal-behavior';
import { submitLead } from '../../services/lead-delivery.service';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  interestedIn: '',
  budget: '4 BHK Residence',
  message: '',
};

export default function BrochureModal({
  isOpen,
  onClose,
  brochureAccess,
  onUnlock,
  onResetAccess,
  onShowToast,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dialogRef = useRef(null);
  useModalBehavior(isOpen, onClose, { containerRef: dialogRef });

  // Clear stale validation messages each time the dialog is reopened (render-phase reset)
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (wasOpen !== isOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setServerError('');
      setFieldErrors({});
    }
  }

  if (!isOpen || typeof document === 'undefined') return null;

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const validateForm = () => {
    const errors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedInterest = formData.interestedIn.trim();

    if (trimmedName.length < 2) {
      errors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    if (!isValidIndianMobile(formData.mobile)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!trimmedInterest) {
      errors.interestedIn = 'Please select what you would like to request.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    setServerError('');

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const saved = saveBrochureEnquiryRecord({
        fullName: formData.fullName.trim(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        interestedIn: formData.interestedIn.trim(),
        budget: formData.budget.trim(),
        message: formData.message.trim(),
        projectName: PROJECT_INFO.fullTitle,
        brochureName: PROJECT_INFO.media.brochureName,
      });
      submitLead('brochure-enquiry', saved);

      onUnlock?.({
        referenceId: saved.referenceId,
        projectName: saved.projectName,
        brochureName: saved.brochureName,
        fullName: saved.fullName,
        email: saved.email,
        interestedIn: saved.interestedIn,
        budget: saved.budget,
        message: saved.message,
        submittedAt: saved.submittedAt,
      });
      setFormData(INITIAL_FORM);
      onShowToast?.(
        `Enquiry recorded (Ref ${saved.referenceId}). Connect via WhatsApp or Email for instant floor plans.`,
        'success'
      );
    } catch {
      setServerError('Unable to save your enquiry details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewEnquiry = () => {
    setServerError('');
    setFieldErrors({});
    onResetAccess?.();
  };

  const isSubmitted = Boolean(brochureAccess?.referenceId);

  const buildWhatsAppLink = () => {
    if (!brochureAccess) return PROJECT_INFO.contact.whatsappHref;
    const text = [
      'Hello ARTEFINO | THALTEJ Team,',
      `Reference: ${brochureAccess.referenceId}`,
      `Name: ${brochureAccess.fullName}`,
      `Request: ${brochureAccess.interestedIn}`,
      brochureAccess.budget ? `Preference: ${brochureAccess.budget}` : null,
      brochureAccess.message ? `Notes: ${brochureAccess.message}` : null,
      'Please share the floor plans and complete project details.',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${PROJECT_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoLink = () => {
    if (!brochureAccess) return PROJECT_INFO.contact.emailHref;
    const subject = `ARTEFINO | THALTEJ Enquiry (${brochureAccess.referenceId})`;
    const body = [
      `Reference: ${brochureAccess.referenceId}`,
      `Name: ${brochureAccess.fullName}`,
      `Interest: ${brochureAccess.interestedIn}`,
      brochureAccess.budget ? `Residence Preference: ${brochureAccess.budget}` : null,
      brochureAccess.message ? `Message: ${brochureAccess.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${PROJECT_INFO.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return createPortal(
    <div
      className="theme-ink fixed inset-0 z-[300] bg-canvas/75 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl m-auto max-h-[94vh] bg-surface border border-line flex flex-col overflow-hidden transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Warm Paper Header */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-canvas border-b border-line text-fg shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent-soft shrink-0">
              {isSubmitted ? <CheckCircle2 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-sans text-accent font-normal">
                {isSubmitted ? 'Enquiry Confirmed' : 'Official 4 BHK Project Dossier'}
              </p>
              <h3 id="brochure-modal-title" className="text-base sm:text-lg font-serif text-fg truncate font-normal">
                {PROJECT_INFO.media.brochureName}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close brochure dialog"
            className="p-2 rounded-full bg-surface border border-line text-muted hover:bg-accent hover:text-cream hover:border-accent transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        {!isSubmitted ? (
          <div className="p-5 sm:p-7 overflow-y-auto space-y-5 bg-surface">
            <div className="p-4 bg-fg/[0.05] border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-base font-serif text-fg font-medium">
                    Request Floor Plans, Pricing &amp; Availability for ARTEFINO | THALTEJ
                  </p>
                  <p className="text-[15px] text-muted mt-1 leading-relaxed">
                    Includes details on our 165 exclusive 4 BHK residences, 21&apos;7&quot; × 5&apos; balcony option, 43,200 sq. ft. podium, and possession timeline.
                  </p>
                </div>
              </div>
              <a
                href={PROJECT_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-line bg-fg/[0.04] hover:border-accent text-[15px] font-normal text-fg shrink-0 self-start sm:self-center"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3 h-3 text-accent" />
              </a>
            </div>

            {serverError && (
              <div
                role="alert"
                className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-[15px] flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brochure-fullName"
                    className="block text-[15px] font-sans text-muted mb-1.5 font-medium"
                  >
                    Full Name <span className="text-[#b84c2b]">*</span>
                  </label>
                  <input
                    id="brochure-fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className={`w-full px-3.5 py-2.5 bg-fg/[0.05] border text-sm text-fg placeholder:text-muted focus:outline-none transition-colors ${
                      fieldErrors.fullName
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-line focus:border-accent'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="text-[15px] text-red-600 mt-1">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brochure-mobile"
                    className="block text-[15px] font-sans text-muted mb-1.5 font-medium"
                  >
                    Mobile Number <span className="text-[#b84c2b]">*</span>
                  </label>
                  <input
                    id="brochure-mobile"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="e.g. 6358226905"
                    value={formData.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.mobile)}
                    className={`w-full px-3.5 py-2.5 bg-fg/[0.05] border text-sm text-fg placeholder:text-muted focus:outline-none transition-colors ${
                      fieldErrors.mobile
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-line focus:border-accent'
                    }`}
                  />
                  {fieldErrors.mobile && (
                    <p className="text-[15px] text-red-600 mt-1">{fieldErrors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brochure-email"
                    className="block text-[15px] font-sans text-muted mb-1.5 font-medium"
                  >
                    Email Address <span className="text-[#b84c2b]">*</span>
                  </label>
                  <input
                    id="brochure-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full px-3.5 py-2.5 bg-fg/[0.05] border text-sm text-fg placeholder:text-muted focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-line focus:border-accent'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="text-[15px] text-red-600 mt-1">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brochure-interestedIn"
                    className="block text-[15px] font-sans text-muted mb-1.5 font-medium"
                  >
                    Interested In <span className="text-[#b84c2b]">*</span>
                  </label>
                  <select
                    id="brochure-interestedIn"
                    required
                    value={formData.interestedIn}
                    onChange={(e) => handleFieldChange('interestedIn', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.interestedIn)}
                    className={`w-full px-3.5 py-2.5 bg-fg/[0.05] border text-sm text-fg focus:outline-none transition-colors cursor-pointer ${
                      fieldErrors.interestedIn
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-line focus:border-accent'
                    }`}
                  >
                    <option value="">Select your requirement</option>
                    {PROJECT_INFO.media.brochureInterests.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.interestedIn && (
                    <p className="text-[15px] text-red-600 mt-1">{fieldErrors.interestedIn}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="brochure-preference"
                  className="block text-[15px] font-sans text-muted mb-1.5 font-medium"
                >
                  Residence Option
                </label>
                <select
                  id="brochure-preference"
                  value={formData.budget}
                  onChange={(e) => handleFieldChange('budget', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-fg/[0.05] border border-line focus:border-accent text-base text-fg focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="4 BHK Residence">4 BHK Residence (2 Living Areas + 4 Master Bedrooms)</option>
                  <option value={'4 BHK + 21\'7" × 5\' Large Balcony Option'}>
                    4 BHK + 21&apos;7&quot; × 5&apos; Large Balcony Option
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="brochure-message"
                  className="block text-[15px] font-sans text-muted mb-1.5 font-medium"
                >
                  Message <span className="text-muted font-normal">(Optional)</span>
                </label>
                <textarea
                  id="brochure-message"
                  rows={2}
                  placeholder="Floor preference, sample house tour date, or specific questions..."
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-fg/[0.05] border border-line focus:border-accent text-base text-fg placeholder:text-muted focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[15px] text-muted">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  Direct contact: {PROJECT_INFO.contact.phoneShortDisplay} · {PROJECT_INFO.contact.email}
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover disabled:opacity-60 text-on-accent text-[15px] font-sans font-normal transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
            <div
              role="status"
              className="p-4 bg-emerald-50 border border-emerald-200 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-base font-normal text-emerald-950">
                  Thank you{brochureAccess.fullName ? `, ${brochureAccess.fullName}` : ''}! Your request has been saved.
                </p>
                <p className="text-[15px] text-emerald-800 mt-1">
                  Reference ID: <span className="font-mono font-normal">{brochureAccess.referenceId}</span> •{' '}
                  <span className="font-medium">{brochureAccess.projectName}</span>
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 bg-fg/[0.05] border border-line space-y-3">
              <span className="inline-block text-[15px] font-sans text-accent font-normal">
                {PROJECT_INFO.fullTitle} • {PROJECT_INFO.locationShort}
              </span>
              <h4 className="font-serif text-lg sm:text-xl text-fg">
                Your Official E-Brochure &amp; Walkthroughs Are Ready
              </h4>
              <p className="text-[15px] text-muted leading-relaxed">
                Download the complete 28-page ARTEFINO PDF brochure immediately, or send your enquiry reference via WhatsApp or Email for current unit availability and site visit slots.
              </p>
              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-cream text-[15px] font-sans font-normal transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Artefino Brochure (PDF)</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-ink inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-ink hover:bg-black text-cream text-[15px] font-sans font-normal transition-all"
              >
                <MessageCircle className="w-4 h-4 text-accent-soft" />
                <span>Send on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted" />
              </a>

              <a
                href={buildMailtoLink()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-sans font-normal transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Email info@artefino.xyz</span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-line text-[15px] text-muted">
              <a
                href={PROJECT_INFO.media.videos[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-fg hover:text-accent font-medium transition-colors underline underline-offset-4"
              >
                <Play className="w-3.5 h-3.5 fill-current text-accent" />
                <span>Watch Furnished Sample House</span>
              </a>

              <button
                type="button"
                onClick={handleNewEnquiry}
                className="text-muted hover:text-fg transition-colors cursor-pointer"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.getElementById('modal-root') || document.body,
  );
}
