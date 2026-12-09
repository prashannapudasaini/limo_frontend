import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';

const rows = [
  ['Rate', '$125 per hour'],
  ['Minimum reservation', '3 hours ($375.00)'],
  ['Additional time', 'Billed in 30-minute increments ($62.50 each)'],
  ['Garage travel time', 'Travel time to and from the garage is charged'],
  ['Tolls, parking & fees', 'Not included; billed separately when they apply'],
  ['Driver gratuity', 'Always optional. Chosen after your trip, never charged automatically'],
];

const NavigatorRateSheet = ({ className = '' }) => (
  <section className={`py-12 md:py-16 bg-[#0B0B0C] ${className}`} aria-label="2025 Lincoln Navigator L rates">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#151517] border border-[#C5A46D]/30 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">Our Vehicle</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mt-2 mb-1">2025 Lincoln Navigator L</h2>
          <p className="font-serif italic text-[#C5A46D] mb-4">Spacious. Stylish. Versatile.</p>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Our black Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you’re traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-400">
            <Users className="w-4 h-4 text-[#C5A46D]" /> Up to 6 passengers
          </p>
        </div>

        <div className="p-8 md:p-10">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">Rate Sheet</span>
          <dl className="mt-4 divide-y divide-white/10">
            {rows.map(([k, v]) => (
              <div key={k} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                <dt className="text-xs uppercase tracking-wider text-zinc-500">{k}</dt>
                <dd className="text-sm text-white sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <Link
            to="/booking"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-bold uppercase tracking-[0.15em] transition-colors"
          >
            <span>Book My Ride</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default NavigatorRateSheet;
