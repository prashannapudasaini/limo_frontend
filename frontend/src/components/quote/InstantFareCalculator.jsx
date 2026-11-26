import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plane, Navigation, Clock, Calendar, Car, ArrowRight, 
  ShieldCheck, CheckCircle2, Sparkles, MapPin, DollarSign,
  AlertCircle, Check, RefreshCw
} from 'lucide-react';
import { calculateInstantQuote } from '../../services/api';

const AIRPORTS = [
  { code: 'MDT', name: 'Harrisburg International (MDT)', rate: 195, time: '35m', dist: '18 mi' },
  { code: 'PHL', name: 'Philadelphia International (PHL)', rate: 295, time: '1h 45m', dist: '98 mi' },
  { code: 'JFK', name: 'New York JFK International (JFK)', rate: 495, time: '3h 15m', dist: '185 mi' },
  { code: 'EWR', name: 'Newark Liberty International (EWR)', rate: 425, time: '2h 30m', dist: '148 mi' },
  { code: 'LGA', name: 'LaGuardia Airport (LGA)', rate: 475, time: '3h 10m', dist: '178 mi' },
  { code: 'BWI', name: 'Baltimore/Washington Intl (BWI)', rate: 285, time: '1h 35m', dist: '88 mi' },
  { code: 'IAD', name: 'Washington Dulles International (IAD)', rate: 350, time: '2h 10m', dist: '120 mi' }
];

const VEHICLE_TIERS = [
  { 
    id: 'sedan', 
    name: 'Executive Luxury Sedan', 
    description: 'Mercedes-Benz S-Class / Lincoln Continental',
    capacity: 'Up to 3 Passengers',
    luggage: '3 Pieces',
    multiplier: 1.0,
    hourlyRate: 115,
    popular: true
  },
  { 
    id: 'suv', 
    name: 'Luxury SUV (Cadillac Escalade ESV)', 
    description: 'Extended Wheelbase VIP Staging',
    capacity: 'Up to 6 Passengers',
    luggage: '6 Pieces',
    multiplier: 1.35,
    hourlyRate: 145,
    popular: true
  },
  { 
    id: 'sprinter', 
    name: 'Executive Jet Sprinter', 
    description: 'First-Class Captain Chairs • Standing Cabin',
    capacity: 'Up to 14 Passengers',
    luggage: '12 Pieces',
    multiplier: 2.1,
    hourlyRate: 225,
    popular: false
  }
];

