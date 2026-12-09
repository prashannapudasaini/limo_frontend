import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import FleetShowcase from '../components/home/FleetShowcase';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AirportCoverage from '../components/home/AirportCoverage';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';

const HomePage = () => {
  return (
    <div className="relative overflow-x-hidden bg-[#0B0B0C] text-white">
      {/* 1. Hero (Black #0B0B0C) */}
      <HeroSection />

      {/* 2. Our Services (Creamy White #F7F4EE) */}
      <ServicesPreview />

      {/* 3. Our Fleet (Black #0B0B0C — 2025 Lincoln Navigator L & Escalade Stretch) */}
      <FleetShowcase />

      {/* 4. Why Choose Everest Executive (Creamy White #F7F4EE) */}
      <WhyChooseUs />

      {/* 5. Airport Transportation (Black #0B0B0C — 7 Northeast Airports & Corridors) */}
      <AirportCoverage />

      {/* 6. Google Reviews (Creamy White #F7F4EE, above Black Footer CTA) */}
      <GoogleReviewsSection />
    </div>
  );
};

export default HomePage;
