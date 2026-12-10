import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import FleetShowcase from '../components/home/FleetShowcase';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AirportCoverage from '../components/home/AirportCoverage';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import FaqSection from '../components/common/FaqSection';
import { FAQS } from '../data/faqs';

const TOWNS = ['Hershey', 'Harrisburg', 'Lancaster', 'Lebanon', 'Palmyra', 'Hummelstown', 'Elizabethtown', 'Annville'];

// Plain-language local introduction: tells customers (and Google) who we are and where we drive.
const LocalIntro = () => (
  <section className="py-8 md:py-12 bg-[#F7F4EE] text-[#121214] border-t border-[#E5DFD3]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
      <div className="lg:col-span-5">
        <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#9A7B48] block mb-2">Local limo service</span>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight">
          Limousine and private car service in Central Pennsylvania
        </h2>
        <div className="flex flex-wrap gap-2 mt-4">
          {TOWNS.map((t) => (
            <Link
              key={t}
              to="/service-areas"
              className="px-3 py-1.5 rounded-full border border-[#D9D1C2] bg-white text-xs text-zinc-700 hover:border-[#9A7B48] hover:text-[#121214] transition-colors"
            >
              {t}, PA
            </Link>
          ))}
        </div>
      </div>
      <div className="lg:col-span-7 space-y-3 text-sm sm:text-base text-zinc-700 leading-relaxed">
        <p>
          Everest Executive Limo LLC is a local chauffeur company based in Palmyra, PA. We offer private luxury SUV and limousine
          service for airport transfers, business travel, hotel pickups, weddings and special events across Hershey, Harrisburg,
          Lancaster and Lebanon.
        </p>
        <p>
          Every ride is booked in advance and driven by a professional chauffeur with over 10 years of experience. You ride alone
          with your group, in a clean black 2025 Lincoln Navigator L, and you see your price before you confirm.
        </p>
        <p>
          Need to go farther? We drive comfortable long-distance trips to New York City, New Jersey, Baltimore and Washington, D.C.,
          and to airports including{' '}
          <Link to="/airport-transportation" className="text-[#9A7B48] underline-offset-2 hover:underline">MDT, PHL, JFK, LGA, EWR, BWI and DCA</Link>.
        </p>
      </div>
    </div>
  </section>
);

const HomePage = () => (
  <div className="relative overflow-x-hidden bg-[#0B0B0C] text-white">
    <HeroSection />
    <ServicesPreview />
    <FleetShowcase />
    <WhyChooseUs />
    <AirportCoverage />
    <LocalIntro />
    <FaqSection id="home-faq" eyebrow="Good to know" title="Questions about our limo service" faqs={FAQS.home} />
    <GoogleReviewsSection />
  </div>
);

export default HomePage;
