import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Briefcase, Check, ArrowRight, ShieldCheck, Search, Filter, Sparkles, Car, Phone, Star, CheckCircle2, Scale } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import ChauffeurStandardsSection from '../components/common/ChauffeurStandardsSection';
import VehicleComparisonDrawer from '../components/vehicles/VehicleComparisonDrawer';

const VEHICLES_DATABASE = [
  {
    id: 'lincoln-navigator-l',
    name: '2025 Lincoln Navigator L',
    category: 'Luxury SUV',
    tagline: 'Spacious. Stylish. Versatile.',
    passengers: 6,
    baggage: 6,
    priceFlat: 250,
    priceHourly: 125,
    priceDisplay: '$125/hr • From $250 Airport Transfer',
    image: '/images/custom/fleet-suv.webp',
    legroom: '43.8 in Extended Luxury Cabin',
    noiseLevel: '< 62 dB Whisper Quiet',
    amenities: ['Up to 6 Passengers', 'Extended Luggage Hold', 'Tri-Zone Climate Control', 'Privacy Glass'],
    seoKeywords: '2025 Lincoln Navigator L, black luxury SUV Hershey Harrisburg Lancaster Lebanon MDT PHL JFK',
    description: 'Our black 2025 Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you’re traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise.'
  }
];

const CATEGORIES = [
  'All Vehicles',
  'Luxury SUV'
];

const VehiclesPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All Vehicles');
  const [searchQuery, setSearchQuery] = useState('');
  const [paxFilter, setPaxFilter] = useState('any'); // 'any', '3', '6', '10+'
  const [selectedForComparison, setSelectedForComparison] = useState([]);
  const [isCompareDrawerOpen, setIsCompareDrawerOpen] = useState(false);

  // On-Page SEO: Title, Meta Description & JSON-LD Structured Data Schema
  useEffect(() => {
    document.title = "Executive Vehicles & Chauffeur Fleet | Everest Executive Limousine";
    
    // Inject Meta Description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Travel in our black 2025 Lincoln Navigator L with Everest Executive Limo LLC. Spacious comfort for up to 6 passengers across Hershey, Harrisburg, Lancaster, Lebanon, and airports MDT, PHL, JFK, LGA, EWR, BWI, DCA."
      );
    }

    // Inject JSON-LD Schema
    const scriptId = 'vehicles-jsonld-schema';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AutoRental",
        "name": "Everest Executive Limo LLC — 2025 Lincoln Navigator L",
        "image": "https://everestexecutivelimo.com/images/custom/fleet-suv.webp",
        "description": "Private black 2025 Lincoln Navigator L luxury SUV transportation for up to 6 passengers in PA, NY, NJ, MD, and Washington D.C.",
        "telephone": "+1-929-403-7867",
        "priceRange": "$$$$",
        "areaServed": ["Pennsylvania", "New York", "New Jersey", "Washington D.C."],
        "makesOffer": VEHICLES_DATABASE.map(veh => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": veh.name,
            "category": veh.category,
            "description": veh.description
          },
          "price": veh.priceFlat,
          "priceCurrency": "USD"
        }))
      });
      document.head.appendChild(script);
    }

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, []);

  // Filter vehicles
  const filteredVehicles = VEHICLES_DATABASE.filter((veh) => {
    const matchesCategory =
      selectedCategory === 'All Vehicles' ||
      veh.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesSearch =
      veh.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      veh.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      veh.seoKeywords.toLowerCase().includes(searchQuery.toLowerCase()) ||
      veh.description.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesPax = true;
    if (paxFilter === '3') matchesPax = veh.passengers <= 3;
    else if (paxFilter === '6') matchesPax = veh.passengers >= 4 && veh.passengers <= 7;
    else if (paxFilter === '10+') matchesPax = veh.passengers >= 8;

    return matchesCategory && matchesSearch && matchesPax;
  });

  const handleSelectVehicle = (vehicle) => {
    navigate(`/booking?vehicle=${encodeURIComponent(vehicle.name)}&service=Executive%20Transportation`);
  };

  const toggleComparison = (vehicle, e) => {
    e.stopPropagation();
    setSelectedForComparison((prev) => {
      const exists = prev.find((v) => v.id === vehicle.id);
      if (exists) {
        return prev.filter((v) => v.id !== vehicle.id);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 executive vehicles at a time.");
        return prev;
      }
      return [...prev, vehicle];
    });
  };

  return (
    <div className="bg-[#0B0B0C] bg-aurora-glow text-white min-h-screen relative">
      {/* 1. On-Page SEO Hero */}
      <PageHero
        eyebrow="2025 LINCOLN NAVIGATOR L • BLACK LUXURY SUV"
        title="Spacious. Stylish. Versatile."
        subtitle="Our black 2025 Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you’re traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise."
        breadcrumb={[{ name: "Fleet" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      {/* 2. Search, Filter & Live Counter Strip */}
      <section className="py-8 sm:py-12 bg-[#121215]/95 border-b border-[#24242C] sticky top-16 z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold font-bold'
                      : 'bg-[#18181E] text-zinc-400 hover:text-white border border-[#272732]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search & Capacity Filter Controls */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#C5A46D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search model or keyword..."
                  className="w-full bg-[#18181E] border border-[#272732] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#C5A46D]"
                />
              </div>

              <select
                value={paxFilter}
                onChange={(e) => setPaxFilter(e.target.value)}
                className="bg-[#18181E] border border-[#272732] rounded-xl px-2.5 py-2 text-xs text-zinc-300 focus:outline-none focus:border-[#C5A46D]"
              >
                <option value="any">All Capacities</option>
                <option value="3">1–3 Passengers</option>
                <option value="6">4–7 Passengers</option>
                <option value="10+">8+ Passengers</option>
              </select>
            </div>
          </div>

          {/* Active Results Summary & Comparison Prompt */}
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-3 border-t border-[#202028] mt-3">
            <span>
              Showing <strong className="text-white">{filteredVehicles.length}</strong> available executive vehicles
            </span>
            <div className="flex items-center gap-4">
              {selectedForComparison.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsCompareDrawerOpen(true)}
                  className="text-xs font-bold text-[#C5A46D] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Compare ({selectedForComparison.length}) Vehicles Side-by-Side &rarr;</span>
                </button>
              )}
              <span className="text-[#C5A46D] font-medium hidden sm:inline">
                ✓ Guaranteed Flat Rates • Zero Surge • All Tolls & Chauffeur Included
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 12-Vehicle Grid: 4 per row on Desktop, 3 per row on Mobile (GPU Accelerated) */}
      <section className="py-10 sm:py-16 bg-[#0B0B0C] relative z-10 content-visibility-auto">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          
          {/* Exact Required Grid: grid-cols-3 on mobile, lg:grid-cols-4 on desktop */}
          <div className="grid grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
            {filteredVehicles.map((vehicle) => {
              const isCompared = selectedForComparison.some((v) => v.id === vehicle.id);

              return (
                <article
                  key={vehicle.id}
                  className="bg-[#141418] border border-[#24242C] rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden flex flex-col justify-between hover:border-[#C5A46D]/60 hover-luxury-glow transition-all duration-300 shadow-xl group hover:shadow-[0_12px_30px_rgba(197,164,109,0.15)] gpu-accelerate"
                >
                  <div>
                    {/* Vehicle Image Container */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-black/60">
                      <img
                        src={vehicle.image}
                        alt={`${vehicle.name} executive chauffeur vehicle - Everest Executive Limousine`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                        loading="lazy"
                        decoding="async"
                        width="360"
                        height="248"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent opacity-85" />
                      
                      {/* Category Pill Tag */}
                      <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                        <span className="px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-full bg-black/80 backdrop-blur-md border border-[#C5A46D]/40 text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold text-[#C5A46D] block">
                          {vehicle.category}
                        </span>
                      </div>

                      {/* Price Pill Tag */}
                      <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3">
                        <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg bg-black/90 backdrop-blur-md border border-[#C5A46D]/30 font-mono text-[9px] sm:text-xs font-bold text-white shadow-sm">
                          ${vehicle.priceFlat}+
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-2 sm:p-4 lg:p-5 space-y-1.5 sm:space-y-3">
                      {/* Title & Tagline */}
                      <div>
                        <h3 className="font-serif text-[11px] sm:text-sm lg:text-base font-semibold text-white group-hover:text-[#C5A46D] transition-colors leading-tight line-clamp-1">
                          {vehicle.name}
                        </h3>
                        <p className="text-[9px] sm:text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                          {vehicle.tagline}
                        </p>
                      </div>

                      {/* Passenger & Baggage Specs */}
                      <div className="flex items-center justify-between py-1.5 sm:py-2.5 border-y border-[#26262F] text-[9px] sm:text-xs text-zinc-300">
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A46D] shrink-0" />
                          <span><strong className="text-white">{vehicle.passengers}</strong> <span className="hidden sm:inline">Pax</span></span>
                        </div>
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C5A46D] shrink-0" />
                          <span><strong className="text-white">{vehicle.baggage}</strong> <span className="hidden sm:inline">Bags</span></span>
                        </div>
                      </div>

                      {/* Pricing Detail */}
                      <div className="hidden sm:block">
                        <div className="text-[11px] font-semibold text-[#C5A46D]">
                          {vehicle.priceDisplay}
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-0.5 line-clamp-1">
                          Includes Flight Tracking & Tolls
                        </p>
                      </div>

                      {/* Amenities (Desktop only to prevent mobile clutter) */}
                      <div className="hidden lg:flex flex-wrap gap-1 pt-1">
                        {vehicle.amenities.slice(0, 2).map((item, idx) => (
                          <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-[#1C1C24] text-zinc-400 border border-[#2B2B36]">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dual Action: Choose Vehicle + Side-by-Side Compare */}
                  <div className="p-2 sm:p-4 lg:p-5 pt-0 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => handleSelectVehicle(vehicle)}
                      className="w-full relative overflow-hidden py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-[9px] sm:text-xs uppercase tracking-wider transition-all duration-200 shadow-luxury-gold hover:shadow-luxury-glow flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
                    >
                      <span className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shimmer pointer-events-none" />
                      <span className="relative z-10">Choose</span>
                      <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 hidden sm:inline relative z-10" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => toggleComparison(vehicle, e)}
                      className={`w-full py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[8px] sm:text-[11px] font-semibold border transition-all ${
                        isCompared
                          ? 'bg-[#C5A46D]/20 border-[#C5A46D] text-[#C5A46D]'
                          : 'bg-[#18181E] border-[#2A2A36] text-zinc-400 hover:text-white hover:border-zinc-500'
                      }`}
                    >
                      {isCompared ? '✓ Added' : '+ Compare'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Empty Search Fallback */}
          {filteredVehicles.length === 0 && (
            <div className="text-center py-16 bg-[#141418] border border-[#26262F] rounded-3xl max-w-xl mx-auto p-8">
              <Car className="w-10 h-10 text-[#C5A46D] mx-auto mb-3 opacity-60" />
              <h3 className="font-serif text-xl text-white mb-2">No Matching Vehicles Found</h3>
              <p className="text-xs text-zinc-400 mb-6">
                Try clearing your search query or adjusting your passenger filters.
              </p>
              <button
                onClick={() => { setSelectedCategory('All Vehicles'); setSearchQuery(''); setPaxFilter('any'); }}
                className="px-6 py-2.5 rounded-xl bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Side-by-Side Vehicle Comparison Drawer Component */}
      <VehicleComparisonDrawer
        selectedVehicles={selectedForComparison}
        onRemoveVehicle={(id) => setSelectedForComparison(prev => prev.filter(v => v.id !== id))}
        onClearAll={() => setSelectedForComparison([])}
        isOpen={isCompareDrawerOpen}
        onClose={() => setIsCompareDrawerOpen(!isCompareDrawerOpen)}
      />

      {/* 5. Chauffeur Standards & Discretion Protocol Section */}
      <ChauffeurStandardsSection />

      {/* 6. 2025 Lincoln Navigator L Rate & Executive Standards */}
      <section className="py-16 md:py-24 bg-[#0E0E12] border-t border-[#202026] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Rate & Policy Card */}
            <div className="lg:col-span-5 bg-[#141418] border border-[#C5A46D]/50 rounded-3xl p-8 space-y-5 shadow-2xl">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C5A46D] block mb-1">
                  2025 LINCOLN NAVIGATOR L
                </span>
                <h2 className="font-serif text-3xl text-white">
                  Rate: $125 per hour
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Up to 6 passengers &bull; Advance private reservations
                </p>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 border-t border-[#24242C] pt-4">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>A 3-hour minimum reservation applies.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Additional hours are billed in 30-minute increments.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Travel time to and from the garage is charged.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Driver gratuity is always optional and collected separately after your trip.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Tolls, parking, and applicable fees are not included.</span>
                </li>
              </ul>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Book My Ride</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Executive Messaging */}
            <div className="lg:col-span-7 bg-[#141418] border border-[#26262E] rounded-3xl p-8 sm:p-10 space-y-5">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block">
                LUXURY GROUND TRANSPORTATION FOR PROFESSIONALS
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-tight">
                Executive transportation designed for efficiency, privacy, and professionalism.
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Your business schedule demands more than just a ride — it requires dependable, discreet, and detail-oriented service. Everest Executive Limo LLC provides refined transportation for corporate meetings, conferences, business travel, and airport transfers.
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Whether you’re welcoming a business client, traveling to an important meeting, or preparing for a high-stakes presentation, our professional chauffeur service and luxury 2025 Lincoln Navigator L help you arrive comfortably and on time.
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                With personalized service, attention to detail, and a commitment to punctuality, Everest Executive Limo LLC delivers a seamless, professional travel experience across Hershey, Harrisburg, Lancaster, Lebanon, and airports MDT, PHL, JFK, LGA, EWR, BWI, and DCA.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 7. Bottom Reservation Banner */}
      <section className="py-16 md:py-20 bg-[#151518] border-t border-[#24242C] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-3">
            Ready to Experience First-Class Chauffeur Service?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto mb-6">
            Reserve our black 2025 Lincoln Navigator L online in minutes with transparent pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold"
            >
              <span>Book My Ride</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="tel:+19294037867"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/20 text-white font-medium text-xs tracking-wider hover:bg-white/10 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>Call Now: (929) 403-7867</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VehiclesPage;
