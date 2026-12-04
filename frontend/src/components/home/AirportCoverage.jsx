import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plane, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const airports = [
  { code: 'MDT', name: 'Harrisburg International', city: 'Harrisburg, PA', rate: 'From $195', distance: '45 mi', time: '45 min', featured: true },
  { code: 'PHL', name: 'Philadelphia International', city: 'Philadelphia, PA', rate: 'From $295', distance: '95 mi', time: '1h 45m', featured: false },
  { code: 'JFK', name: 'John F. Kennedy Intl', city: 'Queens, NY', rate: 'From $495', distance: '175 mi', time: '2h 45m', featured: true },
  { code: 'LGA', name: 'LaGuardia', city: 'Queens, NY', rate: 'From $475', distance: '160 mi', time: '2h 30m', featured: false },
  { code: 'EWR', name: 'Newark Liberty Intl', city: 'Newark, NJ', rate: 'From $425', distance: '145 mi', time: '2h 15m', featured: false },
  { code: 'BWI', name: 'Baltimore/Washington Intl', city: 'Baltimore, MD', rate: 'From $375', distance: '110 mi', time: '1h 45m', featured: false },
  { code: 'DCA', name: 'Ronald Reagan Washington National', city: 'Arlington, VA', rate: 'From $395', distance: '125 mi', time: '2h 00m', featured: false },
];

const AirportCoverage = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      gsap.from('.airport-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Airport cards stagger
      gsap.from('.airport-card-modern', {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.airports-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // CTA button
      gsap.from('.airport-cta', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.airport-cta',
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#0B0B0C] text-white relative overflow-hidden"
      aria-label="Airport Transportation Services"
    >
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(197,164,109,0.04)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Modern Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 md:mb-20">
          <div className="lg:col-span-5 airport-header">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
              Airport Transportation
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-[1.05] mb-4">
              Airport Transfers &
              <br />
              <span className="italic text-[#C5A46D]">Long-Distance Travel</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-md font-light">
              Reliable private transportation to all 7 major airports. Long-distance service connecting Hershey, Harrisburg, Lancaster, Lebanon with PA, NY, NJ, MD & DC.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/airport-transportation"
                className="airport-cta inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(197,164,109,0.35)] hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.25)]"
              >
                <span>View All Airport Services</span>
                <ArrowRight className="w-4 h-4 transition-transform hover:translate-x-1" />
              </Link>
              <a
                href="tel:+19294037867"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-transparent border border-white/20 hover:border-[#C5A46D] text-white text-xs font-semibold uppercase tracking-[0.15em] hover:text-[#C5A46D] transition-all duration-300"
              >
                <span>Call: (929) 403-7867</span>
              </a>
            </div>
          </div>

          {/* Airport Cards Grid */}
          <div className="lg:col-span-7">
            <div className="airports-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
              {airports.map((airport, index) => (
                <article
                  key={airport.code}
                  className="airport-card-modern group relative bg-gradient-to-br from-[#151517] to-[#111114] border border-[#242428] rounded-xl overflow-hidden hover:border-[#C5A46D]/40 transition-all duration-500 hover:border-[#C5A46D] hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.15)] hover:-translate-y-1 min-h-[180px] flex flex-col"
                >
                  {/* Featured badge */}
                  {airport.featured && (
                    <div className="absolute top-3 left-3 z-10 px-2 py-1 rounded-full bg-[#C5A46D] text-[#0B0B0C] text-[9px] uppercase tracking-[0.1em] font-bold">
                      Primary Hub
                    </div>
                  )}

                  <div className="p-5 md:p-6 h-full flex flex-col relative z-10">
                    {/* Airport Code & Icon */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C5A46D]/20 to-[#C5A46D]/5 border border-[#C5A46D]/30 flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A46D] group-hover:scale-105">
                          <Plane className="w-5 h-5 text-[#C5A46D] -rotate-45 transition-transform group-hover:rotate-90 group-hover:scale-110" />
                        </div>
                        {index < 3 && (
                          <div className="w-6 h-6 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D]" />
                          </div>
                        )}
                      </div>
                      <div className="font-mono text-xl sm:text-2xl font-bold text-white group-hover:text-[#C5A46D] transition-colors tracking-wide">
                        {airport.code}
                      </div>
                    </div>

                    {/* Airport Name & City */}
                    <div className="mb-4">
                      <h3 className="text-sm sm:text-base font-medium text-white mb-1 leading-tight">
                        {airport.name}
                      </h3>
                      <p className="text-xs text-zinc-500 leading-snug">
                        {airport.city}
                      </p>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 text-xs text-zinc-400 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-[#C5A46D]/50" />
                        <span>{airport.distance} • {airport.time}</span>
                      </div>
                    </div>

                    {/* Rate */}
                    <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-500">Flat Rate</span>
                      <span className="font-semibold text-[#C5A46D] text-sm">{airport.rate}</span>
                    </div>
                  </div>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/30 to-transparent group-hover:bg-gradient-to-r group-hover:from-[#C5A46D] group-hover:via-[#C5A46D] group-hover:to-[#C5A46D] transition-all duration-500" />
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Service Areas Note */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center justify-center md:justify-start gap-2 px-4 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-4">
                <MapPin className="w-3.5 h-3.5" />
                Primary PA Service Areas
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Hershey • Harrisburg • Lancaster • Lebanon • Palmyra • Annville • Hummelstown • Elizabethtown • Lititz • Ephrata
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="inline-flex items-center justify-center md:justify-start gap-2 px-4 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-4">
                <Plane className="w-3.5 h-3.5" />
                Long-Distance Corridors
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Pennsylvania → New York • New Jersey • Maryland • Washington D.C. • Virginia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AirportCoverage;