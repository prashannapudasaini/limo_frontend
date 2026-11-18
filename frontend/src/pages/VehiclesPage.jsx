import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Briefcase, Check, ArrowRight, ShieldCheck, Search, Filter, Sparkles, Car, Phone, Star, CheckCircle2, Scale } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import ChauffeurStandardsSection from '../components/common/ChauffeurStandardsSection';
import VehicleComparisonDrawer from '../components/vehicles/VehicleComparisonDrawer';

const VEHICLES_DATABASE = [
  {
    id: 'mercedes-s580',
    name: 'Mercedes-Benz S580 4MATIC',
    category: 'Executive Sedan',
    tagline: 'Flagship Luxury Chauffeur Sedan',
    passengers: 3,
    baggage: 3,
    priceFlat: 195,
    priceHourly: 115,
    priceDisplay: 'From $195 Flat • $115/hr',
    image: '/images/custom/fleet-sedan.webp',
    legroom: '42.5 in Executive Lounge',
    noiseLevel: '< 61 dB Acoustic Glass',
    amenities: ['In-Cabin Wi-Fi 6', 'Nappa Leather Recliners', 'Fiji® Water', 'Acoustic Glass'],
    seoKeywords: 'Mercedes-Benz S580 chauffeur, executive sedan airport transfer MDT PHL JFK',
    description: 'The pinnacle of executive ground travel. Acoustically isolated cabin with dual-zone climate controls, rear heated reclining seating, and dedicated high-speed mobile connectivity.'
  },
  {
    id: 'cadillac-escalade-esv',
    name: 'Cadillac Escalade ESV Platinum',
    category: 'Luxury SUV',
    tagline: 'Commanding Long-Wheelbase Executive SUV',
    passengers: 6,
    baggage: 6,
    priceFlat: 265,
    priceHourly: 145,
    priceDisplay: 'From $265 Flat • $145/hr',
    image: '/images/custom/fleet-escalade-front.webp',
    legroom: '44.0 in ESV Long Wheelbase',
    noiseLevel: '< 63 dB Acoustic Cabin',
    amenities: ['Extended Trunk Luggage Hold', 'Ventilated Captain Chairs', '110V Laptop Power', 'Privacy Tint'],
    seoKeywords: 'Cadillac Escalade ESV luxury SUV, airport limo service PA NY NJ, VIP delegation transport',
    description: 'Unrivaled road presence and generous cargo space. Extended wheelbase fits 6 full-size check-in bags plus carry-ons effortlessly while passengers recline in leather captain chairs.'
  },
  {
    id: 'lincoln-navigator-l',
    name: 'Lincoln Navigator L Reserve',
    category: 'Luxury SUV',
    tagline: 'Presidential Extended-Length SUV',
    passengers: 6,
    baggage: 6,
    priceFlat: 255,
    priceHourly: 140,
    priceDisplay: 'From $255 Flat • $140/hr',
    image: '/images/custom/fleet-suv.webp',
    legroom: '43.8 in Extended Cabin',
    noiseLevel: '< 62 dB Whisper Quiet',
    amenities: ['Perfect Position Seating', 'Revel Ultima Audio', 'Panoramic Vista Roof', 'Wi-Fi Hotspot'],
    seoKeywords: 'Lincoln Navigator L limousine, private airport chauffeur Harrisburg Philadelphia',
    description: 'Refined American craftsmanship. Features Whisper Quiet acoustic technology, multi-contour massaging seats, and class-leading cargo capacity for seamless airport logistics.'
  },
  {
    id: 'bmw-760i-xdrive',
    name: 'BMW 760i xDrive Executive',
    category: 'Executive Sedan',
    tagline: 'Precision German Engineering & Comfort',
    passengers: 3,
    baggage: 3,
    priceFlat: 195,
    priceHourly: 115,
    priceDisplay: 'From $195 Flat • $115/hr',
    image: '/images/custom/service-corporate.webp',
    legroom: '42.8 in Rear Executive Lounge',
    noiseLevel: '< 60 dB Dual Acoustic Panes',
    amenities: ['Executive Rear Lounge', 'Sky Lounge LED Roof', 'Bowers & Wilkins Sound', 'Fast USB-C'],
    seoKeywords: 'BMW 7 Series chauffeur service, corporate executive car service Pennsylvania',
    description: 'Dynamic elegance for corporate roadshows and executive arrivals. The spacious rear compartment provides executive lounge seating, rear touchscreen controls, and serene acoustic damping.'
  },
  {
    id: 'mercedes-sprinter-jet',
    name: 'Mercedes-Benz Sprinter Jet Van',
    category: 'Jet Sprinter / Van',
    tagline: 'Private Aviation Cabin on Wheels',
    passengers: 14,
    baggage: 14,
    priceFlat: 395,
    priceHourly: 225,
    priceDisplay: 'From $395 Flat • $225/hr',
    image: '/images/custom/service-chauffeur.webp',
    legroom: '6\'4" Standing Headroom',
    noiseLevel: '< 64 dB Partition Isolated',
    amenities: ['6\'4" Standing Height', '43" 4K Smart Media Monitor', 'Executive Worktables', 'Partition'],
    seoKeywords: 'Mercedes Sprinter jet van rental, luxury corporate van charter, board of directors shuttle',
    description: 'Tailored for corporate boards, executive delegations, and discerning VIP groups. Offers standing headroom, leather captain chairs, HDMI conference monitors, and a dedicated rear cargo bay.'
  },
  {
    id: 'lincoln-mkt-stretch',
    name: 'Lincoln MKT Presidential Stretch',
    category: 'Stretch Limousine',
    tagline: 'Timeless Prestigious Limousine',
    passengers: 10,
    baggage: 6,
    priceFlat: 350,
    priceHourly: 185,
    priceDisplay: 'From $350 Flat • $185/hr',
    image: '/images/custom/hero-jet-limo.webp',
    legroom: 'Presidential J-Lounge',
    noiseLevel: '< 60 dB Full Partition',
    amenities: ['Fiber-Optic Starlight Ceiling', 'Champagne Beverage Console', 'Full Privacy Partition', 'Surround Sound'],
    seoKeywords: 'Lincoln stretch limousine rental, wedding limo PA NY NJ, VIP gala celebration limousine',
    description: 'Unforgettable arrivals for black-tie galas, weddings, and executive milestone celebrations. Custom J-lounge leather seating, fiber-optic starlight ceiling, and deep privacy-tinted glass.'
  },
  {
    id: 'chevrolet-suburban-premier',
    name: 'Chevrolet Suburban Premier',
    category: 'Luxury SUV',
    tagline: 'High-Capacity Executive Workhorse',
    passengers: 7,
    baggage: 7,
    priceFlat: 235,
    priceHourly: 130,
    priceDisplay: 'From $235 Flat • $130/hr',
    image: '/images/custom/fleet-suv.webp',
    legroom: '42.0 in Extended Cabin',
    noiseLevel: '< 64 dB Acoustic Glass',
    amenities: ['Max Cargo Volume', 'Magnetic Ride Control', 'Tri-Zone Climate', 'Device Power Strip'],
    seoKeywords: 'Chevrolet Suburban executive chauffeur, private airport transport Harrisburg MDT',
    description: 'The preferred choice for corporate roadshow teams and multi-passenger airport departures. Delivers consistent ride smoothness, expansive third-row legroom, and cavernous trunk volume.'
  },
  {
    id: 'cadillac-ct6-luxury',
    name: 'Cadillac CT6 Twin-Turbo',
    category: 'Executive Sedan',
    tagline: 'Sleek Corporate Chauffeur Sedan',
    passengers: 3,
    baggage: 3,
    priceFlat: 185,
    priceHourly: 105,
    priceDisplay: 'From $185 Flat • $105/hr',
    image: '/images/custom/fleet-sedan.webp',
    legroom: '40.4 in Executive Rear',
    noiseLevel: '< 62 dB Bose Active Noise Cancel',
    amenities: ['Bose Panaray 34-Speaker Audio', 'Rear Sunshades', 'Quad-Zone Climate', 'Pure Leather'],
    seoKeywords: 'Cadillac CT6 corporate car service, executive chauffeur Pennsylvania New York',
    description: 'Understated luxury with modern technological appointments. Ideal for single business travelers traveling between Harrisburg, Philadelphia, New York City, and Washington D.C.'
  },
  {
    id: 'gmc-yukon-denali-xl',
    name: 'GMC Yukon Denali XL Ultimate',
    category: 'Luxury SUV',
    tagline: 'Opulent High-Profile Passenger SUV',
    passengers: 6,
    baggage: 6,
    priceFlat: 245,
    priceHourly: 135,
    priceDisplay: 'From $245 Flat • $135/hr',
    image: '/images/custom/fleet-escalade-front.webp',
    legroom: '43.5 in High-Roof Executive',
    noiseLevel: '< 63 dB QuietTuning Tech',
    amenities: ['Alpine Umber Leather', 'Dual Rear Touchscreens', 'Air Ride Adaptive Suspension', 'Wi-Fi 6'],
    seoKeywords: 'GMC Yukon Denali XL limousine service, luxury airport SUV transfer EWR JFK PHL',
    description: 'First-class luxury with commanding capability. Hand-stitched full-grain leather, power-folding captain chairs, and an extended chassis that guarantees zero luggage compromises.'
  },
  {
    id: 'mercedes-metris-vip',
    name: 'Mercedes-Benz Metris VIP Shuttle',
    category: 'Jet Sprinter / Van',
    tagline: 'Compact Executive Group Transporter',
    passengers: 7,
    baggage: 7,
    priceFlat: 285,
    priceHourly: 165,
    priceDisplay: 'From $285 Flat • $165/hr',
    image: '/images/custom/service-chauffeur.webp',
    legroom: 'Conference Face-to-Face Cabin',
    noiseLevel: '< 64 dB Luxury Passenger Van',
    amenities: ['Conference-Style Seating', 'Dual Electric Sliding Doors', 'Dedicated Luggage Bay', 'Wi-Fi'],
    seoKeywords: 'Mercedes Metris executive shuttle, FBO private aviation tarmac van, small group chauffeur',
    description: 'The agile executive group solution. Easily navigates crowded airport terminals and private aviation hangars with conference-style face-to-face leather seating.'
  },
  {
    id: 'chrysler-300-stretch',
    name: 'Chrysler 300 Super-Stretch',
    category: 'Stretch Limousine',
    tagline: 'Bold Modern Milestone Limousine',
    passengers: 12,
    baggage: 8,
    priceFlat: 375,
    priceHourly: 195,
    priceDisplay: 'From $375 Flat • $195/hr',
    image: '/images/custom/service-events.webp',
    legroom: '12-Passenger Extended Lounge',
    noiseLevel: '< 61 dB Privacy Partition',
    amenities: ['Color-Changing Neon Lights', 'Mirrored Starlight Ceiling', 'High-Output Subwoofers', 'Bar Console'],
    seoKeywords: 'Chrysler 300 stretch limousine rental, prom and wedding limo PA NY NJ, VIP party limousine',
    description: 'Sophisticated exterior lines with a celebratory interior lounge. Built for larger milestone parties, wedding entourages, and high-profile entertainment arrivals.'
  },
  {
    id: 'executive-mini-coach',
    name: 'Executive Luxury Mini Coach',
    category: 'Executive Coach',
    tagline: 'First-Class Executive Group Shuttle',
    passengers: 24,
    baggage: 24,
    priceFlat: 550,
    priceHourly: 275,
    priceDisplay: 'From $550 Flat • $275/hr',
    image: '/images/custom/airport-tarmac.webp',
    legroom: 'First-Class Coach Pitch (38 in)',
    noiseLevel: '< 65 dB Commercial Tour Grade',
    amenities: ['High-Back Leather Recliners', 'Overhead Parcel Racks', 'PA Sound System', 'Underfloor Cargo Hold'],
    seoKeywords: 'Executive mini coach rental, corporate event shuttle transportation Mid-Atlantic, delegation bus',
    description: 'The ultimate group mobility asset for corporate conferences, university symposiums, airport tarmac transfers, and large delegation charters with massive luggage requirements.'
  }
];

