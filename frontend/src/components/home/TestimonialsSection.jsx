import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, MapPin, Quote, Shield, CheckCircle2, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    id: 1,
    category: 'corporate',
    categoryLabel: 'Corporate & Executive',
    author: 'Sarah M.',
    role: 'VP of Corporate Development',
    company: 'Global BioTech Group',
    rating: 5,
    quote: 'Flawless corporate transit for our executive meetings across Philadelphia and New York. The chauffeur was dressed in full dark attire, impeccably mannered, and arrived ahead of schedule. The black Lincoln Navigator L provided the perfect environment for confidential discussions.',
    route: 'MDT to Manhattan Financial District',
    verifiedDate: 'Verified Corporate Transfer',
  },
  {
    id: 2,
    category: 'corporate',
    categoryLabel: 'Corporate & Executive',
    author: 'Jonathan K.',
    role: 'Senior Partner & General Counsel',
    company: 'Mid-Atlantic Legal Group',
    rating: 5,
    quote: 'Our team relies on Everest for time-critical travel between Harrisburg, Baltimore, and Washington D.C. The vehicle is pristine, the driver observes strict discretion, and billing is completely transparent with no hidden charges.',
    route: 'Harrisburg to Washington D.C. Corridor',
    verifiedDate: 'Verified Corporate Transfer',
  },
  {
    id: 3,
    category: 'airport',
    categoryLabel: 'Airport Transfers',
    author: 'Elena R.',
    role: 'Executive Travel Director',
    company: 'Enterprise Software Solutions',
    rating: 5,
    quote: 'Prompt early morning departure from Hershey for my international departure at JFK. The 2025 Lincoln Navigator L was immaculate, spacious for luggage, and the chauffeur was professional throughout the journey.',
    route: 'Hershey PA to New York JFK',
    verifiedDate: 'Verified Airport Transfer',
  },
  {
    id: 4,
    category: 'long-distance',
    categoryLabel: 'Long-Distance Travel',
    author: 'Marcus V.',
    role: 'Principal Investor',
    company: 'Private Family Office',
    rating: 5,
    quote: 'Comfortable long-distance travel from Harrisburg to our estate. The driver handled our luggage with care and the Navigator L provided a smooth, quiet ride. Excellent communication and punctual service.',
    route: 'Harrisburg to Philadelphia Metro',
    verifiedDate: 'Verified Long-Distance Transfer',
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Reviews' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'airport', label: 'Airport' },
  { id: 'long-distance', label: 'Long-Distance' }
];

const TestimonialsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const cardRefs = useRef([]);

  const filteredReviews = selectedCategory === 'all'
    ? REVIEWS
    : REVIEWS.filter(r => r.category === selectedCategory);

  const prev = () => {
    setActiveSlide((curr) => (curr === 0 ? filteredReviews.length - 1 : curr - 1));
  };

  const next = () => {
    setActiveSlide((curr) => (curr === filteredReviews.length - 1 ? 0 : curr + 1));
  };

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      gsap.from('.testimonials-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sliderRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Review cards stagger
      gsap.from('.testimonial-card-modern', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Metrics animation
      gsap.from('.metric-card-modern', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.metrics-row',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sliderRef);

    return () => ctx.revert();
  }, []);

  const current = filteredReviews[activeSlide] || filteredReviews[0];

  return (
    <section
      ref={sliderRef}
      className="py-24 md:py-32 bg-[#0B0B0C] text-white relative overflow-hidden"
      aria-label="Executive Client Reviews & Testimonials"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.04)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="testimonials-header text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/20 text-[#C5A46D] text-xs uppercase tracking-[0.2em] font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C5A46D]" />
            Verified Client Reviews
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">
            Read first-hand accounts from corporate travel managers, private aviation passengers, and executives who rely on Everest Executive daily.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setActiveSlide(0);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-[0_10px_30px_-10px_rgba(197,164,109,0.35)]'
                    : 'bg-[#151517] border border-[#242428] text-zinc-400 hover:text-white hover:border-[#C5A46D]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Testimonial - Modern Card */}
        <div className="testimonials-grid mb-16 md:mb-20">
          {current && (
            <article className="testimonial-card-modern bg-[#131317] border border-[#C5A46D]/30 rounded-2xl p-8 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden group">
              {/* Quote decoration */}
              <Quote className="absolute top-8 right-8 md:top-12 md:right-12 w-16 h-16 text-[#C5A46D]/10 pointer-events-none" />

              {/* Header: Rating & Verified Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
                <div className="flex items-center gap-1.5">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C5A46D] text-[#C5A46D]" />
                  ))}
                  <span className="text-xs font-bold text-white ml-2">5.0 / 5.0</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{current.verifiedDate}</span>
                </div>
              </div>

              {/* Testimonial Quote */}
              <p className="font-serif text-xl sm:text-2xl md:text-3xl text-zinc-100 font-normal leading-relaxed italic mb-8 relative z-10">
                "{current.quote}"
              </p>

              {/* Client Metadata & Route Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C5A46D]/20 to-[#C5A46D]/5 border border-[#C5A46D]/30 flex items-center justify-center">
                      <User className="w-5 h-5 text-[#C5A46D]" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-white">
                        {current.author}
                      </h4>
                      <p className="text-xs text-zinc-400 font-normal">
                        {current.role} • <span className="text-zinc-300 font-medium">{current.company}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] font-medium bg-[#C5A46D]/10 px-3 py-2 rounded-lg border border-[#C5A46D]/20 self-start sm:self-auto">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{current.route}</span>
                </div>
              </div>

              {/* Slider Navigation */}
              {filteredReviews.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-10 pt-8 border-t border-white/5">
                  <button
                    onClick={prev}
                    aria-label="Previous review"
                    className="w-12 h-12 rounded-full border border-white/20 hover:border-[#C5A46D] hover:text-[#C5A46D] flex items-center justify-center text-zinc-400 transition-colors group"
                  >
                    <ChevronLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {filteredReviews.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Go to review ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          activeSlide === idx ? 'w-8 bg-[#C5A46D]' : 'w-2 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={next}
                    aria-label="Next review"
                    className="w-12 h-12 rounded-full border border-white/20 hover:border-[#C5A46D] hover:text-[#C5A46D] flex items-center justify-center text-zinc-400 transition-colors group"
                  >
                    <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              )}
            </article>
          )}
        </div>

        {/* Metrics Row - Modern Cards */}
        <div className="metrics-row grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          <article className="metric-card-modern text-center p-6 bg-[#131317] border border-[#242428] rounded-xl hover:border-[#C5A46D]/40 transition-all duration-300">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">100%</span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block mt-2">Advance Reservations</span>
          </article>

          <article className="metric-card-modern text-center p-6 bg-[#131317] border border-[#242428] rounded-xl hover:border-[#C5A46D]/40 transition-all duration-300">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">6</span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block mt-2">Passenger Capacity</span>
          </article>

          <article className="metric-card-modern text-center p-6 bg-[#131317] border border-[#242428] rounded-xl hover:border-[#C5A46D]/40 transition-all duration-300">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">7</span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block mt-2">Service Categories</span>
          </article>

          <article className="metric-card-modern text-center p-6 bg-[#131317] border border-[#242428] rounded-xl hover:border-[#C5A46D]/40 transition-all duration-300">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">5</span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block mt-2">States + DC Served</span>
          </article>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;