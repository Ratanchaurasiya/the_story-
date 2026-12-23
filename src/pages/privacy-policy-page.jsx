import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Mail } from 'lucide-react';
import Breadcrumbs from '../components/ui/breadcrumbs';
import TypewriterTitle from '../components/ui/typewriter-title';
import { PROJECT_INFO } from '../data/artefino.data';

const SECTIONS = [
  { id: 'non-disclosure', title: '1. Third Party Non-Disclosure' },
  { id: 'data-protection', title: '2. Data Protection & Consent' },
  { id: 'optional-info', title: '3. Optional Information Choice' },
  { id: 'communication', title: '4. Site Visit Communications' },
  { id: 'contact-desk', title: '5. Contact & Updates' },
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState('non-disclosure');

  return (
    <div className="pt-28 sm:pt-32 pb-20 shell space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[15px] font-sans font-normal text-accent-soft hover:text-fg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>

      <div className="border-t border-line py-8 sm:py-12">
        <div className="max-w-3xl space-y-3">
          <TypewriterTitle
            as="h1"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-fg block"
          >
            Privacy Policy
          </TypewriterTitle>
          <p className="text-base text-fg-soft font-light leading-relaxed">
            ARTEFINO | THALTEJ is committed to safeguarding your personal contact details and upholding strict confidentiality across all site visit bookings and homebuyer enquiries.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
          <div className="border-t border-line py-6 space-y-4">
            <span className="text-[15px] font-sans font-normal text-accent-soft block border-b border-line pb-2">
              On this page
            </span>
            <nav className="space-y-1.5">
              {SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setActiveSection(sec.id)}
                  className={`block px-3 py-2 text-xs font-sans transition-colors cursor-pointer ${
                    activeSection === sec.id
                      ? 'bg-canvas border-l-2 border-accent text-fg font-normal'
                      : 'text-fg-soft hover:text-fg hover:bg-fg/[0.07]'
                  }`}
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-line py-6 space-y-3">
            <span className="text-[15px] font-sans font-normal text-muted block">
              Project Contact Desk
            </span>
            <p className="text-[15px] text-fg-soft leading-relaxed">
              For questions regarding your personal data or to update a site visit inquiry, contact the ARTEFINO | THALTEJ desk:
            </p>
            <div className="space-y-2 pt-1 text-[15px]">
              <a href={PROJECT_INFO.contact.phoneHref} className="flex items-center gap-2 text-fg hover:text-accent transition-colors">
                <Phone className="w-3.5 h-3.5 text-accent-soft shrink-0" />
                <span>{PROJECT_INFO.contact.phoneDisplay}</span>
              </a>
              <a href={PROJECT_INFO.contact.emailHref} className="flex items-center gap-2 text-fg hover:text-accent transition-colors">
                <Mail className="w-3.5 h-3.5 text-accent-soft shrink-0" />
                <span>{PROJECT_INFO.contact.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 border-t border-line py-8 sm:py-12 space-y-10 text-[15px] text-fg-soft leading-relaxed font-light">
          <div className="py-4 border-t border-line text-[15px] text-fg-soft font-sans">
            <strong className="text-fg font-normal">Scope:</strong> This Privacy Policy governs information submitted on the official ARTEFINO | THALTEJ website for Thaltej, Ahmedabad.
          </div>

          <section id="non-disclosure" className="space-y-3 pt-2">
            <h2 className="text-[24px] leading-tight text-fg">
              1. Third Party Non-Disclosure
            </h2>
            <p>
              Information submitted by prospective homebuyers to ARTEFINO (such as full name, mobile number, email address, and preferred visit date) is used solely to coordinate your site visit and share requested 4 BHK residence details. It is never sold, rented, or distributed to unrelated third parties.
            </p>
          </section>

          <section id="data-protection" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              2. Data Protection &amp; Consent
            </h2>
            <p>
              Appropriate technical and administrative safeguards protect site visit enquiry records. ARTEFINO never requests sensitive banking passwords, PINs, or CVV numbers via telephone, email, or WhatsApp.
            </p>
          </section>

          <section id="optional-info" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              3. Optional Information Choice
            </h2>
            <p>
              Visitors may freely browse project highlights, 4 BHK architectural details, sample house videos, and location details. Optional fields in the site visit form may be left blank if preferred.
            </p>
          </section>

          <section id="communication" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              4. Site Visit Communications
            </h2>
            <p>
              By submitting a site visit reservation, you authorize the ARTEFINO | THALTEJ team to contact you via phone call, WhatsApp, SMS, or email to confirm your visit slot and share directions to Thaltej, Ahmedabad.
            </p>
          </section>

          <section id="contact-desk" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              5. Contact &amp; Updates
            </h2>
            <p>
              For any privacy-related requests, reach us at {PROJECT_INFO.contact.phoneDisplay} or {PROJECT_INFO.contact.email}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
