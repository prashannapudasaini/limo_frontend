import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Check, ArrowRight, ShieldCheck, Wifi, Sparkles, Car, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import ChauffeurStandardsSection from '../components/common/ChauffeurStandardsSection';
import { getFleet } from '../services/api';

const fleetData = [
  {
    id: "sedan",
    name: "Executive Luxury Sedan",
    subtitle: "Mercedes-Benz S-Class / BMW 7-Series",
    category: "Sedan",
    passengers: 3,
    luggage: 3,
    exteriorImage: "/images/custom/fleet-sedan.webp",
    cabinImage: "/images/custom/why-passenger.webp",
    image: "/images/custom/fleet-sedan.webp",
    price_display: "From $195 (All-Inclusive)",
    largeBags: 3,
    carryOns: 3,
    legroom: "42.5 in (First-Class Executive)",
    noiseLevel: "< 61 dB (Acoustic Glass)",
    description: "The gold standard of executive mobility. Engineered for corporate executives, solo travelers, and couples who require acoustic quietness, handcrafted leather seating, and seamless mobile connectivity for work or rest.",
    amenities: ["In-Cabin Wi-Fi 6", "Chilled Fiji® Water", "100W Fast USB-C Charging", "Privacy Blinds"],
    features: [
      "Acoustic noise-insulated double glazing",
      "Handcrafted Nappa leather reclining seating",
      "Individual dual-zone rear climate controls",
      "Complimentary high-speed in-cabin Wi-Fi",
      "Fast USB-C and 110V laptop power ports",
      "Chilled bottled spring water & executive amenities"
    ]
  },
  {
    id: "suv",
    name: "Executive Luxury SUV",
    subtitle: "Cadillac Escalade ESV / Lincoln Navigator L",
    category: "SUV",
    passengers: 6,
    luggage: 6,
    exteriorImage: "/images/custom/fleet-suv.webp",
    cabinImage: "/images/custom/fleet-escalade-front.webp",
    image: "/images/custom/fleet-suv.webp",
    price_display: "From $265 (All-Inclusive)",
    largeBags: 6,
    carryOns: 6,
    legroom: "44.0 in (ESV Long Wheelbase)",
    noiseLevel: "< 63 dB (Acoustic Cabin)",
    description: "Commanding road authority and opulent first-class comfort. Boasting an extended wheelbase for massive luggage capacity, captain recliners, and panoramic visibility for corporate delegations and airport transfers.",
    amenities: ["Extended Trunk Luggage Hold", "4G/5G Executive Hotspot", "Ventilated Captain Chairs", "Bespoke Ambient Lighting"],
    features: [
      "Extended wheelbase with maximum luggage capacity",
      "Second-row heated & ventilated captain chairs",
      "Panoramic glass roof with power privacy blinds",
      "Intelligent all-wheel drive for all-weather traction",
      "Bespoke multi-color ambient interior illumination",
      "Ample space for 6 standard suitcases & carry-ons"
    ]
  },
  {
    id: "sprinter",
    name: "Executive Jet Sprinter",
    subtitle: "Custom Executive Jet-Class Cabin (Up to 14 Passengers)",
    category: "Executive Van",
    passengers: 14,
    luggage: 12,
    exteriorImage: "/images/custom/service-chauffeur.webp",
    cabinImage: "/images/custom/service-corporate.webp",
    image: "/images/custom/service-chauffeur.webp",
    price_display: "From $395 (All-Inclusive)",
    largeBags: 12,
    carryOns: 14,
    legroom: "6'4\" Standing Room & Worktables",
    noiseLevel: "< 64 dB (Partition Isolated)",
    description: "A private jet cabin on wheels. Tailored for corporate board roadshows, executive delegations, and discerning group itineraries requiring full standing height, worktables, and unmatched luxury.",
    amenities: ["43\" 4K Smart Media Monitor", "Executive Laptop Worktables", "Partition Privacy Glass", "High-Capacity Power Strip"],
    features: [
      "Full 6'4\" standing headroom cabin",
      "Hand-stitched leather captain recliners",
      "Retractable executive worktables for laptops",
      "43-inch 4K Smart Media Monitor with HDMI presentation",
      "Substantial dedicated rear luggage hold",
      "Full privacy partition & enhanced acoustic isolation"
    ]
  },
  {
    id: "limo",
    name: "Executive Stretch Limousine",
    subtitle: "Lincoln Presidential Stretch (Up to 8-10 Passengers)",
    category: "Limousine",
    passengers: 10,
    luggage: 6,
    exteriorImage: "/images/custom/hero-jet-limo.webp",
    cabinImage: "/images/custom/service-events.webp",
    image: "/images/custom/hero-jet-limo.webp",
    price_display: "From $350 (All-Inclusive)",
    largeBags: 6,
    carryOns: 6,
    legroom: "Presidential J-Lounge",
    noiseLevel: "< 60 dB (Limousine Partition)",
    description: "Timeless elegance and celebratory prestige. Tailored for milestone galas, black-tie celebrations, weddings, and high-profile VIP arrivals where an unforgettable entrance is paramount.",
    amenities: ["Fiber-Optic Starlight Ceiling", "Chilled Champagne Console", "Surround Sound Audio", "Privacy Chauffeur Partition"],
    features: [
      "Custom J-lounge seating in fine stitched leather",
      "Chilled glassware console & executive beverage bar",
      "Fiber-optic starlight ceiling with ambient dimming",
      "Premium Bluetooth surround acoustic sound system",
      "Deep tinted security glass for complete passenger privacy",
      "Full chauffeur privacy partition"
    ]
  }
];

