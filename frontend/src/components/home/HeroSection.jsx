import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Car, Plane, Building2, Plus, Radio } from 'lucide-react';
import { getPage } from '../../services/api';
import HeroQuickBookingWidget from './HeroQuickBookingWidget';

const trustItems = [
  {
    icon: ShieldCheck,
    title: 'Professional Chauffeurs',
    subtitle: 'Courteous and experienced'
  },
  {
    icon: Car,
    title: 'Luxury Fleet',
    subtitle: 'Exceptional vehicles'
  },
  {
    icon: Plane,
    title: 'Airport Transfers',
    subtitle: 'Reliable and stress-free'
  },
  {
    icon: Building2,
    title: 'Business & Corporate',
    subtitle: 'Travel with confidence'
  }
];

const HeroSection = () => {
  const [heroData, setHeroData] = useState({
    eyebrow: 'PREMIUM CHAUFFEUR SERVICES',
    title: 'Arrive in Comfort.',
    highlight: 'Excellence.',
    description: 'Executive transportation designed for your time, comfort, and peace of mind. Exceptional service for corporate, personal, and airport travel.',
    primary_cta_text: 'Book a Ride',
    primary_cta_link: '/booking',
    secondary_cta_text: 'Explore Fleet',
    secondary_cta_link: '/fleet',
    background_image: '/images/custom/hero-jet-limo.webp'
  });

  useEffect(() => {
    getPage('home')
      .then(page => {
        if (page?.sections?.hero) {
          setHeroData(prev => ({
            ...prev,
            ...page.sections.hero
          }));
        }
      })
      .catch(err => console.warn('Could not load hero CMS data:', err));
  }, []);

  const handleScrollDown = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-6 overflow-hidden bg-[#0B0B0C] text-white"
      aria-label="Everest Executive Limousine - Premier Airport & Corporate Chauffeur Transportation"
    >
      {/* Background Photography: Jet & Chauffeur holding door with Gentle Ken Burns Motion (WebP Optimized) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <picture>
          <source srcSet="/images/custom/hero-jet-limo.webp" type="image/webp" />
          <img
            src={heroData.background_image || '/images/custom/hero-jet-limo.webp'}
            alt="Everest Executive Limousine - Private Jet Tarmac Chauffeur Service for MDT, PHL, JFK, EWR"
            className="w-full h-full object-cover object-[75%_center] lg:object-center filter brightness-[0.62] contrast-[1.12] animate-kenburns origin-center will-change-transform transform-gpu backface-hidden"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width="1920"
            height="1080"
          />
        </picture>
        {/* Cinematic gradients framing the typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/95 via-[#0B0B0C]/75 to-transparent w-full lg:w-[65%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-black/60" />
      </div>

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-10 lg:py-16">
        <div className="max-w-2xl text-left">
          {/* Live Dispatch & Flight Radar Operational Status Badge */}
          <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#C5A46D]/30 backdrop-blur-md shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-zinc-300">
              Live Dispatch Active • Real-Time Flight Radar
            </span>
          </div>

          {/* Eyebrow */}
          <div className="mb-3 block">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
              {heroData.eyebrow || 'PREMIUM CHAUFFEUR SERVICES'}
            </span>
          </div>

          {/* Main Headline with Ambient Gold Glow */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[4.75rem] font-normal tracking-tight text-white leading-[1.08] mb-5">
            {heroData.title || 'Arrive in Comfort.'}<br />
            Travel in{' '}
            <span className="relative inline-block">
              {/* Soft Ambient Gold Backlight Glow */}
              <span className="absolute -inset-6 bg-[#C5A46D]/25 blur-3xl rounded-full -z-10 animate-subtle-glow pointer-events-none" />
              <span className="italic text-[#C5A46D] font-serif">{heroData.highlight || 'Excellence.'}</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed max-w-xl mb-8 font-normal">
            {heroData.description || 'Executive transportation designed for your time, comfort, and peace of mind.'}
          </p>

          {/* Action Pill Buttons with Metallic Light Sheen */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={heroData.primary_cta_link || '/booking'}
              className="relative overflow-hidden group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-luxury-gold hover:shadow-luxury-glow active:scale-95"
            >
              {/* Metallic Light Sweep Sheen */}
              <span className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shimmer pointer-events-none" />
              
              <span className="relative z-10">{heroData.primary_cta_text || 'Request a Ride'}</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to={heroData.secondary_cta_link || '/fleet'}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-black/40 hover:bg-white/10 border border-white/20 hover:border-[#C5A46D]/50 text-white font-medium text-xs sm:text-sm tracking-wider transition-all duration-200 active:scale-95 backdrop-blur-md"
            >
              <span>{heroData.secondary_cta_text || 'Explore Our Fleet'}</span>
            </Link>
          </div>
        </div>

        {/* Live Fare Estimator & Quick Reservation Console */}
        <div className="mt-8 lg:mt-10">
          <HeroQuickBookingWidget />
        </div>
      </div>

      {/* Integrated Bottom Trust Bar & Scroll Indicator */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="border-t border-white/10 bg-black/40 backdrop-blur-md rounded-2xl p-4 sm:p-6 mb-4 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {trustItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="flex items-start gap-3 group">
                  <div className="text-[#C5A46D] mt-0.5 shrink-0 group-hover:scale-110 transition-transform">
                    <IconComp className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-white tracking-wide leading-tight group-hover:text-[#C5A46D] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll Indicator with Pulse */}
        <button
          onClick={handleScrollDown}
          className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-zinc-400 hover:text-[#C5A46D] transition-colors pb-2 cursor-pointer focus:outline-none group"
        >
          <Plus className="w-3.5 h-3.5 text-[#C5A46D] group-hover:rotate-90 transition-transform duration-300" />
          <span>SCROLL TO EXPLORE</span>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
