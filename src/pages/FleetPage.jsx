import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Check, ArrowRight, ShieldCheck, Wifi, Sparkles, Car } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import { getFleet } from '../services/api';

const fleetData = [
  {
    id: "sedan",
    name: "Executive Luxury Sedan",
    subtitle: "Mercedes-Benz S-Class / Cadillac CT6",
    category: "Sedan",
    passengers: 3,
    luggage: 3,
    image: "/images/custom/fleet-sedan.jpg",
    description: "The gold standard of executive mobility. Engineered for corporate executives, solo travelers, and couples who require acoustic quietness, handcrafted leather seating, and seamless mobile connectivity for work or rest.",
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
    image: "/images/custom/fleet-suv.jpg",
    description: "Commanding road authority and opulent first-class comfort. Boasting an extended wheelbase for massive luggage capacity, captain recliners, and panoramic visibility for corporate delegations and airport transfers.",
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
    image: "/images/custom/service-chauffeur.jpg",
    description: "A private jet cabin on wheels. Tailored for corporate board roadshows, executive delegations, and discerning group itineraries requiring full standing height, worktables, and unmatched luxury.",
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
    image: "/images/custom/hero-jet-limo.jpg",
    description: "Timeless elegance and celebratory prestige. Tailored for milestone galas, black-tie celebrations, weddings, and high-profile VIP arrivals where an unforgettable entrance is paramount.",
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

  useEffect(() => {
    getFleet()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const activeOnly = data.filter(v => v.is_active !== false);
          if (activeOnly.length > 0) {
            setFleetList(activeOnly);
          }
        }
      })
      .catch(err => console.warn('Could not load dynamic fleet:', err));
  }, []);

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
        backgroundImage="/images/custom/fleet-escalade-front.jpg"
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
                      ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold'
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
          return (
            <section key={vehicle.id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-[#151517] border border-[#242428] rounded-3xl overflow-hidden shadow-2xl hover:border-[#C5A46D]/40 transition-colors">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                  {/* Vehicle Hero Photography */}
                  <div className={`lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover object-center filter brightness-95"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent lg:hidden" />
                    <div className="absolute top-6 left-6">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#C5A46D]/40 text-[10px] uppercase tracking-wider font-semibold text-[#C5A46D]">
                        {vehicle.category}
                      </span>
                    </div>
                  </div>

                  {/* Specifications & Editorial Content */}
                  <div className={`lg:col-span-5 p-8 sm:p-10 md:p-12 flex flex-col justify-between ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white">
                          {vehicle.name}
                        </h3>
                        <p className="text-xs text-[#C5A46D] font-medium mt-1">
                          {vehicle.subtitle}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                        {vehicle.description}
                      </p>

                      {/* Passenger & Luggage Specs */}
                      <div className="flex items-center gap-6 py-4 border-y border-white/10 text-xs text-zinc-300">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#C5A46D]" />
                          <span><strong>{vehicle.passengers}</strong> Passengers</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-[#C5A46D]" />
                          <span><strong>{vehicle.luggage}</strong> Luggage</span>
                        </div>
                      </div>

                      {/* Interior Features */}
                      <div className="space-y-2">
                        <h4 className="text-[11px] uppercase tracking-wider font-semibold text-[#C5A46D]">
                          In-Cabin Amenities:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300">
                          {vehicle.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5" />
                              <span className="leading-tight">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Preselected Booking CTA */}
                    <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {vehicle.price_display && (
                        <div className="font-mono text-xs text-[#C5A46D] font-semibold">
                          Starting at: {vehicle.price_display}
                        </div>
                      )}
                      <Link
                        to={`/book-now?vehicle=${encodeURIComponent(vehicle.name)}`}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow"
                      >
                        <span>Request This Vehicle</span>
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

      {/* Bottom CTA */}
      <section className="py-20 md:py-28 bg-[#151517] border-t border-[#242428] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-4 tracking-tight">
            Have a Specific Vehicle Requirement?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
            For specialized delegation motorcades or multiple vehicles, our dispatch team will tailor an arrangement for your exact group size.
          </p>
          <Link
            to="/book-now"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold hover:shadow-luxury-glow"
          >
            <span>Book Your Ride</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FleetPage;