const InstantFareCalculator = ({ onRateSelected }) => {
  const navigate = useNavigate();

  const [serviceType, setServiceType] = useState('airport'); // 'airport' | 'point_to_point' | 'hourly'
  const [selectedAirport, setSelectedAirport] = useState(AIRPORTS[0]);
  const [pickupCity, setPickupCity] = useState('Harrisburg, PA / Hershey Area');
  const [destinationCity, setDestinationCity] = useState('Philadelphia City Center');
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_TIERS[0]);
  const [tripType, setTripType] = useState('one_way'); // 'one_way' | 'round_trip'
  const [hourlyHours, setHourlyHours] = useState(4);
  const [quoteResult, setQuoteResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Live Instant Calculation
  const recalculateQuote = async () => {
    setLoading(true);
    try {
      const payload = {
        service_type: serviceType === 'airport' ? 'Airport Transportation' : serviceType === 'hourly' ? 'Private Hourly Chauffeur' : 'Corporate Transportation',
        pickup_location: serviceType === 'airport' ? pickupCity : pickupCity,
        dropoff_location: serviceType === 'airport' ? selectedAirport.name : destinationCity,
        airport_code: serviceType === 'airport' ? selectedAirport.code : null,
        vehicle_type: selectedVehicle.id,
        trip_type: tripType,
        duration_hours: hourlyHours
      };
      const res = await calculateInstantQuote(payload);
      setQuoteResult(res);
    } catch {
      // Fallback local instant math
      let base = serviceType === 'airport' ? selectedAirport.rate : 220;
      let total = Math.round(base * selectedVehicle.multiplier);
      if (tripType === 'round_trip') {
        total = Math.round(total * 1.95);
      }
      if (serviceType === 'hourly') {
        total = selectedVehicle.hourlyRate * hourlyHours;
      }
      setQuoteResult({
        estimated_total: total,
        currency: 'USD',
        is_flat_rate: true,
        vehicle_name: selectedVehicle.name,
        trip_type: tripType,
        est_time: selectedAirport.time,
        est_distance: selectedAirport.dist,
        breakdown: [
          { label: 'Standard Base Transfer Fare', amount: base, type: 'base' },
          { label: `Vehicle Tier (${selectedVehicle.name})`, amount: Math.round(base * (selectedVehicle.multiplier - 1)), type: 'vehicle' },
          { label: 'FlightAware Radar Tracking & 45-Min Grace', amount: 0, type: 'included' },
          { label: 'All Tolls, Airport Surcharges & Taxes', amount: 0, type: 'included' }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    recalculateQuote();
  }, [serviceType, selectedAirport, pickupCity, destinationCity, selectedVehicle, tripType, hourlyHours]);

  const handleProceedToBooking = () => {
    const params = new URLSearchParams();
    params.set('service', serviceType === 'airport' ? 'Airport Transportation' : serviceType === 'hourly' ? 'Private Hourly Chauffeur' : 'Corporate Transportation');
    if (serviceType === 'airport') {
      params.set('airport', selectedAirport.code);
      params.set('pickup', pickupCity);
      params.set('dropoff', selectedAirport.name);
    } else {
      params.set('pickup', pickupCity);
      params.set('dropoff', destinationCity);
    }
    params.set('vehicle', selectedVehicle.name);
    params.set('trip_type', tripType);
    if (quoteResult?.estimated_total) {
      params.set('quote', quoteResult.estimated_total.toString());
    }

    if (onRateSelected) {
      onRateSelected(quoteResult);
    } else {
      navigate(`/booking?${params.toString()}`);
    }
  };

  return (
    <div className="bg-[#121216] border border-[#C5A46D]/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      {/* Decorative Aurora Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A46D]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A46D] block mb-1">
            INSTANT RATE GUIDANCE • ZERO SURGE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
            Instant Fare & Quotation Calculator
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Calculate guaranteed flat rates with zero hidden fees. All highway tolls, airport fees, and grace period included.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs font-semibold self-start sm:self-auto">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Instant Confirmation Eligible</span>
        </div>
      </div>

      {/* 1. Service Mode Tabs */}
      <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-black/50 border border-white/10 mb-8">
        <button
          type="button"
          onClick={() => setServiceType('airport')}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold tracking-wider transition-all ${
            serviceType === 'airport'
              ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Plane className="w-4 h-4" />
          <span className="hidden sm:inline">Airport Transfer</span>
          <span className="sm:hidden">Airport</span>
        </button>

        <button
          type="button"
          onClick={() => setServiceType('point_to_point')}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold tracking-wider transition-all ${
            serviceType === 'point_to_point'
              ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Navigation className="w-4 h-4" />
          <span className="hidden sm:inline">City-to-City</span>
          <span className="sm:hidden">Point-to-Point</span>
        </button>

        <button
          type="button"
          onClick={() => setServiceType('hourly')}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold tracking-wider transition-all ${
            serviceType === 'hourly'
              ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span className="hidden sm:inline">Hourly As-Directed</span>
          <span className="sm:hidden">Hourly</span>
        </button>
      </div>

      {/* 2. Journey Locations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-2">
            Origin Pickup Location
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#C5A46D] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={pickupCity}
              onChange={(e) => setPickupCity(e.target.value)}
              placeholder="Enter pickup address or city..."
              className="w-full bg-[#18181D] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#C5A46D]"
            />
          </div>
        </div>

        {serviceType === 'airport' ? (
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-2">
              Destination Commercial Hub / FBO
            </label>
            <div className="relative">
              <Plane className="w-4 h-4 text-[#C5A46D] absolute left-3.5 top-3.5" />
              <select
                value={selectedAirport.code}
                onChange={(e) => {
                  const match = AIRPORTS.find(a => a.code === e.target.value);
                  if (match) setSelectedAirport(match);
                }}
                className="w-full bg-[#18181D] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#C5A46D] cursor-pointer"
              >
                {AIRPORTS.map((apt) => (
                  <option key={apt.code} value={apt.code} className="bg-[#121216] text-white">
                    {apt.name} (Base ~${apt.rate})
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : serviceType === 'hourly' ? (
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-2">
              Reserved Charter Duration
            </label>
            <div className="flex items-center gap-3">
              {[3, 4, 6, 8, 12].map((hrs) => (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => setHourlyHours(hrs)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    hourlyHours === hrs
                      ? 'bg-[#C5A46D] text-[#0B0B0C] shadow-luxury-gold'
                      : 'bg-[#18181D] border border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {hrs} Hours
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-2">
              Destination City or Address
            </label>
            <div className="relative">
              <Navigation className="w-4 h-4 text-[#C5A46D] absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                placeholder="Enter destination city or hotel..."
                className="w-full bg-[#18181D] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#C5A46D]"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Trip Type (One-Way vs Round-Trip) */}
      {serviceType !== 'hourly' && (
        <div className="mb-8 flex items-center gap-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-zinc-400">
            Journey Type:
          </span>
          <div className="inline-flex rounded-xl bg-black/40 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setTripType('one_way')}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                tripType === 'one_way'
                  ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              One-Way Transfer
            </button>
            <button
              type="button"
              onClick={() => setTripType('round_trip')}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                tripType === 'round_trip'
                  ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>Round-Trip</span>
              <span className="text-[10px] px-1 rounded bg-emerald-500/20 text-emerald-300 font-bold ml-1">
                -5% Bonus
              </span>
            </button>
          </div>
        </div>
      )}

      {/* 4. Vehicle Selection Cards */}
      <div className="mb-8">
        <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-3">
          Select Executive Vehicle Class
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {VEHICLE_TIERS.map((tier) => {
            const isSelected = selectedVehicle.id === tier.id;
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedVehicle(tier)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#1A1A22] border-[#C5A46D] shadow-luxury-gold'
                    : 'bg-[#151518] border-white/10 hover:border-white/20'
                }`}
              >
                {tier.popular && (
                  <span className="absolute top-3 right-3 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C5A46D]/20 text-[#C5A46D] font-bold border border-[#C5A46D]/30">
                    Preferred
                  </span>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <Car className={`w-4 h-4 ${isSelected ? 'text-[#C5A46D]' : 'text-zinc-400'}`} />
                  <h4 className="font-serif text-sm font-bold text-white">
                    {tier.name}
                  </h4>
                </div>
                <p className="text-[11px] text-zinc-400 mb-3 font-normal">
                  {tier.description}
                </p>
                <div className="text-[10px] text-zinc-400 flex items-center gap-2">
                  <span>{tier.capacity}</span>
                  <span>•</span>
                  <span>{tier.luggage}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Live Transparent Rate Breakdown & 1-Click Action */}
      {quoteResult && (
        <div className="bg-black/60 border border-[#C5A46D]/40 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#C5A46D] font-bold block mb-1">
                TOTAL GUARANTEED FLAT QUOTE
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-4xl sm:text-5xl font-bold text-white">
                  ${quoteResult.estimated_total}
                </span>
                <span className="text-xs text-zinc-400 font-medium">
                  {tripType === 'round_trip' ? 'All-Inclusive Round-Trip' : 'All-Inclusive One-Way'}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-2 text-xs text-zinc-400">
                {quoteResult.est_time && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C5A46D]" /> Est. Time: {quoteResult.est_time}
                  </span>
                )}
                {quoteResult.est_distance && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" /> Distance: {quoteResult.est_distance}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceedToBooking}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-luxury-gold hover:shadow-luxury-glow active:scale-95"
            >
              <span>Reserve This Guaranteed Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Transparent Itemized Line Items */}
          <div className="pt-6">
            <h5 className="text-[11px] uppercase tracking-wider font-bold text-zinc-400 mb-3">
              Included Executive Services & Fee Breakdown
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {quoteResult.breakdown?.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-zinc-300 font-normal flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  <span className={`font-semibold ${item.amount < 0 ? 'text-emerald-400' : item.amount === 0 ? 'text-zinc-400' : 'text-white'}`}>
                    {item.amount < 0 
                      ? `-$${Math.abs(item.amount)}` 
                      : item.amount === 0 
                      ? 'Included' 
                      : `$${item.amount}`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstantFareCalculator;
