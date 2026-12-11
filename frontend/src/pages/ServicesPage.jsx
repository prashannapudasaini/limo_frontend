import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plane, Briefcase, Clock, Building2, Heart, Award,
  Compass, ArrowRight, Check
} from 'lucide-react';
import PageHero from '../components/common/PageHero';
import NavigatorRateSheet from '../components/common/NavigatorRateSheet';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import FaqSection from '../components/common/FaqSection';
import { FAQS } from '../data/faqs';
import { getServices } from '../services/api';

const services = [
  {
    id: "airport",
    num: "01",
    serviceParam: "Airport Transportation",
    title: "Airport Transfers",
    icon: Plane,
    image: "/images/custom/service-airport.webp",
    description: "Reliable private airport transportation to and from MDT, PHL, JFK, LGA, EWR, BWI, DCA, and regional hubs. Travel comfortably in our black 2025 Lincoln Navigator L with advance reservations and clear pricing.",
    benefits: [
      "Direct service to MDT, PHL, JFK, LGA, EWR, BWI, and DCA",
      "Pickup point coordinated with you by phone before arrival",
      "Spacious luggage capacity for up to 6 passengers in our 2025 Lincoln Navigator L",
      "Advance booking with transparent pricing before confirmation"
    ]
  },
  {
    id: "corporate",
    num: "02",
    serviceParam: "Corporate & Executive Travel",
    title: "Corporate Transportation",
    icon: Briefcase,
    image: "/images/custom/service-corporate.webp",
    description: "Executive transportation designed for efficiency, privacy, and professionalism. Your business schedule demands more than just a ride — it requires dependable, discreet, and detail-oriented service across Hershey, Harrisburg, Lancaster, Lebanon, and the Northeast corridor.",
    benefits: [
      "Discreet, punctual chauffeur service in our black 2025 Lincoln Navigator L",
      "Quiet cabin ideal for calls, preparation, and business travel",
      "Serving Hershey, Harrisburg, Lancaster, Lebanon, and surrounding Pennsylvania communities",
      "Ideal for corporate meetings, conferences, and executive airport transfers"
    ]
  },
  {
    id: "chauffeur",
    num: "03",
    serviceParam: "Private Hourly Chauffeur",
    title: "Private Chauffeur Service",
    icon: Clock,
    image: "/images/custom/navigator-cabin.webp",
    description: "Dedicated hourly private chauffeur service at $125/hr (3-hour minimum) in our black 2025 Lincoln Navigator L. Enjoy flexible point-to-point or multi-stop travel tailored to your advance reservation.",
    benefits: [
      "$125/hr rate with a 3-hour minimum reservation",
      "Additional hours billed in convenient 30-minute increments",
      "Dedicated vehicle and chauffeur for your scheduled itinerary",
      "Clear terms: garage-to-garage travel time, tolls/parking additional, optional post-trip gratuity"
    ]
  },
  {
    id: "hotel",
    num: "04",
    serviceParam: "Corporate & Executive Travel",
    title: "Hotel Transfers",
    icon: Building2,
    image: "/images/custom/navigator-exterior.webp",
    description: "Seamless door-to-door private SUV transfers connecting premier resorts and hotels in Hershey, Harrisburg, Lancaster, Lebanon, Philadelphia, New York, and Washington D.C.",
    benefits: [
      "Private luxury transfers to Hershey-area hotels, resorts and regional hotels",
      "Luggage assistance from hotel lobby to our black 2025 Lincoln Navigator L",
      "Smooth connections between hotels, meetings, and regional airports",
      "Advance private reservations with clear, upfront trip pricing"
    ]
  },
  {
    id: "weddings",
    num: "05",
    serviceParam: "Special Events Transportation",
    title: "Weddings",
    icon: Heart,
    image: "/images/custom/escalade-stretch-exterior.webp",
    description: "Elegant wedding transportation for the couple, bridal party and family. Choose our black 2025 Lincoln Navigator L for up to six guests, or our Cadillac Escalade stretch limousine for up to eight.",
    benefits: [
      "Spacious black 2025 Lincoln Navigator L seating up to 6 guests",
      "Professional chauffeur in formal executive attire",
      "Coordinated arrival and departure timing for your ceremony and reception",
      "Advance reservations tailored to your wedding day schedule"
    ]
  },
  {
    id: "events",
    num: "06",
    serviceParam: "Special Events Transportation",
    title: "Special Events & Galas",
    icon: Award,
    image: "/images/custom/escalade-stretch-cabin.webp",
    description: "Arrive in comfort and style for galas, concerts, sporting events, and milestone evenings across Central Pennsylvania, Philadelphia, New York, New Jersey, and D.C.",
    benefits: [
      "Private group comfort for up to 6 passengers in our 2025 Lincoln Navigator L",
      "Scheduled door-to-door pickup and return without parking stress",
      "Clean, climate-controlled luxury cabin",
      "Advance booking with transparent fare details"
    ]
  },
  {
    id: "long-distance",
    num: "07",
    serviceParam: "Corporate & Executive Travel",
    title: "Long-Distance Travel",
    icon: Compass,
    image: "/images/custom/navigator-highway.webp",
    description: "Private long-distance ground transportation between Pennsylvania (Hershey, Harrisburg, Lancaster, Lebanon) and New York, New Jersey, Maryland, and Washington D.C.",
    benefits: [
      "Direct city-to-city travel across PA, NY, NJ, MD, and Washington D.C.",
      "Comfortable seating for up to 6 passengers in our 2025 Lincoln Navigator L",
      "No crowded terminals or train transfers — travel on your schedule",
      "Advance private reservations with clear, itemized pricing"
    ]
  }
];

