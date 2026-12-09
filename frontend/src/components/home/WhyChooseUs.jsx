import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Car, MapPin, Clock, Star, Users, Award, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: 'Professional Chauffeurs',
    description: 'A professional chauffeur with 10+ years of New York City driving experience, including TLC-licensed work. Your safety and comfort come first.',
    stat: '10+ Years',
  },
  {
    icon: Car,
    title: '2025 Lincoln Navigator L',
    description: 'Spacious black luxury SUV with seating for up to 6 passengers. Extended wheelbase, leather seating and plenty of luggage space.',
    stat: '6 Passengers',
  },
  {
    icon: MapPin,
    title: 'Airport Transfers',
    description: 'Reliable service to MDT, PHL, JFK, LGA, EWR, BWI, DCA. Flight details taken at booking, luggage assistance, and an early-arrival plan for every pickup.',
    stat: '7 Airports',
  },
  {
    icon: Clock,
    title: 'Corporate & Long-Distance',
    description: 'Serving Hershey, Harrisburg, Lancaster, Lebanon and long-distance to NY, NJ, MD, DC. Advance reservations with transparent pricing.',
    stat: '5 States + DC',
  },
  {
    icon: Users,
    title: 'Advance Reservations Only',
    description: 'No surge pricing, no on-demand dispatch. Every journey is pre-planned for punctuality, vehicle preparation, and chauffeur briefing.',
    stat: 'Pre-Planned',
  },
  {
    icon: Award,
    title: 'Transparent Pricing',
    description: '$125/hr with 3-hour minimum. 30-minute increments. Garage travel, tolls and parking are billed separately. Gratuity is always optional.',
    stat: 'No Hidden Fees',
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.from('.why-choose-title', {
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

      // Staggered feature cards
      gsap.from('.feature-card-modern', {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      // Stat counter animation
      gsap.utils.toArray('.feature-stat').forEach((stat) => {
        gsap.from(stat, {
          scale: 0.5,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: stat,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 bg-[#F7F5F0] text-[#171717] relative overflow-hidden"
      aria-label="Why Choose Everest Executive"
    >
      {/* Subtle gold accent lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-transparent via-[#C5A46D] to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-t from-transparent via-[#C5A46D] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
            Why Choose Everest Executive
          </div>
          <h2 className="why-choose-title font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#171717] leading-[1.05] mb-4">
            Built on Trust,
            <br />
            <span className="italic text-[#C5A46D]">Defined by Excellence</span>
          </h2>
          <p className="text-lg text-[#6E6D68] max-w-2xl mx-auto leading-relaxed font-light">
            We don't just provide transportation. We deliver a consistent, professional experience every time you ride with us.
          </p>
        </div>

        {/* Features Grid - Modern Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <article
              key={index}
              className="feature-card-modern group relative bg-white border border-[#E8E4DB] rounded-2xl overflow-hidden hover:border-[#C5A46D]/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.15)] hover:-translate-y-1 p-7 md:p-8 h-full flex flex-col"
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/30 to-transparent group-hover:bg-gradient-to-r group-hover:from-[#C5A46D] group-hover:via-[#C5A46D] group-hover:to-[#C5A46D] transition-all duration-500" />

              <div className="flex flex-col h-full">
                {/* Icon & Stat */}
                <div className="mb-6 flex items-start justify-between">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C5A46D]/15 to-[#C5A46D]/5 border border-[#C5A46D]/20 flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A46D]/40 group-hover:shadow-[0_0_20px_rgba(197,164,109,0.15)]">
                    <feature.icon className="w-7 h-7 text-[#C5A46D] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                  </div>
                  <div className="feature-stat text-right">
                    <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C5A46D] mb-1">{feature.stat}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-normal text-[#171717] mb-3 leading-tight group-hover:text-[#C5A46D] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#6E6D68] leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="mt-6 pt-4 border-t border-[#E8E4DB] flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.15em] font-medium text-[#C5A46D]">Core Value</span>
                  <CheckCircle2 className="w-5 h-5 text-[#C5A46D]/50 group-hover:text-[#C5A46D] transition-colors duration-300" />
                </div>
              </div>
            </article>
          ))}

          {/* CTA Card */}
          <div className="md:col-span-2 lg:col-span-3 relative bg-gradient-to-br from-[#151517] to-[#111114] border border-[#C5A46D]/30 rounded-2xl overflow-hidden hover:border-[#C5A46D]/60 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.2)] flex items-center justify-center p-8 md:p-12 md:p-16 min-h-[200px] text-center md:text-left">
            <div className="absolute inset-0 bg-gradient-to-br from-[#C5A46D]/5 to-transparent" />
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
                Ready to Experience the Difference
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-4 leading-tight">
                Book Your 2025 Lincoln Navigator L Today
              </h3>
              <p className="text-base text-zinc-400 mb-6 leading-relaxed font-light">
                Advance reservations with transparent pricing. Professional chauffeurs. 2025 Lincoln Navigator L — spacious, stylish, versatile.
              </p>
              <a
                href="/booking"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(197,164,109,0.35)] hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.25)]"
              >
                <span>Book My Ride</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;