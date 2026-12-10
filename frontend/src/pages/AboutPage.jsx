import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Armchair, HeartHandshake, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import FaqSection from '../components/common/FaqSection';
import { FAQS } from '../data/faqs';

const values = [
  {
    title: "Safety",
    icon: ShieldCheck,
    description: "A clean, well-kept black luxury SUV and a professional chauffeur, every trip."
  },
  {
    title: "Reliability",
    icon: Clock,
    description: "Punctual pickups, planned routes and clear communication, because we reserve every trip in advance."
  },
  {
    title: "Comfort",
    icon: Armchair,
    description: "Spacious leather seating for up to six passengers in a quiet, climate-controlled cabin."
  },
  {
    title: "Personal Attention",
    icon: HeartHandshake,
    description: "Transportation tailored to your schedule, luggage and route, with the privacy you expect."
  }
];

const AboutPage = () => {
  return (
    <div className="bg-luxury-bg text-white">
      {/* Section 1: About Hero */}
      <PageHero
        eyebrow="ABOUT EVEREST"
        title="Safe. Reliable. Professional."
        subtitle="Private luxury SUV transportation from Everest Executive Limo LLC."
        breadcrumb={[{ name: "About Us" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      {/* Section 2: Our Story (Split Editorial Layout) */}
      <section className="py-10 md:py-14 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Professional Chauffeur / Executive Transportation Photograph */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-luxury-border group">
                <img
                  src="/images/custom/service-corporate.webp"
                  alt="Black luxury full-size SUV used by Everest Executive Limo LLC"
                  className="w-full aspect-[16/9] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold block mb-1">
                    PRIVATE & PROFESSIONAL
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                    A professional chauffeur, a clean luxury vehicle, and your trip kept private.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Editorial Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-8 h-[1px] bg-luxury-gold inline-block"></span>
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold">
                  ABOUT EVEREST EXECUTIVE LIMO LLC
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-[1.15]">
                Your Safety and Comfort
                <br />
                <span className="italic text-luxury-gold font-serif">Always Come First.</span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                At Everest Executive Limo LLC, we are committed to providing safe, reliable, and professional luxury transportation services. Our professional chauffeur brings over 10 years of driving experience in New York City, including experience as a TLC-licensed driver and working with professional limousine and chauffeur service companies.
              </p>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                With extensive experience in passenger transportation, we understand the importance of safety, punctuality, reliability, and customer satisfaction. Your safety and comfort are always our top priorities. We are committed to providing comfortable, dependable, and safe transportation tailored to your needs and schedule.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-luxury-surface border border-luxury-border flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                      10+ Years Experience
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1">
                      Including New York City and TLC-licensed driving.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-luxury-surface border border-luxury-border flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                      Newer Luxury SUVs
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1">
                      Luxury SUV models from 2025 through 2027.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Your Journey Matters to Us (Full-width Dark Section with Background Image) */}
      <section className="relative py-12 md:py-16 bg-[#151517] overflow-hidden border-y border-luxury-border">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/custom/airport-tarmac.webp"
            alt="Black luxury SUV"
            className="w-full h-full object-cover object-center filter brightness-[0.22] contrast-[1.2]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-[#0B0B0C]/90 to-[#0B0B0C]/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[1px] bg-luxury-gold inline-block"></span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold">
              OUR PROMISE
            </span>
            <span className="w-6 h-[1px] bg-luxury-gold inline-block"></span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-6 tracking-tight">
            Our Mission
          </h2>

          <p className="font-serif text-lg sm:text-2xl text-zinc-200 leading-relaxed italic max-w-3xl mx-auto font-normal">
            "We are dedicated to delivering a safe, comfortable, and professional travel experience every time."
          </p>
        </div>
      </section>

      {/* Section 4: Our Values (Four Elegant Value Blocks) */}
      <section className="py-10 md:py-14 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1px] bg-luxury-gold inline-block"></span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold">
                FOUNDATIONAL PILLARS
              </span>
              <span className="w-6 h-[1px] bg-luxury-gold inline-block"></span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-[1.15] mb-4">
              Our Core Values
            </h2>

            <p className="text-sm text-zinc-400 font-normal">
              The principles behind every reservation we accept.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const IconComp = v.icon;
              return (
                <div
                  key={i}
                  className="bg-luxury-card border border-luxury-border rounded-2xl p-7 flex flex-col justify-between hover:border-luxury-gold/50 transition-all duration-300 shadow-luxury group hover:-translate-y-1"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-luxury-surface border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mb-6 group-hover:border-luxury-gold group-hover:bg-luxury-gold/10 transition-colors shadow-sm">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <h3 className="font-serif text-xl font-normal text-white mb-2 group-hover:text-luxury-gold transition-colors">
                      {v.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {v.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: The Experience (Large Image-Led Composition) */}
      <section className="py-10 md:py-14 bg-[#151517] border-t border-luxury-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-8 h-[1px] bg-luxury-gold inline-block"></span>
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold">
                  OUR FLEET
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-[1.15]">
                Luxury SUV & Limousine Service.
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                We offer luxury SUV transportation featuring vehicle models from 2025 through 2027, including our black 2025 Lincoln Navigator L with comfortable seating for up to six passengers. For weddings and celebrations, we also offer a Cadillac Escalade stretch limousine for up to eight guests.
              </p>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
                Every reservation is planned in advance, every ride is private, and your pricing is clear before you confirm.
              </p>

              <Link to="/fleet" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-luxury-gold hover:text-luxury-goldHover">
                <span>View Our Vehicle</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-luxury-border group">
                <img
                  src="/images/custom/fleet-escalade-front.webp"
                  alt="Black full-size luxury SUV front view"
                  className="w-full aspect-[16/9] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection id="about-faq" eyebrow="About us" title="Questions about Everest Executive Limo" faqs={FAQS.about} />
      <GoogleReviewsSection />

      {/* Section 6: CTA */}
      <section className="py-10 md:py-12 bg-[#0B0B0C] border-t border-luxury-border text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Experience the Everest Difference.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
            Reserve private luxury SUV transportation across Pennsylvania and beyond.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-luxury-gold text-luxury-bg font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-luxury-goldHover transition-all shadow-luxury-gold hover:shadow-luxury-glow"
          >
            <span>Book Your Ride</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