const FleetPage = () => {
  const [fleetList, setFleetList] = useState(fleetData);
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeViews, setActiveViews] = useState({
    sedan: 'exterior',
    suv: 'exterior',
    sprinter: 'exterior',
    limo: 'exterior'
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

  const filteredFleet = activeFilter === "All"
    ? fleetList
    : fleetList.filter(v => (v.category || '').toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <div className="bg-[#0B0B0C] text-white">
      {/* Hero */}
      <PageHero
        eyebrow="OUR FLEET"
        title="Travel in a Class of Its Own."
        subtitle="Discover the comfort and elegance of our executive transportation fleet."
        breadcrumb={[{ name: "Our Fleet" }]}
        backgroundImage="/images/custom/fleet-escalade-front.webp"
      />

      {/* Fleet Introduction & Filter */}
      <section className="py-16 md:py-20 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#242428]">
            <div className="max-w-xl">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
                LUXURY AUTOMOTIVE SHOWCASE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight">
                Curated Executive Vehicles
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Sedan", "SUV", "Executive Van", "Limousine"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all focus:outline-none ${
                    activeFilter === cat
                      ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold font-bold'
                      : 'bg-[#151517] text-zinc-400 hover:text-white border border-[#242428]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Editorial Vehicle Showcases */}
      <div className="py-12 md:py-20 space-y-20 md:space-y-28">
        {filteredFleet.map((vehicle, index) => {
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
                                {Array(vehicle.largeBags || 3).fill('🧳').join(' ')} ({vehicle.largeBags || 3} max)
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Executive Carry-Ons (22"):</span>
                              <span className="font-semibold text-white">
                                {Array(vehicle.carryOns || 3).fill('💼').join(' ')} ({vehicle.carryOns || 3} max)
                              </span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Legroom Dimension:</span>
                              <span className="font-semibold text-white">{vehicle.legroom || "42.5 in Executive"}</span>
                            </div>
                            <div className="flex items-center justify-between py-1">
                              <span className="text-zinc-400">Cabin Acoustic Isolation:</span>
                              <span className="font-semibold text-emerald-400">{vehicle.noiseLevel || "< 62 dB"}</span>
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
                        to={`/book-now?vehicle=${encodeURIComponent(vehicle.name)}`}
                        className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow active:scale-95"
                      >
                        <span>Reserve This {vehicle.category}</span>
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

      {/* Chauffeur Standards, Security & Discretion Section */}
      <ChauffeurStandardsSection />

      {/* Bottom CTA */}
      <section className="py-20 md:py-28 bg-[#151517] border-t border-[#242428] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Have a Bespoke Fleet Requirement?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
            For multi-vehicle VIP motorcades, executive roadshow logistics, or private aviation tarmac transfers, our 24/7 dispatch desk coordinates every detail.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-now"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow"
            >
              <span>Instant Online Booking</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+17175550199"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/20 text-white font-medium text-xs sm:text-sm tracking-wider hover:bg-white/10 transition-all"
            >
              <span>Call Dispatch: (717) 555-0199</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FleetPage;
