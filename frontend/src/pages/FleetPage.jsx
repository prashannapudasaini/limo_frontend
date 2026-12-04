import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Check, ArrowRight, ShieldCheck, Sparkles, Car, ChevronDown, ChevronUp } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import ChauffeurStandardsSection from '../components/common/ChauffeurStandardsSection';
import { getFleet } from '../services/api';

const fleetData = [
  {
    id: "navigator",
    name: "2025 Lincoln Navigator L",
    subtitle: "Black Luxury SUV",
    category: "SUV",
    passengers: 6,
    luggage: 6,
    exteriorImage: "/images/custom/fleet-suv.webp",
    cabinImage: "/images/custom/fleet-escalade-front.webp",
    image: "/images/custom/fleet-suv.webp",
    price_display: "$125/hr (3-Hour Minimum)",
    largeBags: 6,
    carryOns: 6,
    legroom: "Extended Wheelbase - Maximum Comfort",
    noiseLevel: "< 63 dB (Acoustic Cabin)",
    description: "Spacious. Stylish. Versatile. Our black Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you're traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise.",
    amenities: ["Extended Trunk Luggage Hold", "Executive Hotspot", "Ventilated Captain Chairs", "Bespoke Ambient Lighting"],
    features: [
      "Extended wheelbase with maximum luggage capacity",
      "Second-row heated & ventilated captain chairs",
      "Panoramic glass roof with power privacy blinds",
      "Intelligent all-wheel drive for all-weather traction",
      "Bespoke multi-color ambient interior illumination",
      "Ample space for 6 standard suitcases & carry-ons"
    ]
  }
];

