import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plane, MapPin, Clock, ShieldCheck, ArrowRight, HelpCircle, ChevronDown, CheckCircle2, Car, Compass, UserCheck, Smartphone } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import ChauffeurStandardsSection from '../components/common/ChauffeurStandardsSection';
import { getAirports } from '../services/api';

const confirmedAirports = [
  {
    code: "MDT",
    city: "Middletown, PA",
    name: "Harrisburg International Airport",
    hubType: "Closest to Hershey & Harrisburg",
    serviceDetails: "Our closest major airport, a short private transfer from Hershey, Harrisburg, Lebanon and Palmyra.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/service-airport.webp"
  },
  {
    code: "PHL",
    city: "Philadelphia, PA",
    name: "Philadelphia International Airport",
    hubType: "Pennsylvania Hub",
    serviceDetails: "Private transfers between Central Pennsylvania and Philadelphia International, for domestic and international trips.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/airport-tarmac.webp"
  },
  {
    code: "JFK",
    city: "Queens, NY",
    name: "John F. Kennedy International Airport",
    hubType: "New York Hub",
    serviceDetails: "Long-distance airport transfers between Pennsylvania and JFK, with your fare quoted before you book.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/service-corporate.webp"
  },
  {
    code: "LGA",
    city: "Queens, NY",
    name: "LaGuardia Airport",
    hubType: "New York Hub",
    serviceDetails: "Private SUV transfers between Pennsylvania and LaGuardia for business and leisure travelers.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/service-events.webp"
  },
  {
    code: "EWR",
    city: "Newark, NJ",
    name: "Newark Liberty International Airport",
    hubType: "New Jersey Hub",
    serviceDetails: "Private transfers between Pennsylvania and Newark Liberty along the I-78 corridor.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/fleet-sedan.webp"
  },
  {
    code: "BWI",
    city: "Baltimore, MD",
    name: "Baltimore/Washington International Airport",
    hubType: "Maryland Hub",
    serviceDetails: "Private transfers between Central Pennsylvania and BWI Thurgood Marshall.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/service-chauffeur.webp"
  },
  {
    code: "DCA",
    city: "Arlington, VA",
    name: "Ronald Reagan Washington National Airport",
    hubType: "Washington D.C. Hub",
    serviceDetails: "Private transfers between Pennsylvania and Reagan National, close to downtown Washington D.C.",
    pickupInfo: "Your chauffeur coordinates the exact pickup point with you by phone before arrival.",
    dropoffInfo: "Dropped off at the departures level, with luggage assistance.",
    image: "/images/custom/why-passenger.webp"
  }
];

const faqs = [
  {
    q: "How do I get my airport fare?",
    a: "Use our instant quote page to see your fare for MDT, PHL, JFK, LGA, EWR, BWI or DCA before you book. For other airports and long-distance trips, call or message us and we will quote your trip."
  },
  {
    q: "Should I give you my flight number?",
    a: "Yes. Add your airline and flight number when you book so your chauffeur can plan your pickup around your schedule. Call us right away if your plans change."
  },
  {
    q: "Where will my chauffeur meet me?",
    a: "Your chauffeur will contact you by phone before pickup to agree on the exact meeting point at the airport."
  },
  {
    q: "Are tolls and parking included?",
    a: "Tolls, parking and applicable fees are billed separately on standard fares and hourly service. Long-distance quotes list applicable fuel and tolls up front. Gratuity is always optional."
  }
];

