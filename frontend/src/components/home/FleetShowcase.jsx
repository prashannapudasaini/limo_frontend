import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Clock, ArrowRight } from 'lucide-react';
import { VEHICLES } from '../../data/fleet';

const pricingLedger = [
  { label: 'Navigator L hourly', value: '$125 / hr', detail: '3-hour minimum ($375)' },
  { label: 'Additional time', value: '$62.50', detail: 'Per 30-minute increment' },
  { label: 'Garage, tolls & parking', value: 'Itemized', detail: 'Calculated per route' },
  { label: 'Driver gratuity', value: 'Optional', detail: 'Collected post-trip, separate' },
];

const FleetShowcase = () => {
  return (
    <section
      className="py-8 md:py-10 bg-[#0B0B0C] text-[#FAF8F4] border-t border-white/10"
      aria-label="Our Fleet - Luxury Transportation Vehicles"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-6 md:mb-8">
          <div className="lg:col-span-7">
            <span className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C5A46D] mb-2">
              Our fleet
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white leading-[1.12]">
              A black luxury SUV and a stretch limousine
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
            <p className="text-sm text-zinc-400 leading-relaxed lg:text-right max-w-md">
              Book the black 2025 Lincoln Navigator L for airport, business and long-distance trips, or our Cadillac Escalade stretch limousine for weddings and events.
            </p>
            <Link
              to="/fleet"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#C5A46D] hover:text-white transition-colors"
            >
              <span>View fleet details</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Side-by-Side 2-Vehicle Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {VEHICLES.map((vehicle, idx) => {
            return (
              <article
                key={vehicle.id}
                className="bg-[#121215] border border-white/10 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-black overflow-hidden border-b border-white/10">
                  <img
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>

                {/* Vehicle Copy & Specs */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono tabular-nums text-[#C5A46D]">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="text-zinc-400">{vehicle.category}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-white leading-tight">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs font-medium text-[#C5A46D]">{vehicle.tagline}</p>
                    <p className="text-sm text-zinc-400 leading-relaxed pt-1">
                      {vehicle.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* 3-Column Spec Hairline Strip */}
                    <div className="grid grid-cols-3 gap-3 py-3 border-y border-white/10 text-xs tabular-nums">
                      <div>
                        <span className="text-zinc-500 flex items-center gap-1 mb-0.5">
                          <Users className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                          Passengers
                        </span>
                        <span className="text-white font-medium">Up to {vehicle.passengers}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 flex items-center gap-1 mb-0.5">
                          <Briefcase className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                          Luggage
                        </span>
                        <span className="text-white font-medium">{vehicle.luggage} bags</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 flex items-center gap-1 mb-0.5">
                          <Clock className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                          Rate
                        </span>
                        <span className="text-white font-medium">{vehicle.rateLabel}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={`/booking?vehicle=${vehicle.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                      >
                        <span>Book this vehicle</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </Link>
                      <Link
                        to={vehicle.instantPrice ? '/quote' : '/contact'}
                        className="text-xs font-medium text-zinc-300 hover:text-[#C5A46D] transition-colors"
                      >
                        {vehicle.instantPrice ? 'Calculate fare' : 'Ask for a quote'}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact Pricing & Policy Ledger */}
        <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {pricingLedger.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <div className="text-[11px] uppercase tracking-[0.12em] text-zinc-400">
                {item.label}
              </div>
              <div className="font-serif text-lg text-[#C5A46D] tabular-nums">
                {item.value}
              </div>
              <div className="text-xs text-zinc-500">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FleetShowcase;
