import React, { Suspense, lazy, useState } from 'react';
import { MapPin, Navigation, ArrowUpRight, ShieldCheck, Map, Loader2 } from 'lucide-react';
import { PROJECT_INFO } from '../../data/artefino.data';

const EarthGlobe3D = lazy(() => import('./earth-globe-3d'));

const GoogleMapCard = () => {
  const [mapView, setMapView] = useState('google'); // 'google' | 'epic' | 'globe'

  return (
    <div className="h-full border-t border-line py-5 sm:py-6 flex flex-col justify-between gap-4">
      {/* Header Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/15 text-accent-soft flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-base font-normal text-fg font-serif">
              THE STORIES | Naranpura Site Location
            </h4>
            <p className="text-[15px] text-muted mt-0.5">
              Beside Shree Natvar Pushti Sadan Haveli · Nr. Veer Savarkar Sports Complex
            </p>
          </div>
        </div>

        {/* Toggle Tabs */}
        <div
          role="group"
          aria-label="Map view options"
          className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center bg-canvas border border-line rounded-full p-1 gap-1 self-start xl:self-auto shrink-0"
        >
          {[
            { id: 'google', label: 'Google Map' },
            { id: 'epic', label: 'Brochure Map' },
            { id: 'globe', label: '3D Globe' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={mapView === tab.id}
              onClick={() => setMapView(tab.id)}
              className={`px-2 sm:px-3 py-1.5 rounded-full text-xs sm:text-[14px] font-semibold cursor-pointer transition-colors whitespace-nowrap text-center shrink-0 ${
                mapView === tab.id ? 'bg-accent-soft text-on-accent' : 'text-fg-soft hover:text-fg'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Viewing Area */}
      <div className="relative overflow-hidden flex-1 min-h-[340px] sm:min-h-[440px] lg:min-h-[460px] border border-line bg-surface">
        {mapView === 'google' ? (
          <iframe
            title="THE STORIES Naranpura Google Map"
            src={PROJECT_INFO.media.googleMapsEmbedUrl}
            className="w-full h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[460px] border-0 touch-pan-x touch-pan-y bg-surface"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : mapView === 'epic' ? (
          <img
            src={PROJECT_INFO.media.epicMapUrl}
            alt="THE STORIES Naranpura Official Brochure Location Map"
            loading="lazy"
            decoding="async"
            className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] object-contain bg-white"
          />
        ) : (
          <Suspense
            fallback={
              <div className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] flex items-center justify-center bg-canvas text-fg gap-2 text-[15px]">
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
                <span>Loading 3D Globe...</span>
              </div>
            }
          >
            <EarthGlobe3D />
          </Suspense>
        )}
      </div>

      {/* Directions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 py-3.5 border-t border-line text-[15px]">
        <div className="flex items-center gap-2 text-fg-soft">
          <Navigation className="w-3.5 h-3.5 text-accent-soft shrink-0" />
          <span className="text-[15px] font-sans font-medium">
            Beside Shree Natvar Pushti Sadan Haveli, Naranpura - 380063
          </span>
        </div>

        <a
          href={PROJECT_INFO.media.googleMapsShortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-on-accent text-[15px] font-normal hover:bg-accent-hover transition-colors whitespace-nowrap"
        >
          <Map className="w-3.5 h-3.5" />
          <span>Get Directions</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Quick Location Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="py-3 border-t border-line">
          <span className="text-[15px] font-sans font-normal text-muted block">
            Landmark Proximity
          </span>
          <span className="text-[15px] font-normal text-fg mt-0.5 block">
            Nr. Veer Savarkar Sports Complex · Naranpura
          </span>
        </div>
        <div className="py-3 border-t border-line flex items-center justify-between gap-2">
          <div>
            <span className="text-[15px] font-sans font-normal text-muted block">
              Community Status
            </span>
            <span className="text-[15px] font-normal text-fg mt-0.5 block">
              Possession Shortly · Site Visits Open
            </span>
          </div>
          <ShieldCheck className="w-4 h-4 text-accent-soft shrink-0" />
        </div>
      </div>
    </div>
  );
};

export default GoogleMapCard;