const AirportPage = () => {
  const [airportsList, setAirportsList] = useState(confirmedAirports);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    getAirports()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          // Use admin-edited airport rows only when they carry none of the retired claims.
          const retired = /fbo|meet[- ]and[- ]greet|meet & greet|flight[- ]?track|flightaware|grace period|24\/7|sprinter/i;
          const activeOnly = data.filter(a => a.is_active !== false && !retired.test(`${a.serviceDetails || ''} ${a.pickupInfo || ''} ${a.dropoffInfo || ''}`));
          if (activeOnly.length >= confirmedAirports.length) {
            setAirportsList(activeOnly);
          }
        }
      })
      .catch(err => console.warn('Could not load dynamic airports:', err));
  }, []);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="bg-[#0B0B0C] text-white">
      {/* 1. Hero */}
      <PageHero
        eyebrow="AIRPORT TRANSPORTATION"
        title="Airport Transfers to MDT, PHL, JFK, LGA, EWR, BWI & DCA."
        subtitle="Private black luxury SUV transportation from Hershey, Harrisburg, Lancaster and Lebanon, booked in advance with clear pricing."
        breadcrumb={[{ name: "Airport Transportation" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      {/* 2. Introduction */}
      <section className="py-10 md:py-12 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">
              PRIVATE AIRPORT TRANSFERS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
              A Calm Start and Finish to Every Trip
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              Skip crowded parking shuttles and unpredictable rideshare availability. Everest Executive Limo LLC provides private airport transfers in a black 2025 Lincoln Navigator L with a professional chauffeur, for up to six passengers and their luggage.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Confirmed Airport Coverage & Cards */}
      <section className="py-10 md:py-14 bg-[#151517] border-y border-[#242428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
                AIRPORTS WE SERVE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
                Supported Airports & Terminals
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
              Scheduled private service to Harrisburg, Philadelphia, New York, Newark, Baltimore and Washington D.C. airports, plus other airports on request.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {airportsList.map((airport, idx) => (
              <div
                key={airport.id || idx}
                className="bg-[#1D1D20] border border-[#2A2A2E] rounded-3xl overflow-hidden flex flex-col justify-between hover:border-[#C5A46D]/50 transition-all duration-300 shadow-2xl group"
              >
                <div>
                  {/* Airport Card Image */}
                  <div className="relative h-44 w-full overflow-hidden bg-black/60">
                    <img
                      src={airport.image}
                      alt={airport.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1D1D20] via-transparent to-transparent opacity-90" />
                    
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="font-mono text-xl font-bold px-3 py-1 rounded-xl bg-black/80 backdrop-blur-md border border-[#C5A46D]/40 text-[#C5A46D]">
                        {airport.code}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-wider text-zinc-300">
                        {airport.hubType}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-white group-hover:text-[#C5A46D] transition-colors leading-snug">
                        {airport.name}
                      </h3>
                      <div className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                        <span>{airport.city}</span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                      {airport.serviceDetails}
                    </p>

                    {/* Explicit Pickup & Dropoff Information */}
                    <div className="space-y-2.5 pt-3 border-t border-white/10 text-xs">
                      <div className="bg-[#151517] p-3 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A46D] block">
                          Pickup:
                        </span>
                        <p className="text-zinc-300 text-[11px] leading-relaxed">
                          {airport.pickupInfo}
                        </p>
                      </div>

                      <div className="bg-[#151517] p-3 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-300 block">
                          Drop-Off:
                        </span>
                        <p className="text-zinc-400 text-[11px] leading-relaxed">
                          {airport.dropoffInfo}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Request Button */}
                <div className="p-6 sm:p-7 pt-0">
                  <Link
                    to={`/booking?service=Airport%20Transportation&airport=${airport.code}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-colors shadow-luxury-gold"
                  >
                    <span>Request Airport Transportation ({airport.code})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How airport pickup works */}
      <section className="py-12 md:py-16 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#242428] group">
                <img
                  src="/images/custom/service-airport.webp"
                  alt="Black luxury SUV for airport transfers"
                  className="w-full h-[360px] sm:h-[440px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block">
                HOW IT WORKS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.15]">
                Simple Airport Pickups
              </h2>
              {[
                [Clock, 'Book in advance', 'Choose your airport, date and time, review your fare, then tap Book My Ride.'],
                [Plane, 'Share your flight details', 'Add your airline and flight number so your chauffeur can plan around your schedule.'],
                [UserCheck, 'Meet your chauffeur', 'Your chauffeur contacts you by phone before pickup to agree on the meeting point.'],
              ].map(([Icon, t, d]) => (
                <div key={t} className="p-4 rounded-xl bg-[#151517] border border-white/5 flex items-start gap-3">
                  <Icon className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-white uppercase tracking-wider">{t}</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chauffeur Standards & Security Protocol */}
      <ChauffeurStandardsSection />

      {/* 5. Frequently Asked Questions */}
      <section className="py-10 md:py-14 bg-[#151517] border-t border-[#242428]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
              HELPFUL INFORMATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
              Airport Transportation FAQ
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#1D1D20] border border-[#2A2A2E] rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif text-lg font-medium text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C5A46D] transition-transform duration-300 shrink-0 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === idx && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviewsSection />

      {/* 6. Booking CTA */}
      <section className="py-10 md:py-14 bg-[#0B0B0C] text-center border-t border-[#242428]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Reserve Your Airport Transfer
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
            Pick your airport, see your fare, and reserve your private luxury SUV.
          </p>
          <Link
            to="/booking?service=Airport%20Transportation"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow"
          >
            <span>Book My Ride</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AirportPage;