const iconMap = {
  "Airport Transfers": Plane,
  "Corporate Transportation": Briefcase,
  "Private Chauffeur Service": Clock,
  "Hotel Transfers": Building2,
  "Weddings": Heart,
  "Special Events & Galas": Award,
  "Long-Distance Travel": Compass
};

const ServicesPage = () => {
  const [servicesList, setServicesList] = useState(services);

  useEffect(() => {
    getServices()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          // Only trust admin-edited rows that match our current services and contain no
          // retired claims (Sprinter, FBO, 24/7, flight tracking...). Otherwise keep the built-in copy.
          const retired = /sprinter|jet|fbo|24\/7|unlimited|flight[- ]?track|flightaware|meet[- ]and[- ]greet/i;
          const known = new Set(services.map(x => x.title));
          const activeOnly = data.filter(s => s.is_active !== false && known.has(s.title) && !retired.test(`${s.title} ${s.description} ${(s.benefits || []).join(' ')}`));
          if (activeOnly.length === known.size) {
            const formatted = activeOnly.map((s, idx) => ({
              id: s.slug || `service-${s.id}`,
              num: String(idx + 1).padStart(2, '0'),
              serviceParam: s.serviceParam || s.title,
              title: s.title,
              icon: iconMap[s.title] || Briefcase,
              image: s.image || '/images/custom/service-corporate.webp',
              description: s.description,
              benefits: Array.isArray(s.benefits) ? s.benefits : [],
              price_display: s.price_display
            }));
            setServicesList(formatted);
          }
        }
      })
      .catch(err => console.warn('Could not load dynamic services:', err));
  }, []);

  return (
    <div className="bg-[#0B0B0C] text-white">
      {/* 1. Hero */}
      <PageHero
        eyebrow="OUR SERVICES"
        title="Private Luxury SUV Transportation."
        subtitle="Serving Hershey, Harrisburg, Lancaster, Lebanon, and connecting Pennsylvania with New York, New Jersey, Maryland, and Washington D.C. in our black 2025 Lincoln Navigator L."
        breadcrumb={[{ name: "Services" }]}
        backgroundImage="/images/custom/navigator-highway.webp"
      />

      {/* 2. Corporate Transportation Section */}
      <section className="py-8 md:py-12 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">
              LUXURY GROUND TRANSPORTATION FOR PROFESSIONALS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
              Executive Transportation Designed for Efficiency, Privacy &amp; Professionalism
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              Your business schedule demands more than just a ride — it requires dependable, discreet, and detail-oriented service. Everest Executive Limo LLC provides refined transportation for corporate meetings, conferences, business travel, and airport transfers.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              Whether you're welcoming a business client, traveling to an important meeting, or preparing for a high-stakes presentation, our professional chauffeur service and luxury 2025 Lincoln Navigator L help you arrive comfortably and on time.
            </p>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
              With personalized service, attention to detail, and a commitment to punctuality, Everest Executive Limo LLC delivers a seamless, professional travel experience.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The Alternating Service Sections */}
      <div className="space-y-8 md:space-y-14 pb-12 md:pb-16">
        {servicesList.map((service, index) => {
          const isEven = index % 2 === 0;
          const IconComp = service.icon || Briefcase;

          return (
            <section
              key={service.id}
              id={service.id}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28"
            >
              <div className="bg-[#151517] border border-[#242428] rounded-3xl overflow-hidden shadow-2xl hover:border-[#C5A46D]/40 transition-colors">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                  {/* Service Photography */}
                  <div className={`lg:col-span-6 relative aspect-[16/9] lg:aspect-auto lg:min-h-[420px] ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover object-center filter brightness-95"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:hidden" />
                    
                    {/* Number & Category Pill */}
                    <div className="absolute top-6 left-6 flex items-center gap-2">
                      <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#C5A46D]/40 text-[#C5A46D]">
                        {service.num}
                      </span>
                    </div>
                  </div>

                  {/* Content & Benefits */}
                  <div className={`lg:col-span-6 p-8 sm:p-10 md:p-12 flex flex-col justify-between ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#1D1D20] border border-[#C5A46D]/30 flex items-center justify-center text-[#C5A46D]">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="text-xs uppercase tracking-widest text-[#C5A46D] font-semibold">
                          Executive Transportation
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal mt-3">
                          {service.description}
                        </p>
                      </div>

                      {/* Key Benefits List */}
                      <div className="space-y-2.5 pt-2 border-t border-white/10">
                        <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#C5A46D]">
                          Key Service Benefits:
                        </h4>
                        <div className="space-y-2">
                          {service.benefits.map((benefit, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                              <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                              <span className="leading-snug">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Request a Quote CTA */}
                    <div className="pt-8">
                      <Link
                        to={`/booking?service=${encodeURIComponent(service.serviceParam)}`}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow"
                      >
                        <span>Request a Quote for {service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <NavigatorRateSheet />

      <FaqSection id="services-faq" eyebrow="Service questions" title="Services FAQ" faqs={FAQS.services} />
      <GoogleReviewsSection />

      {/* 4. Bottom Global CTA */}
      <section className="py-10 md:py-14 bg-[#151517] border-t border-[#242428] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Reserve Your Black Luxury SUV
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
            Reserve in advance, see your price before you confirm, and travel in a black luxury SUV with a professional chauffeur.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow w-full sm:w-auto"
            >
              <span>Book My Ride</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+19294037867"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs sm:text-sm tracking-wider transition-all w-full sm:w-auto"
            >
              <span>Call Now: (929) 403-7867</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
