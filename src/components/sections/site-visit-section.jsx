import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PROJECT_INFO } from '../../data/artefino.data';
import {
  isDuplicateSiteVisit,
  saveSiteVisitRecord,
} from '../../services/enquiry.service';
import { submitLead } from '../../services/lead-delivery.service';
import {
  isValidEmail,
  isValidIndianMobile,
  normalizeIndianMobile,
} from '../../utils/validation';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function formatDay(iso) {
  const [year, month, day] = String(iso).split('-').map(Number);
  return month ? `${day} ${MONTHS[month - 1]} ${year}` : iso;
}

export default function SiteVisitSection({ onShowToast }) {
  const todayIso = getTodayIso();

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    visitDate: todayIso,
    bhk: '4 BHK Residence',
    budget: 'Site Visit & Sample House Tour',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const nameTrimmed = formData.fullName.trim();
    if (nameTrimmed.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const mobileNormalized = normalizeIndianMobile(formData.mobile);
    if (!isValidIndianMobile(mobileNormalized)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 6358226905).';
    }

    if (formData.email.trim() && !isValidEmail(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.visitDate) {
      nextErrors.visitDate = 'Please select your preferred site visit date.';
    } else if (formData.visitDate < todayIso) {
      nextErrors.visitDate = 'Site visit date cannot be in the past.';
    }

    if (!String(formData.bhk || '').trim()) {
      nextErrors.bhk = 'Please select your unit preference.';
    }

    if (!String(formData.budget || '').trim()) {
      nextErrors.budget = 'Please select your enquiry focus.';
    }

    setErrors(nextErrors);
    const hasExpandedError = Boolean(
      nextErrors.email || nextErrors.visitDate || nextErrors.bhk || nextErrors.budget,
    );
    if (hasExpandedError) {
      setShowMoreOptions(true);
    }
    return { valid: Object.keys(nextErrors).length === 0, mobileNormalized };
  };

  const buildWhatsAppUrl = (record = submittedRecord) => {
    const source = record || formData;
    const text = [
      'Hello ARTEFINO | THALTEJ Team,',
      'I would like to schedule a site visit and get more details.',
      source.fullName ? `Name: ${String(source.fullName).trim()}` : null,
      source.mobile ? `Mobile: ${String(source.mobile).trim()}` : null,
      source.visitDate ? `Preferred Date: ${source.visitDate}` : null,
      source.bhk ? `Configuration: ${source.bhk}` : null,
      source.budget ? `Purpose: ${source.budget}` : null,
      source.message ? `Message: ${String(source.message).trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${PROJECT_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError('');

    const { valid, mobileNormalized } = validate();
    if (!valid) {
      if (onShowToast) onShowToast('Please review the highlighted fields in the form.', 'error');
      return;
    }

    if (isDuplicateSiteVisit(mobileNormalized, formData.visitDate, formData.bhk)) {
      const dupMsg =
        `A site visit request with this mobile number and date/preference was already submitted. Call ${PROJECT_INFO.contact.phoneShortDisplay} to modify your appointment.`;
      setSubmitError(dupMsg);
      if (onShowToast) onShowToast(dupMsg, 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const savedRecord = saveSiteVisitRecord({
        project: PROJECT_INFO.fullTitle,
        fullName: formData.fullName.trim(),
        mobile: `+91${mobileNormalized}`,
        email: formData.email.trim(),
        visitDate: formData.visitDate,
        bhk: formData.bhk,
        budget: formData.budget,
        message: formData.message.trim(),
      });

      submitLead('site-visit', savedRecord);
      setSubmittedRecord(savedRecord);
      // The thank-you panel replaces any earlier error message
      onShowToast?.(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const setField = (name) => (event) => {
    const { value } = event.target;
    setFormData((data) => ({ ...data, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const fieldProps = (id, name) => ({
    id,
    value: formData[name],
    onChange: setField(name),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${id}-error` : undefined,
    className: 'field',
  });

  return (
    <section id="site-visit" className="visit theme-ink" data-tone="ink">
      <div className="shell visit-grid">
        <div className="visit-intro">
          <h2 className="type-title">Come and stand in the light yourself.</h2>
          <p className="type-lead">
            Visits are private and by appointment, every day. You will see two complete homes: one furnished, one bare.
          </p>
          <div className="visit-contact">
            <a href={PROJECT_INFO.contact.phoneHref} className="link-draw">{PROJECT_INFO.contact.phoneDisplay}</a>
            <a href={PROJECT_INFO.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="link-draw">
              WhatsApp
            </a>
            <a href={PROJECT_INFO.contact.emailHref} className="link-draw">{PROJECT_INFO.contact.email}</a>
          </div>
          <a href={PROJECT_INFO.media.googleMapsShortUrl} target="_blank" rel="noopener noreferrer" className="visit-address">
            {PROJECT_INFO.address}
          </a>
        </div>

        <div className="visit-form">
          {submitError && <p role="alert" className="visit-alert">{submitError}</p>}

          {!submittedRecord ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="visit-field">
                <label htmlFor="sv-name">Your name</label>
                <input {...fieldProps('sv-name', 'fullName')} type="text" autoComplete="name" required />
                {errors.fullName && <p id="sv-name-error" role="alert">{errors.fullName}</p>}
              </div>

              <div className="visit-field">
                <label htmlFor="sv-mobile">Mobile number</label>
                <input
                  {...fieldProps('sv-mobile', 'mobile')}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  maxLength={16}
                  required
                />
                {errors.mobile && <p id="sv-mobile-error" role="alert">{errors.mobile}</p>}
              </div>

              <div className="visit-field">
                <label htmlFor="sv-date">Preferred day</label>
                <input {...fieldProps('sv-date', 'visitDate')} type="date" min={todayIso} required />
                {errors.visitDate && <p id="sv-date-error" role="alert">{errors.visitDate}</p>}
              </div>

              <button
                type="button"
                className="visit-more"
                aria-expanded={showMoreOptions}
                aria-controls="sv-more-options"
                onClick={() => setShowMoreOptions((prev) => !prev)}
              >
                {showMoreOptions ? 'Fewer details' : 'Add more details (optional)'}
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showMoreOptions ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>

              {showMoreOptions && (
                <div id="sv-more-options" className="visit-options animate-fadeIn">
                  <div className="visit-field">
                    <label htmlFor="sv-email">Email</label>
                    <input {...fieldProps('sv-email', 'email')} type="email" autoComplete="email" />
                    {errors.email && <p id="sv-email-error" role="alert">{errors.email}</p>}
                  </div>
                  <div className="visit-field">
                    <label htmlFor="sv-focus">What would you like to talk about?</label>
                    <select {...fieldProps('sv-focus', 'budget')}>
                      <option value="Site Visit & Sample House Tour">Site visit and sample homes</option>
                      <option value="4 BHK Floor Plans & Pricing">Floor plans and pricing</option>
                      <option value="Possession & Availability">Possession and availability</option>
                    </select>
                    {errors.budget && <p id="sv-focus-error" role="alert">{errors.budget}</p>}
                  </div>
                  <div className="visit-field">
                    <label htmlFor="sv-bhk">Residence</label>
                    <select {...fieldProps('sv-bhk', 'bhk')}>
                      <option value="4 BHK Residence">4 BHK residence</option>
                      <option value={'4 BHK + 21\'7" × 5\' Large Balcony'}>4 BHK with the 21′7″ × 5′ balcony</option>
                    </select>
                    {errors.bhk && <p id="sv-bhk-error" role="alert">{errors.bhk}</p>}
                  </div>
                  <div className="visit-field">
                    <label htmlFor="sv-message">Anything we should know?</label>
                    <textarea {...fieldProps('sv-message', 'message')} rows={2} />
                  </div>
                </div>
              )}

              <div className="visit-actions">
                <button type="submit" disabled={isSubmitting} className="btn btn-solid">
                  {isSubmitting ? 'Sending…' : 'Request a visit'}
                </button>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  Send on WhatsApp
                </a>
              </div>
            </form>
          ) : (
            <div role="status" aria-live="polite" className="visit-done animate-fadeIn">
              <h3 className="type-title">Thank you, {submittedRecord.fullName}.</h3>
              <p className="type-lead">
                Your request for {formatDay(submittedRecord.visitDate)} is noted. Send it to our team on WhatsApp, or call us, to confirm the time.
              </p>
              <p className="visit-reference">Reference {submittedRecord.referenceId}</p>
              <div className="visit-actions">
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                  Confirm on WhatsApp
                </a>
                <button type="button" onClick={() => setSubmittedRecord(null)} className="btn btn-line">
                  Request another day
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
