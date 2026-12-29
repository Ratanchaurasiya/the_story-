import React from 'react';
import { MapPin, Navigation, ArrowUpRight, Landmark, Clock } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import GoogleMapCard from '../media/google-map-card';
import { MotionCard } from '../ui/motion-primitives';
import { LOCATION_LANDMARKS, CONNECTIVITY_GROUPS, PROJECT_INFO } from '../../data/artefino.data';

export default function LocationSection() {
  return (
    <section id="location" className="py-20 sm:py-28 relative bg-transparent border-t border-line">
      <div className="shell relative z-10 space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-line pb-8">
          <div className="space-y-3 max-w-2xl">
            <TypewriterTitle
              as="h2"
              className="text-4xl sm:text-5xl font-serif font-normal text-fg block"
            >
              Connected to <em className="text-accent font-medium">what matters.</em>
            </TypewriterTitle>
            <p className="text-base text-muted leading-relaxed">
              Positioned beside Shree Natvar Pushti Sadan Haveli, near Veer Savarkar Sports Complex in Naranpura, Ahmedabad 380063 — surrounded by 5 temples &amp; Jain derasars, schools, and 132 Feet Ring Road.
            </p>
          </div>

          <a
            href={PROJECT_INFO.media.googleMapsShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-on-accent text-[15px] font-normal hover:bg-accent-hover transition-colors shrink-0"
          >
            <Navigation className="w-4 h-4" />
            <span>Open Google Maps Directions</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <MotionCard delay={0.05} hoverY={0} className="lg:col-span-7 flex flex-col">
            <GoogleMapCard />
          </MotionCard>

          <div className="lg:col-span-5 flex flex-col">
            <MotionCard
              delay={0.12}
              hoverY={0}
              className="h-full py-6 sm:py-8 border-t border-line flex flex-col gap-5"
            >
              <div className="flex items-start gap-3 border-b border-line pb-4 shrink-0">
                <MapPin className="w-5 h-5 text-accent-soft shrink-0 mt-0.5" />
                <div>
                  <span className="text-[15px] font-sans font-normal text-accent block">
                    Site address
                  </span>
                  <p className="text-base font-serif font-normal text-fg mt-1 leading-relaxed">
                    {PROJECT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-2">
                <span className="text-[15px] font-sans font-normal text-muted block shrink-0">
                  The neighbourhood
                </span>
                <div className="flex-1 divide-y divide-line">
                  {LOCATION_LANDMARKS.map((lm, idx) => (
                    <MotionCard
                      key={lm.name}
                      delay={idx * 0.04}
                      hoverY={0}
                      className="py-4 flex items-start justify-between gap-3 bg-transparent border-0 shadow-none"
                    >
                      <div className="flex items-start gap-3">
                        <Landmark className="w-4 h-4 text-accent-soft shrink-0 mt-1" />
                        <div>
                          <h4 className="text-base font-normal text-fg">{lm.name}</h4>
                          <p className="text-[15px] text-muted mt-0.5 leading-relaxed">{lm.detail}</p>
                        </div>
                      </div>
                      <span className="text-[15px] font-normal text-accent-soft bg-accent/15 rounded-full px-3 py-1 whitespace-nowrap shrink-0">
                        {lm.category}
                      </span>
                    </MotionCard>
                  ))}
                </div>
              </div>
            </MotionCard>
          </div>
        </div>

        {/* 4-Column Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONNECTIVITY_GROUPS.map((group, idx) => (
            <MotionCard
              key={group.title}
              delay={idx * 0.05}
              className="py-6 border-t border-line space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-xl font-normal text-fg">{group.title}</h4>
                <span className="text-[15px] font-normal text-accent-soft bg-accent/15 px-2.5 py-0.5 rounded-full">
                  {group.timing}
                </span>
              </div>
              <ul className="space-y-1.5 text-[15px] text-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