const CATEGORIES = [
  'All Vehicles',
  'Executive Sedan',
  'Luxury SUV',
  'Stretch Limousine',
  'Jet Sprinter / Van',
  'Executive Coach'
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
        "Explore Everest Executive Limousine's luxury fleet of 12+ premium vehicles. Featuring Mercedes-Benz S-Class, Cadillac Escalade ESV, jet sprinters, and stretch limos with transparent pricing, passenger capacity, and instant online booking."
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
        "name": "Everest Executive Limousine Vehicles",
        "image": "https://everestexecutivelimo.com/images/custom/hero-jet-limo.webp",
        "description": "Executive chauffeur transportation, airport transfers, Cadillac Escalade ESV, and Mercedes-Benz S-Class rentals in PA, NY, NJ, and Washington D.C.",
        "telephone": "+1-717-555-0199",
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
    navigate(`/book-now?vehicle=${encodeURIComponent(vehicle.name)}&service=Executive%20Transportation`);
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
        eyebrow="EXECUTIVE LUXURY VEHICLES"
        title="Curated Chauffeur Fleet."
        subtitle="Explore our fleet of immaculate sedans, long-wheelbase SUVs, jet sprinters, and presidential stretch limousines. Transparent flat rates, verified passenger & baggage capacities, and instant online reservations."
        breadcrumb={[{ name: "Vehicles" }]}
        backgroundImage="/images/custom/fleet-escalade-front.webp"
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

      {/* 6. On-Page SEO Comprehensive Ground Transportation Guide & FAQs */}
      <section className="py-16 md:py-24 bg-[#0E0E12] border-t border-[#202026] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">
              EXECUTIVE GROUND TRANSPORTATION GUIDE & REVIEWS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-4">
              How to Choose the Right Chauffeur Vehicle for Your Journey
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              At Everest Executive Limousine, our fleet is meticulously maintained and inspected daily. Whether coordinating an individual airport transfer to Philadelphia International Airport (PHL) or John F. Kennedy International Airport (JFK), or orchestrating multi-car motorcades for corporate roadshows across Pennsylvania, New York, New Jersey, and Washington D.C., our luxury vehicles provide uncompromising safety, acoustic quietness, and executive discretion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#141418] border border-[#26262E] rounded-2xl p-6 space-y-3">
              <h3 className="font-serif text-lg text-white font-medium">
                Executive Sedans for Solo & Executive Travel
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Our <strong>Mercedes-Benz S580</strong> and <strong>BMW 760i</strong> sedans accommodate up to 3 passengers with 3 pieces of luggage. Equipped with rear executive recliner controls, acoustic double-pane glass, and dedicated Wi-Fi, they are ideal for financial roadshows and fast airport connections.
              </p>
            </div>

            <div className="bg-[#141418] border border-[#26262E] rounded-2xl p-6 space-y-3">
              <h3 className="font-serif text-lg text-white font-medium">
                Luxury SUVs for Families & Business Delegations
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Featuring the <strong>Cadillac Escalade ESV Platinum</strong> and <strong>Lincoln Navigator L</strong>, our extended SUVs comfortably seat up to 6 passengers with 6 large check-in bags. Extended wheelbases guarantee ample legroom and generous cargo holds for winter travel and international flights.
              </p>
            </div>

            <div className="bg-[#141418] border border-[#26262E] rounded-2xl p-6 space-y-3">
              <h3 className="font-serif text-lg text-white font-medium">
                Jet Sprinters & Stretch Limousines for VIP Events
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                For corporate board summits, galas, and weddings, our <strong>Mercedes-Benz Sprinter Jet Vans</strong> (up to 14 passengers) and <strong>Lincoln Presidential Stretch Limousines</strong> (up to 10 passengers) deliver standing headroom, presentation monitors, and customized hospitality bars.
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
            Select your preferred executive vehicle and reserve your transfer online in under two minutes with guaranteed flat rates.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/book-now"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C5A46D] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider hover:bg-[#D5B982] transition-all shadow-luxury-gold"
            >
              <span>Instant Online Reservation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="tel:+17175550199"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/20 text-white font-medium text-xs tracking-wider hover:bg-white/10 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>24/7 Dispatch: (717) 555-0199</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VehiclesPage;
