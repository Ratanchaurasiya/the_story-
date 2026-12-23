import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, MapPin, Building2, ArrowRight, Compass, Play } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import {
  COMMUNITY_KEY_METRICS,
  PREMIUM_SPECIFICATIONS,
  PROJECT_CONSULTANTS,
  PROJECT_INFO,
  SPECIAL_FEATURES,
} from '../../data/artefino.data';

const AboutSection = ({
  showIntro = true,
  showHighlightsBand = true,
  showSpecsCards = true,
}) => {
  const hasObsidianBand = showHighlightsBand || showSpecsCards;

  return (
    <section id="about" className="relative bg-transparent border-t border-line">
      {showIntro && (
      <div className="py-20 sm:py-24 shell relative z-10 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <TypewriterTitle
            as="h2"
            className="text-4xl sm:text-5xl font-serif font-normal text-fg block"
          >
            4 BHK <em className="text-accent font-medium">Artistic Homes</em>
          </TypewriterTitle>
          <p className="text-muted text-base leading-relaxed">
            <strong className="font-normal text-fg">A piece of art to adore while calling it your own.</strong>{' '}
            Guided by our RGB philosophy ({PROJECT_INFO.rgbPhilosophy}), ARTEFINO blends 11 storeys across Blocks A to I with 350 ft. of open space — just 1 km from Palladium Mall.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 relative">
            <MotionCard
              delay={0.05}
              hoverY={-4}
              className="relative overflow-hidden border border-line bg-surface text-fg"
            >
              <div className="theme-ink relative h-[240px] sm:h-[260px] overflow-hidden bg-ink">
                <img
                  src={PROJECT_INFO.media.gateDuskUrl}
                  alt="ARTEFINO Thaltej dusk entrance elevation"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <Link
                  to="/sample-house"
                  className="absolute inset-0 flex items-center justify-center group"
                  aria-label="Watch Furnished Sample House Video"
                >
                  <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-accent text-on-accent text-[15px] font-normal group-hover:scale-105 transition-transform">
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Sample House</span>
                  </span>
                </Link>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="py-3.5 border-t border-line">
                    <span className="text-[15px] font-sans text-accent-soft font-normal block">
                      Land Parcel
                    </span>
                    <strong className="font-serif text-xl text-fg mt-0.5 block">1,18,935 Sq. Ft.</strong>
                  </div>
                  <div className="py-3.5 border-t border-line">
                    <span className="text-[15px] font-sans text-accent-soft font-normal block">
                      Elevated Podium
                    </span>
                    <strong className="font-serif text-xl text-fg mt-0.5 block">43,200 Sq. Ft.</strong>
                  </div>
                </div>

                <div className="py-4 text-fg border-t border-line flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-surface border border-line text-accent-soft flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-normal text-fg font-serif">
                      {PROJECT_INFO.storeys} · Possession Shortly
                    </h3>
                    <p className="text-[15px] text-muted mt-0.5 break-all">
                      RERA: {PROJECT_INFO.reraNumber}
                    </p>
                  </div>
                </div>
              </div>
            </MotionCard>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-4">
            <MotionCard
              delay={0.08}
              className="py-6 border-t border-line transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 className="w-4 h-4 text-accent-soft" />
                </div>
                <div>
                  <h3 className="text-lg font-normal text-fg font-serif">
                    Only 165 Exclusive Residences · Just 2 Homes Per Floor
                  </h3>
                  <p className="text-[15px] text-muted mt-1.5 leading-relaxed">
                    Crafted as a pure residential 4 BHK community across a 1,18,935 sq. ft. land parcel — offering enhanced floor privacy with only two residences per floor and possession scheduled shortly.
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionCard
              delay={0.14}
              className="py-6 border-t border-line transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-soft" />
                </div>
                <div>
                  <h3 className="text-lg font-normal text-fg font-serif">
                    2 Living Areas + 4 Master Bedrooms · 21&apos;7&quot; × 5&apos; Balcony Option
                  </h3>
                  <p className="text-[15px] text-muted mt-1.5 leading-relaxed">
                    Every 4 BHK home pairs 2 spacious living areas with 4 master bedrooms, 2 airy balconies (with a 21&apos;7&quot; × 5&apos; large balcony option), and 3 dedicated car parks per residence.
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionCard
              delay={0.2}
              className="py-6 border-t border-line transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="w-4 h-4 text-accent-soft" />
                </div>
                <div>
                  <h3 className="text-lg font-normal text-fg font-serif">
                    350 Ft. Open Space &amp; 43,200 Sq. Ft. Podium
                  </h3>
                  <p className="text-[15px] text-muted mt-1.5 leading-relaxed">
                    With 350 ft. of open space between towers and a 43,200 sq. ft. elevated podium hosting 40+ club-class amenities, ARTEFINO brings resort-grade calm just 1 km from Palladium Mall.
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionItem delay={0.25}>
              <div className="py-4 text-fg border-t border-line flex items-start sm:items-center justify-between gap-3 text-[15px] flex-wrap">
                <div className="flex items-start sm:items-center gap-3">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" />
                  <span className="leading-relaxed">{PROJECT_INFO.address}</span>
                </div>
                <a
                  href={PROJECT_INFO.media.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-soft hover:text-fg underline underline-offset-4 font-normal shrink-0"
                >
                  Open Google Map ↗
                </a>
              </div>
            </MotionItem>
          </div>
        </div>

        {/* Community Key Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 pt-2">
          {COMMUNITY_KEY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-4 border-t border-line text-center sm:text-left"
            >
              <span className="text-[15px] font-sans font-normal text-accent block">
                {metric.label}
              </span>
              <span className="text-[15px] font-serif font-normal text-fg mt-1 block">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        {/* RGB Philosophy & Consultants */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {PROJECT_INFO.rgbPillars.map((pillar) => (
              <div
                key={pillar.letter}
                className="py-4 border-t border-line flex items-start gap-3.5"
              >
                <span className="w-9 h-9 rounded-full bg-accent/15 text-accent-soft font-serif text-lg font-normal flex items-center justify-center shrink-0">
                  {pillar.letter}
                </span>
                <div>
                  <h4 className="text-base font-serif font-normal text-fg">{pillar.title}</h4>
                  <p className="text-[15px] text-muted leading-relaxed mt-0.5">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 py-6 border-t border-line flex flex-col justify-between gap-4">
            <div>
              <span className="text-[15px] font-sans font-normal text-accent block">
                Design and engineering consultants
              </span>
              <h3 className="text-2xl font-serif font-normal text-fg mt-1">
                Built by Leading Domain Specialists
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PROJECT_CONSULTANTS.map((c) => (
                <div
                  key={c.role}
                  className="py-3.5 border-t border-line"
                >
                  <span className="text-[15px] font-sans font-normal text-accent block">
                    {c.role}
                  </span>
                  <span className="text-[15px] font-normal text-fg mt-1 block">
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Obsidian Contrast Specifications Band */}
      {hasObsidianBand && (
      <div className="theme-ink bg-ink text-fg py-20 sm:py-28 border-t border-line">
        <div className="shell space-y-16">
          {showHighlightsBand && (
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-[70px] items-start">
            {/* Sticky Intro */}
            <div className="lg:sticky lg:top-28 space-y-4">
              <h3 className="text-4xl sm:text-5xl font-serif font-normal text-cream leading-[1.06]">
                12 Signature <em className="text-accent-soft font-medium">Community Highlights</em>
              </h3>
              <p className="text-base text-muted leading-relaxed max-w-md">
                Every detail of ARTEFINO | THALTEJ is conceived around low density, generous privacy, and dependable construction standards.
              </p>
              <div className="pt-2">
                <Link
                  to="/book-site-visit"
                  className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-all"
                >
                  <span>Request Full Specification</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Two-Column Hairline Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-line">
              {SPECIAL_FEATURES.map((spec, idx) => (
                <MotionItem
                  key={spec.category}
                  delay={(idx % 4) * 0.05}
                  className={`flex gap-4 py-7 border-b border-line ${
                    idx % 2 === 0 ? 'sm:pr-6 sm:border-r sm:border-line' : 'sm:pl-6'
                  }`}
                >
                  <span className="font-serif text-[15px] text-accent shrink-0 pt-0.5 min-w-[26px]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-1.5">
                    <h4 className="text-[15px] font-sans font-normal text-accent-soft">
                      {spec.category}
                    </h4>
                    <p className="text-[15px] text-muted leading-relaxed">
                      {spec.detail}
                    </p>
                  </div>
                </MotionItem>
              ))}
            </div>
          </div>
          )}

          {/* Brochure Premium Specifications Cards */}
          {showSpecsCards && (
          <div className={`${showHighlightsBand ? 'pt-12 border-t border-line' : ''} space-y-8`}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[15px] font-sans font-normal text-accent block">
                  Materials and engineering
                </span>
                <h3 className="text-3xl sm:text-4xl font-serif font-normal text-cream mt-1.5">
                  Premium Specifications
                </h3>
              </div>
              <span className="text-[15px] text-muted">
                Kohler · Kone / Schindler · Schneider / Legrand · Italian Marble
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PREMIUM_SPECIFICATIONS.map((spec) => (
                <div
                  key={spec.category}
                  className="theme-ink p-5 bg-ink border border-line space-y-2.5"
                >
                  <h4 className="text-[15px] font-sans font-normal text-accent-soft">
                    {spec.category}
                  </h4>
                  <ul className="space-y-1.5 text-[15px] text-muted leading-relaxed">
                    {spec.items.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </div>
      )}
    </section>
  );
};

export default AboutSection;
