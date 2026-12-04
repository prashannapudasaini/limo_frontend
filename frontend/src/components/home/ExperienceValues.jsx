import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Car, Plane, MapPin, Star, Award, Users, CheckCircle2, Clock, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Shield,
    title: "Professional Chauffeurs",
    desc: "Vetted, trained, discreet",
    stat: "100%",
    detail: "Background checked",
  },
  {
    icon: Car,
    title: "2025 Lincoln Navigator L",
    desc: "Black Luxury SUV",
    stat: "6",
    detail: "Passengers",
  },
  {
    icon: Plane,
    title: "Airport Transfers",
    desc: "7 Major Airports",
    stat: "MDT–DCA",
    detail: "Covered",
  },
  {
    icon: MapPin,
    title: "PA & Northeast Corridor",
    desc: "5 States + DC",
    stat: "NY, NJ, MD, VA",
    detail: "Long-distance",
  },
  {
    icon: Star,
    title: "Transparent Pricing",
    desc: "No Hidden Fees",
    stat: "$125/hr",
    detail: "3-hr minimum",
  },
  {
    icon: Award,
    title: "Advance Reservations",
    desc: "Pre-Planned Journeys",
    stat: "100%",
    detail: "Scheduled",
  },
  {
    icon: Users,
    title: "Corporate Trusted",
    desc: "Executive Clients",
    stat: "Fortune 500",
    detail: "Partners",
  },
  {
    icon: CheckCircle2,
    title: "Optional Gratuity",
    desc: "Never Automatic",
    stat: "Your Choice",
    detail: "Post-trip",
  }
];

const ExperienceValues = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance for trust items
      gsap.from('.trust-item-modern', {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // Stat counter animation
      gsap.utils.toArray('.trust-stat').forEach((stat) => {
        gsap.from(stat, {
          scale: 0.5,
          opacity: 0,
          duration: 0.5,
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
      className="py-16 md:py-20 bg-[#0B0B0C] border-y border-[#1E1E22] relative overflow-hidden"
      aria-label="Trust Indicators"
    >
      {/* Subtle gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
            Trusted Standards
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-[1.1] mb-4">
            Every Journey. Every Detail.
            <br />
            <span className="italic text-[#C5A46D]">Guaranteed.</span>
          </h2>
          <p className="text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">
            Eight pillars of our service commitment. From chauffeur vetting to transparent pricing — we don't compromise.
          </p>
        </div>

        {/* Trust Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 md:gap-6">
          {values.map((item, index) => (
            <article
              key={index}
              className="trust-item-modern group relative bg-gradient-to-br from-[#151517] to-[#111114] border border-[#242428] rounded-xl overflow-hidden hover:border-[#C5A46D]/40 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(197,164,109,0.1)] hover:-translate-y-0.5 p-5 md:p-6 h-full flex flex-col"
            >
              {/* Top Accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/30 to-transparent group-hover:bg-gradient-to-r group-hover:from-[#C5A46D] group-hover:via-[#C5A46D] group-hover:to-[#C5A46D] transition-all duration-500" />

              <div className="flex flex-col h-full">
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C5A46D]/15 to-[#C5A46D]/5 border border-[#C5A46D]/30 flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A46D] group-hover:shadow-[0_0_20px_rgba(197,164,109,0.15)]">
                    <item.icon className="w-6 h-6 text-[#C5A46D] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Title & Description */}
                <div className="mb-4 flex-1">
                  <h3 className="font-serif text-lg font-normal text-white mb-1 leading-tight group-hover:text-[#C5A46D] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-snug font-light">
                    {item.desc}
                  </p>
                </div>

                {/* Stat & Detail */}
                <div className="pt-3 border-t border-white/5 flex items-baseline justify-between">
                  <div className="trust-stat font-serif text-2xl font-bold text-[#C5A46D] leading-none">
                    {item.stat}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-500 font-medium">
                    {item.detail}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceValues;