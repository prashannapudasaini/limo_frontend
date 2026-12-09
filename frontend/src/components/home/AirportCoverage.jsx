import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

const airports = [
  { code: 'MDT', name: 'Harrisburg International Airport', city: 'Harrisburg, PA' },
  { code: 'PHL', name: 'Philadelphia International Airport', city: 'Philadelphia, PA' },
  { code: 'JFK', name: 'John F. Kennedy International Airport', city: 'Queens, NY' },
  { code: 'LGA', name: 'LaGuardia Airport', city: 'Queens, NY' },
  { code: 'EWR', name: 'Newark Liberty International Airport', city: 'Newark, NJ' },
  { code: 'BWI', name: 'Baltimore/Washington International Airport', city: 'Baltimore, MD' },
  { code: 'DCA', name: 'Ronald Reagan Washington National Airport', city: 'Arlington, VA' },
];

const AirportCoverage = () => {
  return (
    <section
      className="py-8 md:py-10 bg-[#0B0B0C] text-[#FAF8F4] border-t border-white/10"
      aria-label="Airport Transportation Services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Intro, CTAs & Service Area Coverage */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C5A46D] mb-2">
                Airport transportation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white leading-[1.12] mb-3">
                Direct airport transfers &amp; intercity routes
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Private SUV transfers between Central Pennsylvania and seven major Northeast airports, reserved in advance with your fare shown up front.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/airport-transportation"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <span>All airport services</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
              <a
                href="tel:+19294037867"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 hover:border-[#C5A46D] text-xs font-medium text-zinc-200 hover:text-[#C5A46D] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                <span>(929) 403-7867</span>
              </a>
            </div>

            {/* Compact Territory Summary */}
            <div className="border-t border-white/10 divide-y divide-white/10 text-xs">
              <div className="py-3.5">
                <span className="block text-[11px] uppercase tracking-[0.12em] text-[#C5A46D] font-medium mb-1">
                  Primary Pennsylvania service areas
                </span>
                <p className="text-zinc-300 leading-relaxed">
                  Hershey, Harrisburg, Lancaster, Lebanon, Palmyra, Annville, Hummelstown, Elizabethtown &amp; surrounding communities
                </p>
              </div>
              <div className="py-3.5">
                <span className="block text-[11px] uppercase tracking-[0.12em] text-[#C5A46D] font-medium mb-1">
                  Long-distance corridors
                </span>
                <p className="text-zinc-300 leading-relaxed">
                  Pennsylvania ↔ New York, New Jersey, Maryland &amp; Washington, D.C.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Departure-Board Style Airport List */}
          <div className="lg:col-span-7 bg-[#121215] border border-white/10 rounded-xl overflow-hidden divide-y divide-white/10">
            <div className="px-4 sm:px-5 py-3 bg-white/[0.02] flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-zinc-400">
              <span>Served commercial airports</span>
              <span>Flat fare quote</span>
            </div>
            {airports.map((airport) => (
              <div
                key={airport.code}
                className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-12 font-mono text-base font-semibold text-[#C5A46D] tabular-nums shrink-0">
                    {airport.code}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-white truncate leading-snug">
                      {airport.name}
                    </h3>
                    <p className="text-xs text-zinc-400 truncate">{airport.city}</p>
                  </div>
                </div>
                <Link
                  to={`/quote?airport=${airport.code}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-[#C5A46D] whitespace-nowrap shrink-0 transition-colors"
                  aria-label={`Get quote for ${airport.name}`}
                >
                  <span>Get quote</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AirportCoverage;