const FleetPage = () => {
  const [fleetList, setFleetList] = useState(fleetData);
  const [activeViews, setActiveViews] = useState({
    navigator: 'exterior'
  });
  const [expandedSpecs, setExpandedSpecs] = useState({});

  useEffect(() => {
    getFleet()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const activeOnly = data.filter(v => v.is_active !== false);
          if (activeOnly.length > 0) {
            setFleetList(prev => prev.map(item => {
              const matched = activeOnly.find(d => d.name === item.name || d.id === item.id);
              return matched ? { ...item, ...matched } : item;
            }));
          }
        }
      })
      .catch(err => console.warn('Could not load dynamic fleet:', err));
  }, []);

  const toggleView = (id, view) => {
    setActiveViews(prev => ({ ...prev, [id]: view }));
  };

  const toggleSpecDrawer = (id) => {
    setExpandedSpecs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[#0B0B0C] text-white">
      {/* Hero */}
      <PageHero
        eyebrow="OUR VEHICLE"
        title="2025 Lincoln Navigator L"
        subtitle="Spacious. Stylish. Versatile. — Private luxury SUV transportation for up to 6 passengers."
        breadcrumb={[{ name: "Our Vehicle" }]}
        backgroundImage="/images/custom/fleet-escalade-front.webp"
      />

      {/* Fleet Introduction */}
      <section className="py-16 md:py-20 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
              OUR VEHICLE • 2025 LINCOLN NAVIGATOR L
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
              Spacious. Stylish. Versatile.
            </h2>
          </div>
        </div>
      </section>

      {/* Detailed Editorial Vehicle Showcase */}
      <div className="py-12 md:py-20 space-y-20 md:space-y-28">
        {fleetList.map((vehicle, index) => {
          const isEven = index % 2 === 0;
          const currentView = activeViews[vehicle.id] || 'exterior';
          const displayedImage = currentView === 'cabin'
            ? (vehicle.cabinImage || vehicle.image)
            : (vehicle.exteriorImage || vehicle.image);
          const isSpecOpen = !!expandedSpecs[vehicle.id];

          return (
            <section key={vehicle.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#151517] border border-[#242428] rounded-3xl overflow-hidden shadow-2xl hover:border-[#C5A46D]/40 transition-colors">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                  {/* Vehicle Photography with Interactive Exterior / Cabin Switcher */}
                  <div className={`lg:col-span-7 relative min-h-[380px] sm:min-h-[480px] ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <img
                      src={displayedImage}
                      alt={`${vehicle.name} - ${currentView === 'cabin' ? 'Interior Cabin' : 'Exterior View'}`}
                      className="w-full h-full object-cover object-center filter brightness-95 transition-all duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:hidden" />

                    {/* Category Pill Tag */}
                    <div className="absolute top-6 left-6">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#C5A46D]/40 text-[10px] uppercase tracking-wider font-semibold text-[#C5A46D]">
                        {vehicle.category}
                      </span>
                    </div>

                    {/* Interactive Exterior / Cabin Switcher Pill */}
                    <div className="absolute bottom-6 left-6 right-6 sm:right-auto flex items-center gap-1.5 bg-black/85 backdrop-blur-xl border border-white/20 p-1.5 rounded-full shadow-2xl">
                      <button
                        type="button"
                        onClick={() => toggleView(vehicle.id, 'exterior')}
                        className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase transition-all ${
                          currentView === 'exterior'
                            ? 'bg-[#C5A46D] text-[#0B0B0C] font-bold shadow-sm'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Exterior
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleView(vehicle.id, 'cabin')}
                        className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase transition-all ${
                          currentView === 'cabin'
                            ? 'bg-[#C5A46D] text-[#0B0B0C] font-bold shadow-sm'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Cabin Interior
                      </button>
                    </div>
                  </div>

                  {/* Specifications & Editorial Content */}
                  <div className={`lg:col-span-5 p-7 sm:p-10 md:p-12 flex flex-col justify-between ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="space-y-5">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-1">
                          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white">
                            {vehicle.name}
                          </h3>
                        </div>
                        <p className="text-xs text-[#C5A46D] font-medium">
                          {vehicle.subtitle}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                        {vehicle.description}
                      </p>

                      {/* Passenger & Luggage Specs Bar */}
                      <div className="flex items-center gap-5 py-3 border-y border-white/10 text-xs text-zinc-300">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#C5A46D]" />
                          <span><strong>{vehicle.passengers}</strong> Passengers</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-[#C5A46D]" />
                          <span><strong>{vehicle.luggage}</strong> Luggage</span>
                        </div>
                        {vehicle.price_display && (
                          <div className="ml-auto font-mono text-xs text-[#C5A46D] font-bold">
                            {vehicle.price_display}
                          </div>
                        )}
                      </div>

                      {/* Onboard Amenities Chips */}
                      {vehicle.amenities && (
                        <div className="flex flex-wrap gap-1.5">
                          {vehicle.amenities.map((amenity, aIdx) => (
                            <span
                              key={aIdx}
                              className="text-[10px] px-2.5 py-1 rounded-lg bg-[#1F1F26] border border-[#2D2D38] text-zinc-300"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Interactive Luggage & Cabin Comfort Drawer Toggle */}
                      <div className="bg-[#111114] border border-[#26262F] rounded-2xl p-3.5">
                        <button
                          type="button"
                          onClick={() => toggleSpecDrawer(vehicle.id)}
                          className="w-full flex items-center justify-between text-xs font-semibold text-[#C5A46D] hover:text-[#D5B982] transition-colors focus:outline-none"
                        >
                          <span className="flex items-center gap-2">
                            <Briefcase className="w-3.5 h-3.5" />
                            <span>Luggage Capacity & Comfort Visualizer</span>
                          </span>
                          {isSpecOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        {isSpecOpen && (
                          <div className="mt-3 pt-3 border-t border-[#22222A] space-y-2.5 text-xs text-zinc-300 animate-fade-in">
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Large Check-In Suitcases (32"):</span>
                              <span className="font-semibold text-white">
                                {Array(vehicle.largeBags || 6).fill('🧳').join(' ')} ({vehicle.largeBags || 6} max)
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Executive Carry-Ons (22"):</span>
                              <span className="font-semibold text-white">
                                {Array(vehicle.carryOns || 6).fill('💼').join(' ')} ({vehicle.carryOns || 6} max)
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Legroom Dimension:</span>
                              <span className="font-semibold text-white">{vehicle.legroom || "Extended Wheelbase - Maximum Comfort"}</span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Cabin Acoustic Isolation:</span>
                              <span className="font-semibold text-emerald-400">{vehicle.noiseLevel || "< 63 dB (Acoustic Cabin)"}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Standard In-Cabin Features */}
                      <div className="space-y-1.5 pt-1">
                        <h4 className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400">
                          Included In Every Charter:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-zinc-300">
                          {vehicle.features.slice(0, 4).map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5" />
                              <span className="leading-tight text-[11px]">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Preselected Booking CTA */}
                    <div className="pt-6 border-t border-[#26262F] mt-4 flex items-center justify-between gap-4">
                      <Link
                        to={`/booking?vehicle=${encodeURIComponent(vehicle.name)}`}
                        className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow active:scale-95"
                      >
                        <span>Reserve This Vehicle</span>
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

      {/* Pricing Information */}
      <section className="py-20 md:py-28 bg-[#151517] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
              Simple, Clear Pricing for Your Journey
            </h2>

            <div className="bg-[#1D1D20] border border-[#242428] rounded-2xl p-8 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-[#2A2A2E]">
                <span className="text-zinc-300">Hourly Rate</span>
                <span className="font-serif text-xl font-bold text-[#C5A46D]">$125 / hour</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-[#2A2A2E]">
                <span className="text-zinc-300">Minimum Reservation</span>
                <span className="font-serif text-xl font-bold text-white">3 hours ($375 minimum)</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-[#2A2A2E]">
                <span className="text-zinc-300">Additional Time</span>
                <span className="font-serif text-xl font-bold text-white">30-minute increments ($62.50 each)</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-[#2A2A2E]">
                <span className="text-zinc-300">Garage Travel Time</span>
                <span className="font-serif text-xl font-bold text-white">Charged per route (admin-entered)</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-[#2A2A2E]">
                <span className="text-zinc-300">Tolls & Parking</span>
                <span className="font-serif text-xl font-bold text-white">Additional if applicable</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-zinc-300">Driver Gratuity</span>
                <span className="font-serif text-xl font-bold text-white">Optional (post-trip, separate)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chauffeur Standards, Security & Discretion Section */}
      <ChauffeurStandardsSection />

      {/* Bottom CTA */}
      <section className="py-20 md:py-28 bg-[#151517] border-t border-[#242428] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Ready to Reserve Your 2025 Lincoln Navigator L?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
            Advance private reservations with transparent pricing. Serving Hershey, Harrisburg, Lancaster, Lebanon, and long-distance to PA, NY, NJ, MD & Washington D.C.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow"
            >
              <span>Book My Ride</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+19294037867"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/20 text-white font-medium text-xs sm:text-sm tracking-wider hover:bg-white/10 transition-all"
            >
              <span>Call: (929) 403-7867</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FleetPage;
