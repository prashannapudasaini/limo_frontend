import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plane, Briefcase, Clock, Building2, Heart, Award, Compass } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 'airport',
    icon: Plane,
    title: 'Airport Transfers',
    description: 'Reliable private transportation to MDT, PHL, JFK, LGA, EWR, BWI, DCA with advance reservations and clear pricing.',
    highlights: ['MDT, PHL, JFK, LGA, EWR, BWI & DCA', 'Flat airport fares quoted up front', 'Flight details taken at booking', 'Up to 6 passengers + luggage'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  },
  {
    id: 'corporate',
    icon: Briefcase,
    title: 'Corporate Transportation',
    description: 'Executive travel for Hershey, Harrisburg, Lancaster, Lebanon and the Northeast corridor with discretion and punctuality.',
    highlights: ['Discreet chauffeur service', 'Quiet cabin for calls', 'Regional business centers', 'Airport transfers included'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  },
  {
    id: 'chauffeur',
    icon: Clock,
    title: 'Private Chauffeur Service',
    description: 'Dedicated hourly service at $125/hr (3-hour minimum) in our black 2025 Lincoln Navigator L for flexible point-to-point travel.',
    highlights: ['$125/hr, 3-hour minimum', '30-minute increments', 'Dedicated vehicle & chauffeur', 'Clear garage-to-garage terms'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  },
  {
    id: 'hotel',
    icon: Building2,
    title: 'Hotel Transfers',
    description: 'Seamless door-to-door private SUV transfers connecting premier resorts and hotels across PA, NY, NJ, MD & DC.',
    highlights: ['Hotel Hershey & regional resorts', 'Luggage assistance included', 'Hotel-to-airport connections', 'Advance reservations only'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  },
  {
    id: 'weddings',
    icon: Heart,
    title: 'Weddings',
    description: 'Refined black-and-gold presentation for weddings, bridal parties, and VIP family transportation in our immaculate Navigator L.',
    highlights: ['Up to 6 guests', 'Formal chauffeur attire', 'Ceremony & reception timing', 'Custom wedding day schedule'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  },
  {
    id: 'events',
    icon: Award,
    title: 'Special Events & Galas',
    description: 'Arrive in comfort for galas, concerts, sporting events across Central PA, Philadelphia, New York, New Jersey, and D.C.',
    highlights: ['Up to 6 passengers', 'Door-to-door service', 'Privacy glass cabin', 'Transparent fare details'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  },
  {
    id: 'long-distance',
    icon: Compass,
    title: 'Long-Distance Travel',
    description: 'Private intercity ground transportation between PA (Hershey, Harrisburg, Lancaster, Lebanon) and NY, NJ, MD, DC.',
    highlights: ['Direct city-to-city travel', 'Up to 6 passengers', 'No terminals or transfers', 'Itemized pricing'],
    accentColor: '#C5A46D',
    bgGradient: 'from-[#0B0B0C] to-[#151517]',
  }
];

const ServicesPreview = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  // GSAP ScrollTrigger animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance for service cards
      gsap.from('.service-card-modern', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      });

      // Icon animation on hover
      document.querySelectorAll('.service-card-modern').forEach((card, index) => {
        const icon = card.querySelector('.service-icon-wrapper');
        if (icon) {
          card.addEventListener('mouseenter', () => {
            gsap.to(icon, { scale: 1.1, rotation: 5, duration: 0.3, ease: 'back.out(1.7)' });
          });
          card.addEventListener('mouseleave', () => {
            gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: 'power2.out' });
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-12 md:py-16 bg-[#0B0B0C] text-white relative overflow-hidden"
      aria-label="Executive Transportation Services"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.03)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Modern Layout */}
        <div className="mb-16 md:mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
            Our Services
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-[1.05] mb-4">
            Private Luxury Transportation
            <br />
            <span className="italic text-[#C5A46D]">Tailored to Your Journey</span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">
            Seven distinct services. One exceptional standard. All delivered in our black 2025 Lincoln Navigator L.
          </p>
        </div>

        {/* Services Grid - Modern Card Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
          {services.map((service, index) => (
            <article
              key={service.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="service-card-modern group relative bg-gradient-to-br from-[#151517] to-[#111114] border border-[#242428] rounded-2xl overflow-hidden hover:border-[#C5A46D]/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.15)] hover:-translate-y-1"
              role="listitem"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/30 to-transparent group-hover:bg-gradient-to-r group-hover:from-[#C5A46D] group-hover:via-[#C5A46D] group-hover:to-[#C5A46D] transition-all duration-500" />

              {/* Card Content */}
              <div className="p-7 md:p-8 h-full flex flex-col">
                {/* Icon Section */}
                <div className="mb-6">
                  <div className="service-icon-wrapper relative w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#C5A46D]/20 to-[#C5A46D]/5 border border-[#C5A46D]/30 flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A46D]/60 group-hover:shadow-[0_0_30px_rgba(197,164,109,0.2)]">
                    <service.icon className="w-7 h-7 text-[#C5A46D] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                  </div>

                  {/* Service Category Badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-[10px] uppercase tracking-[0.15em] font-semibold mb-4">
                    Executive Transportation
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-white mb-3 leading-tight group-hover:text-[#C5A46D] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-1 font-light">
                  {service.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-3 mb-6">
                  {service.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-3 text-sm text-zinc-300 group-hover:text-zinc-200 transition-colors">
                      <span className="w-5 h-5 flex-shrink-0 mt-0.5 relative">
                        <svg className="w-5 h-5 text-[#C5A46D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-transparent border border-[#C5A46D]/30 text-[#C5A46D] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#C5A46D] hover:text-[#0B0B0C] hover:border-[#C5A46D] transition-all duration-300 group-hover:bg-[#C5A46D] group-hover:text-[#0B0B0C]"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}

          {/* View All Services Card - Modern Featured Card */}
          <Link
            to="/services"
            className="group relative bg-gradient-to-br from-[#151517] to-[#111114] border border-[#C5A46D]/30 rounded-2xl overflow-hidden hover:border-[#C5A46D]/60 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.2)] hover:-translate-y-1 flex flex-col items-center justify-center p-8 md:p-10 min-h-[280px] text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#C5A46D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#C5A46D]/20 to-[#C5A46D]/5 border border-[#C5A46D]/30 flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A46D] group-hover:scale-105">
                <ArrowRight className="w-8 h-8 text-[#C5A46D] transition-transform group-hover:translate-x-1 group-hover:rotate-45" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-[10px] uppercase tracking-[0.15em] font-semibold mb-4">
                Explore All Services
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-3 leading-tight">
                View All 7 Services
              </h3>
              <p className="text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed font-light">
                From airport transfers to long-distance travel, discover the full range of executive transportation options.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;