import React, { useState } from 'react';
import { Star, ShieldCheck, CheckCircle2, ChevronLeft, ChevronRight, Award, Quote, MapPin } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    category: 'corporate',
    categoryLabel: 'Corporate & Executive',
    author: 'Sarah M.',
    role: 'VP of Corporate Development',
    company: 'Global BioTech Group',
    rating: 5,
    quote: 'Flawless corporate transit for our three-day executive board retreat across Philadelphia and New York. Every chauffeur was dressed in full dark attire, impeccably mannered, and arrived 15 minutes ahead of schedule. Everest has become our firm\'s dedicated executive fleet.',
    route: 'MDT to Manhattan Financial District',
    verifiedDate: 'Verified Corporate Transfer'
  },
  {
    id: 2,
    category: 'fbo',
    categoryLabel: 'Private Aviation & FBO',
    author: 'David L.',
    role: 'Managing Director',
    company: 'Capital Horizon Equity',
    rating: 5,
    quote: 'The acoustic privacy and onboard Wi-Fi in the Cadillac Escalade allowed our deal team to hold confidential discussions before a critical closing. Chauffeur staging at Atlantic Aviation was coordinated seamlessly with our pilots.',
    route: 'PHL Atlantic Aviation FBO Staging',
    verifiedDate: 'Verified FBO Transfer'
  },
  {
    id: 3,
    category: 'airport',
    categoryLabel: 'Airport Transfers',
    author: 'Elena R.',
    role: 'Executive Travel Director',
    company: 'Enterprise Software Solutions',
    rating: 5,
    quote: 'Prompt 4:15 AM departure from Hershey for my international departure at JFK. On the return trip, our inbound flight was delayed two hours—Everest\'s automated FlightAware tracking adjusted our staging automatically with zero surge charges.',
    route: 'Hershey PA to New York JFK Terminal 4',
    verifiedDate: 'Verified Airport Transfer'
  },
  {
    id: 4,
    category: 'corporate',
    categoryLabel: 'Corporate & Executive',
    author: 'Jonathan K.',
    role: 'Senior Partner & General Counsel',
    company: 'Mid-Atlantic Legal Group',
    rating: 5,
    quote: 'Our litigation team relies exclusively on Everest for time-critical travel between Harrisburg, Baltimore, and Washington D.C. The vehicles are pristine, the drivers observe strict discretion, and billing is completely transparent.',
    route: 'Harrisburg to Washington D.C. Corridor',
    verifiedDate: 'Verified Corporate Transfer'
  },
  {
    id: 5,
    category: 'fbo',
    categoryLabel: 'Private Aviation & FBO',
    author: 'Marcus V.',
    role: 'Principal Investor',
    company: 'Private Family Office',
    rating: 5,
    quote: 'Direct planeside tarmac staging right beside our aircraft stairs. The driver handled our luggage with extreme care and delivered us smoothly to our estate. Unrivaled peace of mind.',
    route: 'Harrisburg Jet Center (MDT) Planeside',
    verifiedDate: 'Verified Private Aviation'
  },
  {
    id: 6,
    category: 'airport',
    categoryLabel: 'Airport Transfers',
    author: 'Claire S.',
    role: 'Director of Operations & Events',
    company: 'National Healthcare Consortium',
    rating: 5,
    quote: 'Coordinated six luxury Sprinters and sedans for our international keynote speakers arriving through Newark (EWR) and Philadelphia (PHL). Every guest commented on the high caliber of chauffeur hospitality.',
    route: 'EWR & PHL Multi-Hub Coordination',
    verifiedDate: 'Verified Event Transfer'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Reviews' },
  { id: 'airport', label: 'Airport Transfers' },
  { id: 'corporate', label: 'Corporate & Executive' },
  { id: 'fbo', label: 'Private Aviation & FBO' }
];

const TestimonialsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSlide, setActiveSlide] = useState(0);

  const filteredReviews = selectedCategory === 'all'
    ? REVIEWS
    : REVIEWS.filter(r => r.category === selectedCategory);

  const prev = () => {
    setActiveSlide((curr) => (curr === 0 ? filteredReviews.length - 1 : curr - 1));
  };

  const next = () => {
    setActiveSlide((curr) => (curr === filteredReviews.length - 1 ? 0 : curr + 1));
  };

  const current = filteredReviews[activeSlide] || filteredReviews[0];

  return (
    <section 
      className="relative py-24 md:py-32 bg-[#0B0B0C] text-white overflow-hidden border-t border-[#1E1E24]"
      aria-label="Executive Client Reviews & Testimonials"
    >
      {/* Background Subtle Gradient & Mesh */}
      <div className="absolute inset-0 z-0 bg-radial-gradient pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-3">
            VERIFIED CLIENT REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white mb-4">
            Trusted by Corporate Leaders.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Read first-hand accounts from corporate travel managers, private aviation passengers, and executives who rely on Everest daily.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setActiveSlide(0);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold'
                    : 'bg-[#151518] border border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Testimonial Card */}
        {current && (
          <div className="max-w-4xl mx-auto bg-[#131317] border border-[#C5A46D]/30 rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl relative">
            <Quote className="absolute top-6 right-6 sm:top-10 sm:right-10 w-12 h-12 text-[#C5A46D]/15 pointer-events-none" />

            {/* Header: Star Rating & Verified Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6 sm:mb-8">
              <div className="flex items-center gap-1.5">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C5A46D] text-[#C5A46D]" />
                ))}
                <span className="text-xs font-bold text-white ml-2">5.0 / 5.0</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{current.verifiedDate}</span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <p className="font-serif text-lg sm:text-2xl text-zinc-100 font-normal leading-relaxed italic mb-8">
              "{current.quote}"
            </p>

            {/* Client Metadata & Route Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
              <div>
                <h4 className="font-serif text-base font-bold text-white">
                  {current.author}
                </h4>
                <p className="text-xs text-zinc-400 font-normal">
                  {current.role} • <span className="text-zinc-300 font-medium">{current.company}</span>
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs text-[#C5A46D] font-medium bg-[#C5A46D]/10 px-3 py-1.5 rounded-lg border border-[#C5A46D]/20 self-start sm:self-auto">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{current.route}</span>
              </div>
            </div>

            {/* Slider Navigation Buttons */}
            {filteredReviews.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-white/5">
                <button
                  onClick={prev}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-[#C5A46D] hover:text-[#C5A46D] flex items-center justify-center text-zinc-400 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-1.5">
                  {filteredReviews.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide === idx ? 'w-6 bg-[#C5A46D]' : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-[#C5A46D] hover:text-[#C5A46D] flex items-center justify-center text-zinc-400 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Trust & Performance Metrics Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto pt-10 border-t border-white/10 text-center">
          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">
              99.8%
            </span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block">
              On-Time Dispatch Record
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">
              1,200+
            </span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block">
              Executive Transfers Completed
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">
              45 Min
            </span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block">
              Complimentary Airport Grace
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#C5A46D] block">
              4.98 / 5
            </span>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-medium block">
              Client Satisfaction Score
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
