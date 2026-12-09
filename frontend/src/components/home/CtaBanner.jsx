import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone, MapPin, Shield, Clock, Plane } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CtaBanner = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background image ken burns effect
      gsap.to('.cta-bg-image', {
        scale: 1.05,
        duration: 20,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      });

      // Content animation
      gsap.from('.cta-content', {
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

      // Stats stagger
      gsap.from('.cta-stat', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cta-stats-row',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // CTA buttons
      gsap.from('.cta-button', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cta-buttons-row',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 bg-[#0B0B0C] text-white relative overflow-hidden"
      aria-label="Book Your Luxury Transportation"
    >
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/custom/fleet-suv.webp"
          alt="Everest Executive Limo LLC - Black 2025 Lincoln Navigator L"
          className="cta-bg-image w-full h-full object-cover object-center filter brightness-[0.18] contrast-[1.15] transform-gpu"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/95 via-[#0B0B0C]/80 to-[#0B0B0C]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 cta-content">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
              Reserve Your Journey
            </div>

            {/* Headline */}
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.02] mb-6">
              Your Private 2025 Lincoln Navigator L
              <br />
              <span className="italic text-[#C5A46D]">Awaits.</span>
            </h2>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-zinc-300 max-w-xl leading-relaxed font-light mb-8">
              Advance reservations with transparent pricing. Professional chauffeurs.
              Spacious luxury for up to 6 passengers.
            </p>

            {/* Stats Row */}
            <div className="cta-stats-row grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 pt-6 border-t border-white/10">
              <div className="cta-stat text-center md:text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A46D]/30 transition-all duration-300">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A46D] mb-1">6</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">Passengers</div>
              </div>
              <div className="cta-stat text-center md:text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A46D]/30 transition-all duration-300">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A46D] mb-1">$125</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">Per Hour</div>
              </div>
              <div className="cta-stat text-center md:text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A46D]/30 transition-all duration-300">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A46D] mb-1">3hr</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">Minimum</div>
              </div>
              <div className="cta-stat text-center md:text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#C5A46D]/30 transition-all duration-300">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A46D] mb-1">7</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">Airports</div>
              </div>
            </div>

            {/* Service Badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {[
                { icon: Shield, label: 'Vetted Chauffeurs' },
                { icon: Clock, label: 'Advance Booking' },
                { icon: MapPin, label: 'PA, NY, NJ, MD, DC' },
              ].map((item, index) => (
                <div key={index} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs uppercase tracking-[0.1em] font-medium">
                  <item.icon className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="cta-buttons-row flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/booking"
                className="cta-button group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs sm:text-sm font-bold uppercase tracking-[0.15em] transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(197,164,109,0.35)] hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.25)] hover:-translate-y-0.5 min-h-[56px] min-w-[200px]"
              >
                <span>Book My Ride</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="tel:+19294037867"
                className="cta-button inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-white/20 hover:border-[#C5A46D] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:border-[#C5A46D] hover:text-[#C5A46D] hover:bg-white/5 min-h-[56px] min-w-[200px]"
              >
                <Phone className="w-5 h-5" />
                <span>Call: (929) 403-7867</span>
              </a>
            </div>

            {/* Trust Note */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-2 text-sm text-zinc-400">
              <Shield className="w-5 h-5 text-[#C5A46D] shrink-0" />
              <span>Advance reservations only • No surge pricing • Optional gratuity • Transparent billing</span>
            </div>
          </div>

          {/* Right Column - Visual Accent */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Floating service cards */}
              <div className="absolute top-0 right-0 w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-[#C5A46D]/10 to-transparent border border-[#C5A46D]/20 p-4 opacity-0 md:opacity-100 animate-fade-in-up">
                <div className="h-full flex flex-col justify-between">
                  <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/20 flex items-center justify-center">
                    <Plane className="w-5 h-5 text-[#C5A46D]" />
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-[0.15em] text-[#C5A46D] font-semibold mb-1">Airport Transfers</div>
                    <div className="text-xs text-zinc-400">MDT, PHL, JFK, LGA, EWR, BWI, DCA</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-[#C5A46D]/10 to-transparent border border-[#C5A46D]/20 p-4 opacity-0 md:opacity-100 animate-fade-in-up delay-100">
                <div className="h-full flex flex-col justify-between">
                  <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#C5A46D]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.15em] text-[#C5A46D] font-semibold mb-1">Hourly Service</div>
                    <div className="text-xs text-zinc-400">$125/hr • 3-hr minimum</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-[#C5A46D]/20 to-[#C5A46D]/5 border border-[#C5A46D]/30 flex items-center justify-center animate-pulse-slow">
                <div className="text-center">
                  <div className="font-serif text-3xl md:text-4xl font-bold text-[#C5A46D]">$125</div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-zinc-400">/ hour</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;