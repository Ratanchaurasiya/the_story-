import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Home, Layers, Play, Calendar } from 'lucide-react';
import BrandLogo from '../components/brand/brand-logo';

const QUICK_ROUTES = [
  { icon: Home, label: 'Home', to: '/', desc: 'Main overview & highlights' },
  { icon: Layers, label: 'Floor Plans & Specs', to: '/floor-plans', desc: '4 BHK Type A, B & C blueprints' },
  { icon: Play, label: 'Sample House', to: '/sample-house', desc: 'Furnished & 4000 Sq. Ft. tours' },
  { icon: Calendar, label: 'Book Site Visit', to: '/book-site-visit', desc: 'Schedule a private walkthrough' },
];

export default function NotFoundPage() {
  return (
    <section className="min-h-[82vh] bg-transparent pt-36 pb-24 flex items-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex flex-col items-center gap-4">
          <BrandLogo className="h-24 opacity-90" />
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-line text-[15px] font-sans font-normal text-accent">
            <Compass className="w-3.5 h-3.5" />
            <span>Error 404 · Page Not Found</span>
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="font-serif font-normal text-4xl sm:text-6xl text-fg">
            This residence wing wasn&apos;t <em className="text-accent font-medium">found</em>
          </h1>
          <p className="text-base text-muted max-w-xl mx-auto leading-relaxed">
            The URL you requested may have moved or does not exist. Choose any section below to continue exploring ARTEFINO | THALTEJ.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left pt-2">
          {QUICK_ROUTES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group p-5 bg-surface border border-line hover:border-accent transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-full bg-accent/15 text-accent-soft flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="font-serif text-lg font-normal text-fg">
                    {item.label}
                  </h2>
                  <p className="text-[15px] text-muted leading-relaxed">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[15px] font-normal text-accent-soft group-hover:text-fg">
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent-soft hover:bg-accent-hover text-on-accent text-[15px] font-normal transition-colors"
          >
            <span>Return to Homepage</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
