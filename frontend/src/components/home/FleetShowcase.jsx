import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Briefcase, ArrowRight, Sparkles, Car, Shield, MapPin, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const fleetCards = [
  {
    id: 'navigator',
    name: '2025 Lincoln Navigator L',
    subtitle: 'Black Luxury SUV',
    exteriorImage: '/images/custom/fleet-suv.webp',
    cabinImage: '/images/custom/fleet-escalade-front.webp',
    cabinFeature: 'Spacious. Stylish. Versatile. • $125/hr (3-Hour Minimum)',
    passengers: 6,
    luggage: 6,
    link: '/fleet'
  },
  {
    id: 'escalade',
    name: 'Cadillac Escalade Stretch Limousine',
    subtitle: 'Executive Stretch',
    exteriorImage: '/images/custom/hero-jet-limo.webp',
    cabinImage: '/images/custom/service-events.webp',
    cabinFeature: 'Executive Stretch • Premium Cabin Experience',
    passengers: 8,
    luggage: 6,
    link: '/fleet'
  }
];

const FleetShowcase = () => {
  const [activeViews, setActiveViews] = useState({
    navigator: 'exterior',
    escalade: 'exterior'
  });
  const sectionRef = useRef(null);
  const leftImageRef = useRef(null);

  const toggleView = (id, mode, e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveViews((prev) => ({ ...prev, [id]: mode }));
  };

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column entrance
      gsap.from('.fleet-left-column', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Right cards stagger
      gsap.from('.fleet-card-modern', {
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      // Image parallax on scroll
      if (leftImageRef.current) {
        gsap.to(leftImageRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#0B0B0C] text-white relative overflow-hidden"
      aria-label="Our Fleet - Luxury Transportation Vehicles"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(197,164,109,0.03)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Hero Vehicle + Text */}
          <div className="lg:col-span-6 fleet-left-column relative">
            {/* Vehicle Name & Tagline */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
                Our Fleet
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-[1.05] mb-4">
                Spacious. Stylish.
                <br />
                <span className="italic text-[#C5A46D]">Versatile.</span>
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl font-light">
                Our black 2025 Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you're traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise.
              </p>
            </div>

            {/* Main Vehicle Image with Parallax */}
            <div className="relative rounded-2xl overflow-hidden mb-8 border border-white/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] bg-black">
              <img
                ref={leftImageRef}
                src="/images/custom/fleet-suv.webp"
                alt="2025 Lincoln Navigator L Black Luxury SUV - Everest Executive Limousine"
                className="w-full h-80 md:h-96 object-cover object-center filter brightness-90 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-transparent opacity-90" />
              {/* Gold accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent" />
            </div>

            {/* Interactive View Toggle */}
            <div className="absolute top-4 right-4 z-20 flex items-center bg-black/80 backdrop-blur-md rounded-full p-0.5 border border-white/20 shadow-xl">
              <button
                type="button"
                onClick={(e) => toggleView('navigator', 'exterior', e)}
                className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-all ${
                  activeViews.navigator === 'exterior'
                    ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Exterior
              </button>
              <button
                type="button"
                onClick={(e) => toggleView('navigator', 'cabin', e)}
                className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-all ${
                  activeViews.navigator === 'cabin'
                    ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Cabin
              </button>
            </div>

            {/* Key Specs Bar */}
            <div className="mt-8 flex flex-wrap gap-4 md:gap-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#C5A46D]" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold text-white">6</div>
                  <div className="text-[11px] uppercase tracking-[0.1em] text-zinc-500">Passengers</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-[#C5A46D]" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold text-white">6</div>
                  <div className="text-[11px] uppercase tracking-[0.1em] text-zinc-500">Luggage</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#C5A46D]" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold text-white">$125</div>
                  <div className="text-[11px] uppercase tracking-[0.1em] text-zinc-500">/ hour</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#C5A46D]" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold text-white">3hr</div>
                  <div className="text-[11px] uppercase tracking-[0.1em] text-zinc-500">Minimum</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Two Vehicle Cards */}
          <div className="lg:col-span-6 space-y-6">
            {fleetCards.map((car) => {
              const currentMode = activeViews[car.id];
              const currentImg = currentMode === 'cabin' ? car.cabinImage : car.exteriorImage;

              return (
                <Link
                  key={car.id}
                  to={car.link}
                  className="fleet-card-modern group block bg-gradient-to-br from-[#151517] to-[#111114] border border-[#242428] rounded-2xl overflow-hidden hover:border-[#C5A46D]/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.15)] hover:-translate-y-1 relative"
                >
                  {/* Vehicle Image Container */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black/70">
                    <img
                      key={currentImg}
                      src={currentImg}
                      alt={`${car.name} ${currentMode}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151517] via-transparent to-transparent opacity-85" />

                    {/* Interactive View Pill Toggle */}
                    <div className="absolute top-4 right-4 z-20 flex items-center bg-black/80 backdrop-blur-md rounded-full p-0.5 border border-white/20 shadow-xl">
                      <button
                        type="button"
                        onClick={(e) => toggleView(car.id, 'exterior', e)}
                        className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-all ${
                          currentMode === 'exterior'
                            ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-sm'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Exterior
                      </button>
                      <button
                        type="button"
                        onClick={(e) => toggleView(car.id, 'cabin', e)}
                        className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold transition-all ${
                          currentMode === 'cabin'
                            ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-sm'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Cabin
                      </button>
                    </div>

                    {/* Cabin Feature Badge if in Cabin Mode */}
                    {currentMode === 'cabin' && (
                      <div className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#C5A46D]/40 text-[10px] text-[#C5A46D] flex items-center gap-1.5 font-medium">
                        <Sparkles className="w-3 h-3 text-[#C5A46D]" />
                        <span>{car.cabinFeature}</span>
                      </div>
                    )}

                    {/* Vehicle Badge */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#C5A46D]/30 text-[10px] uppercase tracking-[0.1em] font-semibold text-[#C5A46D]">
                      {car.id === 'navigator' ? 'Luxury SUV' : 'Stretch Limo'}
                    </div>
                  </div>

                  {/* Vehicle Meta Bar */}
                  <div className="p-5 md:p-6 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-white group-hover:text-[#C5A46D] transition-colors">
                        {car.name}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-1">{car.subtitle}</p>
                    </div>

                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0 group-hover:border-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#0B0B0C] transition-all">
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* CTA Button - Mobile */}
            <div className="block lg:hidden pt-4 text-center">
              <Link
                to="/fleet"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white text-xs font-semibold uppercase tracking-wider hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
              >
                <span>View Full Fleet Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Pricing & Features Section */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
              Transparent Pricing
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight mb-4">
              Simple, Clear Pricing
              <br />
              <span className="italic text-[#C5A46D]">No Surprises</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: 'Hourly Rate', value: '$125/hr', detail: '3-hour minimum ($375)' },
              { icon: Briefcase, title: 'Additional Time', value: '$62.50', detail: 'Per 30-minute increment' },
              { icon: Car, title: 'Garage Travel', value: 'Itemized', detail: 'Per route, admin-entered' },
              { icon: Sparkles, title: 'Driver Gratuity', value: 'Optional', detail: 'Post-trip, never automatic' },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-[#151517] to-[#111114] border border-[#242428] rounded-xl overflow-hidden hover:border-[#C5A46D]/40 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(197,164,109,0.1)] hover:-translate-y-0.5 p-6 md:p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:border-[#C5A46D] group-hover:bg-[#C5A46D]/20">
                  <item.icon className="w-6 h-6 text-[#C5A46D] transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="font-serif text-2xl font-bold text-[#C5A46D] mb-1">{item.value}</div>
                <h4 className="font-medium text-white mb-1">{item.title}</h4>
                <p className="text-sm text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 pt-16 border-t border-white/10 text-center">
          <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Ready to Reserve Your Lincoln Navigator L?
          </h3>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed font-light">
            Advance private reservations with transparent pricing. Serving Hershey, Harrisburg, Lancaster, Lebanon, and long-distance to PA, NY, NJ, MD & Washington D.C.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-[0_10px_30px_-10px_rgba(197,164,109,0.35)] hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.25)]"
            >
              <span>Book My Ride</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+19294037867"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent border-2 border-white/20 hover:border-[#C5A46D] text-white font-medium text-xs sm:text-sm uppercase tracking-wider hover:border-[#C5A46D] hover:text-[#C5A46D] hover:bg-white/5 transition-all"
            >
              <span>Call: (929) 403-7867</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleetShowcase;