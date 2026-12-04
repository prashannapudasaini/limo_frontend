import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Shield, MapPin, Phone, Plane, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Available247Bar = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.available-item', {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // CTA button animation
      gsap.from('.available-cta', {
        y: 30,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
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
      className="py-12 md:py-16 bg-[#111114] border-y border-[#1E1E22] relative overflow-hidden"
      aria-label="Availability & Contact"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6 items-center">
          {[
            { icon: Clock, title: 'Advance Reservations', desc: 'Pre-planned journeys only', stat: '24/7 Booking' },
            { icon: Plane, title: 'Airport Coverage', desc: '7 major airports served', stat: 'MDT–DCA' },
            { icon: MapPin, title: 'Service Area', desc: 'PA, NY, NJ, MD, VA, DC', stat: '5 States + DC' },
            { icon: Shield, title: 'Vetted Chauffeurs', desc: 'Background checked & trained', stat: '100% Verified' },
            { icon: Phone, title: 'Direct Contact', desc: 'Call or WhatsApp anytime', stat: '(929) 403-7867' },
          ].map((item, index) => (
            <div key={index} className="available-item group relative p-5 md:p-6 rounded-xl bg-gradient-to-br from-[#151517] to-[#111114] border border-[#242428] hover:border-[#C5A46D]/40 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(197,164,109,0.1)]">
              <div className="w-10 h-10 rounded-lg bg-[#C5A46D]/10 border border-[#C5A46D]/20 flex items-center justify-center mb-3 transition-all duration-300 group-hover:border-[#C5A46D] group-hover:bg-[#C5A46D]/20">
                <item.icon className="w-5 h-5 text-[#C5A46D]" />
              </div>
              <div className="font-serif text-xl font-bold text-[#C5A46D] mb-1">{item.stat}</div>
              <h4 className="font-medium text-white mb-1">{item.title}</h4>
              <p className="text-sm text-zinc-400">{item.desc}</p>
            </div>
          ))}

          {/* CTA Button */}
          <Link
            to="/booking"
            className="available-cta lg:col-span-1 relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(197,164,109,0.35)] hover:shadow-[0_20px_40px_-15px_rgba(197,164,109,0.25)] hover:-translate-y-0.5 group"
          >
            <span>Book Available</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Available247Bar;