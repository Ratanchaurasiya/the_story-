import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import Breadcrumbs from '../components/ui/breadcrumbs';
import TypewriterTitle from '../components/ui/typewriter-title';
import { PROJECT_INFO } from '../data/artefino.data';

const TERMS_SECTIONS = [
  { id: 'general-use', title: '1. General Terms of Use' },
  { id: 'visuals-disclaimer', title: '2. Visuals & Specifications Disclaimer' },
  { id: 'due-diligence', title: '3. Site Inspection & Verification' },
  { id: 'intellectual-property', title: '4. Project Assets & Media' },
  { id: 'jurisdiction', title: '5. Governing Law & Jurisdiction' },
];

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState('general-use');

  return (
    <div className="pt-28 sm:pt-32 pb-20 shell space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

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
            Terms &amp; Conditions
          </TypewriterTitle>
          <p className="text-base text-fg-soft font-light leading-relaxed">
            Please review these terms and official brochure disclosures before using the THE STORIES | NARANPURA website or scheduling a site visit.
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
              {TERMS_SECTIONS.map((sec) => (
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
              THE STORIES Inquiry Desk
            </span>
            <div className="space-y-2 pt-1 text-[15px]">
              <a href={PROJECT_INFO.contact.phoneHref} className="flex items-center gap-2 text-fg hover:text-accent transition-colors">
                <Phone className="w-3.5 h-3.5 text-accent-soft" />
                <span>{PROJECT_INFO.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 border-t border-line py-8 sm:py-12 space-y-10 text-[15px] text-fg-soft leading-relaxed font-light">
          <div className="py-4 border-t border-line text-[15px] text-fg-soft font-sans space-y-1">
            <p>
              By accessing this website, you agree to comply with these Terms &amp; Conditions governing the digital presentation of THE STORIES | NARANPURA by <strong className="text-fg">{PROJECT_INFO.developerFull}</strong>.
            </p>
            <p className="font-mono text-[15px] text-muted">
              Gujarat RERA: {PROJECT_INFO.reraNumber} · {PROJECT_INFO.reraWebsite}
            </p>
          </div>

          <section id="general-use" className="space-y-3 pt-2">
            <h2 className="text-[24px] leading-tight text-fg">
              1. General Terms of Use &amp; Statutory Charges
            </h2>
            <p>
              UGVCL power charges, gas charges, legal charges, and other government charges shall be paid separately. The maintenance deposit shall be paid separately. Stamp duty, registration fees, and applicable taxes on the allotment and possession of the property shall be borne by the purchaser as per prevailing law. Any additional liabilities due to changes in by-laws or government laws shall be borne by the members. A new rate will be applicable in case of a delay in payment terms. Terms &amp; Conditions will be a separate agreement.
            </p>
          </section>

          <section id="visuals-disclaimer" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              2. Visuals &amp; Specifications Disclaimer
            </h2>
            <p>
              Premium quality materials or equivalent branded products shall be used for all construction work. Right of any changes in dimensions, design &amp; specifications will be reserved with the developer, which shall be binding for all members. External changes are strictly not allowed. Variations may occur per local regulations and the developer’s policy of improvement.
            </p>
          </section>

          <section id="due-diligence" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              3. Site Inspection &amp; Verification
            </h2>
            <p>
              This brochure and website are meant only for information, presentation &amp; guidance purposes; it is not an authorized document or an agreement and does not form the basis of any contract. Recipients are advised to visit {PROJECT_INFO.address} prior to making any purchase decision.
            </p>
          </section>

          <section id="intellectual-property" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              4. Project Assets &amp; Premises Conduct
            </h2>
            <p>
              All architectural plans, renders, and materials published on this site belong to {PROJECT_INFO.developerFull} (THE STORIES | NARANPURA) and may not be reproduced commercially without authorization.
            </p>
          </section>

          <section id="jurisdiction" className="space-y-3 pt-6 border-t border-line">
            <h2 className="text-[24px] leading-tight text-fg">
              5. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              All specifications shall be governed solely by the final agreement executed between the parties. Subject to Ahmedabad Jurisdiction — T&amp;C Apply.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
