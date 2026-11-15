import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Navigation, Clock, Calendar, Car, ArrowRight, ShieldCheck, Sparkles, MapPin, Radio, History, RotateCcw } from 'lucide-react';
import RouteMapPreview from '../common/RouteMapPreview';
import { getRecentRoute, saveRecentRoute } from '../../utils/recentRoutes';

const AIRPORT_PRESETS = [
  { code: 'MDT', name: 'Harrisburg (MDT)', rate: 195, time: '35m', dist: '18 mi' },
  { code: 'PHL', name: 'Philadelphia (PHL)', rate: 295, time: '1h 45m', dist: '98 mi' },
  { code: 'JFK', name: 'New York JFK (JFK)', rate: 495, time: '3h 15m', dist: '185 mi' },
  { code: 'EWR', name: 'Newark Liberty (EWR)', rate: 425, time: '2h 30m', dist: '148 mi' },
  { code: 'LGA', name: 'LaGuardia (LGA)', rate: 475, time: '3h 10m', dist: '178 mi' },
  { code: 'BWI', name: 'Baltimore (BWI)', rate: 285, time: '1h 35m', dist: '88 mi' },
];

const VEHICLE_TIERS = [
  { id: 'sedan', name: 'Executive Sedan', capacity: '3 Pax', multiplier: 1.0, popular: true },
  { id: 'suv', name: 'Luxury SUV (Escalade)', capacity: '6 Pax', multiplier: 1.35, popular: false },
  { id: 'sprinter', name: 'Executive Jet Sprinter', capacity: '14 Pax', multiplier: 2.1, popular: false },
];

const HeroQuickBookingWidget = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('airport'); // 'airport' | 'point_to_point' | 'hourly'
  const [selectedAirport, setSelectedAirport] = useState(AIRPORT_PRESETS[0]);
  const [tripType, setTripType] = useState('to_airport'); // 'to_airport' | 'from_airport'
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_TIERS[0]);
  const [pickupCity, setPickupCity] = useState('Harrisburg / Hershey Area');
  const [showRouteRadar, setShowRouteRadar] = useState(false);
  const [recentRoute, setRecentRoute] = useState(null);
  const [pickupDate, setPickupDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [pickupTime, setPickupTime] = useState('08:30');
  const [hourlyDuration, setHourlyDuration] = useState(4);

  // Check for saved recent route on mount
  useEffect(() => {
    const saved = getRecentRoute();
    if (saved && (saved.pickup || saved.dropoff)) {
      setRecentRoute(saved);
    }
  }, []);

  // Restore recent route into widget
  const handleRestoreRecentRoute = () => {
    if (!recentRoute) return;
    if (recentRoute.pickup) setPickupCity(recentRoute.pickup);
    if (recentRoute.airport_code) {
      const match = AIRPORT_PRESETS.find(a => a.code.toLowerCase() === recentRoute.airport_code.toLowerCase());
      if (match) {
        setSelectedAirport(match);
        setActiveTab('airport');
      }
    }
    if (recentRoute.vehicle_preference) {
      const vMatch = VEHICLE_TIERS.find(v => recentRoute.vehicle_preference.toLowerCase().includes(v.name.toLowerCase()));
      if (vMatch) setSelectedVehicle(vMatch);
    }
  };

  // Dynamic estimated fare
  const calculateRate = () => {
    if (activeTab === 'hourly') {
      const baseHourly = selectedVehicle.id === 'suv' ? 145 : selectedVehicle.id === 'sprinter' ? 225 : 115;
      return baseHourly * hourlyDuration;
    }
    const baseAirportRate = selectedAirport ? selectedAirport.rate : 220;
    return Math.round(baseAirportRate * selectedVehicle.multiplier);
  };

  const currentEstimatedPrice = calculateRate();

  const handleLaunchBooking = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();

    const pickupTarget = tripType === 'from_airport' ? selectedAirport.name : pickupCity;
    const dropoffTarget = tripType === 'to_airport' ? selectedAirport.name : pickupCity;

    if (activeTab === 'airport') {
      params.set('service', 'Airport Transportation');
      params.set('airport', selectedAirport.code);
      params.set('pickup', pickupTarget);
      params.set('dropoff', dropoffTarget);

      // Save to recent route memory for frictionless return booking
      saveRecentRoute({
        pickup: pickupTarget,
        dropoff: dropoffTarget,
        service_type: 'Airport Transportation',
        airport_code: selectedAirport.code,
        vehicle_preference: selectedVehicle.name
      });
    } else if (activeTab === 'hourly') {
      params.set('service', 'Private Hourly Chauffeur');
      params.set('pickup', pickupCity);
      params.set('duration', hourlyDuration.toString());
    } else {
      params.set('service', 'Corporate & Executive Travel');
      params.set('pickup', pickupCity);
      params.set('dropoff', 'Philadelphia Center City');
    }

    params.set('vehicle', selectedVehicle.name);
    params.set('date', pickupDate);
    params.set('time', pickupTime);

    navigate(`/book-now?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-[#101013]/95 backdrop-blur-xl border border-[#C5A46D]/40 rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-white relative z-20">
      {/* Top Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#242428]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C5A46D] animate-pulse"></span>
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
            Instant Fare Estimator & Fast Reservation
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Guaranteed Flat Rates</span>
          </span>
          <span className="hidden sm:inline text-zinc-600">•</span>
          <span className="hidden sm:inline">Zero Surge Pricing</span>
        </div>
      </div>

      {/* Service Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('airport')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all ${
              activeTab === 'airport'
                ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold shadow-luxury-gold'
                : 'bg-[#18181C] text-zinc-300 hover:text-white hover:bg-[#202026] border border-[#27272F]'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>Airport Transfers</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('point_to_point')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all ${
              activeTab === 'point_to_point'
                ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold shadow-luxury-gold'
                : 'bg-[#18181C] text-zinc-300 hover:text-white hover:bg-[#202026] border border-[#27272F]'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Point-to-Point (City to City)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('hourly')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all ${
              activeTab === 'hourly'
                ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold shadow-luxury-gold'
                : 'bg-[#18181C] text-zinc-300 hover:text-white hover:bg-[#202026] border border-[#27272F]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>As-Directed Hourly Charter</span>
          </button>
        </div>

        {/* Live Route Radar Toggle */}
        <button
          type="button"
          onClick={() => setShowRouteRadar(!showRouteRadar)}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
            showRouteRadar
              ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/50 shadow-sm'
              : 'bg-[#181820] text-zinc-300 hover:text-white border-[#2A2A38] hover:border-[#C5A46D]/60'
          }`}
          title="Toggle interactive radar showing highway routes, live travel time, and airport radar coordinates"
        >
          <Radio className={`w-3.5 h-3.5 ${showRouteRadar ? 'text-emerald-400 animate-pulse' : 'text-[#C5A46D]'}`} />
          <span>{showRouteRadar ? 'Hide Route Radar' : '🛰️ View Route Radar'}</span>
        </button>
      </div>

      {/* 1-Tap Quick Re-Book / Recent Route Memory Pill */}
      {recentRoute && (
        <div className="mb-5 p-3 rounded-2xl bg-gradient-to-r from-[#171720] via-[#1E1E28] to-[#171720] border border-[#C5A46D]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-fade-in">
          <div className="flex items-center gap-2.5 text-xs text-zinc-300">
            <div className="w-7 h-7 rounded-lg bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center text-[#C5A46D] shrink-0">
              <History className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-semibold text-white">
                ⚡ 1-Tap Quick Re-Book:
              </span>{' '}
              <span className="text-zinc-300">
                Resume recent route: <strong className="text-[#C5A46D]">{recentRoute.pickup}</strong> &rarr; <strong className="text-[#C5A46D]">{recentRoute.dropoff}</strong>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestoreRecentRoute}
            className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs transition-all whitespace-nowrap cursor-pointer shadow-luxury-gold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restore Route</span>
          </button>
        </div>
      )}

      {/* Collapsible Animated Interactive Route Radar */}
      {showRouteRadar && (
        <div className="mb-6 animate-scale-up">
          <RouteMapPreview
            pickup={pickupCity}
            dropoff={selectedAirport?.name || 'Selected Airport Hub'}
            airportCode={selectedAirport?.code || 'PHL'}
          />
        </div>
      )}

      {/* Main Interactive Form Body */}
      <form onSubmit={handleLaunchBooking}>
        {/* Scenario 1: Airport Transfer */}
        {activeTab === 'airport' && (
          <div className="space-y-4">
            {/* Quick Airport Selector Pills */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                1. Select Destination Airport
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {AIRPORT_PRESETS.map((apt) => {
                  const isSelected = selectedAirport.code === apt.code;
                  return (
                    <button
                      key={apt.code}
                      type="button"
                      onClick={() => setSelectedAirport(apt)}
                      className={`p-2.5 rounded-xl text-left border transition-all ${
                        isSelected
                          ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-white shadow-sm ring-1 ring-[#C5A46D]/40'
                          : 'bg-[#151518] border-[#26262D] text-zinc-400 hover:text-white hover:border-zinc-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-white">{apt.code}</span>
                        <span className="text-[10px] text-[#C5A46D] font-semibold">${apt.rate}+</span>
                      </div>
                      <span className="text-[10px] text-zinc-400 block truncate mt-0.5">{apt.name.split(' (')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Route Orientation & Origin */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                  Direction
                </label>
                <div className="grid grid-cols-2 gap-1.5 bg-[#151518] p-1 rounded-xl border border-[#26262D]">
                  <button
                    type="button"
                    onClick={() => setTripType('to_airport')}
                    className={`py-2 text-[11px] rounded-lg font-medium transition-colors ${
                      tripType === 'to_airport' ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    To Airport
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripType('from_airport')}
                    className={`py-2 text-[11px] rounded-lg font-medium transition-colors ${
                      tripType === 'from_airport' ? 'bg-[#C5A46D] text-[#0B0B0C] font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    From Airport
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                  {tripType === 'to_airport' ? 'Pickup Location' : 'Destination Address'}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#C5A46D] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    placeholder="Enter city, hotel, or address..."
                    className="w-full bg-[#151518] border border-[#26262D] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Date
                  </label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Time
                  </label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scenario 2: Point to Point */}
        {activeTab === 'point_to_point' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Pickup Address
              </label>
              <input
                type="text"
                value={pickupCity}
                onChange={(e) => setPickupCity(e.target.value)}
                placeholder="City, office, or address..."
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Destination Address
              </label>
              <input
                type="text"
                defaultValue="Philadelphia / New York / D.C."
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Time
              </label>
              <input
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
          </div>
        )}

        {/* Scenario 3: Hourly Charter */}
        {activeTab === 'hourly' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Pickup City / Starting Point
              </label>
              <input
                type="text"
                value={pickupCity}
                onChange={(e) => setPickupCity(e.target.value)}
                placeholder="Harrisburg, Lancaster, York..."
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Duration (Hours)
              </label>
              <select
                value={hourlyDuration}
                onChange={(e) => setHourlyDuration(Number(e.target.value))}
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
              >
                <option value={3}>3 Hours (Minimum)</option>
                <option value={4}>4 Hours (Half Day)</option>
                <option value={6}>6 Hours</option>
                <option value={8}>8 Hours (Full Day Executive)</option>
                <option value={12}>12 Hours (Comprehensive)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                Start Time
              </label>
              <input
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full bg-[#151518] border border-[#26262D] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#C5A46D]"
                required
              />
            </div>
          </div>
        )}

        {/* Vehicle Selection Strip */}
        <div className="mt-5 pt-4 border-t border-[#242428]">
          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
            2. Choose Vehicle Class
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {VEHICLE_TIERS.map((tier) => {
              const isSelected = selectedVehicle.id === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedVehicle(tier)}
                  className={`p-3 rounded-xl text-left border flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-[#1D1D22] border-[#C5A46D] shadow-md ring-1 ring-[#C5A46D]/30'
                      : 'bg-[#141417] border-[#26262D] text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#C5A46D] text-[#0B0B0C]' : 'bg-[#1F1F24] text-[#C5A46D]'}`}>
                      <Car className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-white block">{tier.name}</span>
                      <span className="text-[10px] text-zinc-400 block">{tier.capacity} &bull; Luggage Friendly</span>
                    </div>
                  </div>
                  {tier.popular && (
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-[#C5A46D] bg-[#C5A46D]/15 px-2 py-0.5 rounded-full border border-[#C5A46D]/30">
                      Popular
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Calculation Footer & Action */}
        <div className="mt-6 pt-4 border-t border-[#242428] flex flex-col md:flex-row items-center justify-between gap-4 bg-[#141418] p-4 rounded-2xl">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="bg-[#1C1C22] border border-[#2E2E36] rounded-xl px-4 py-2.5 text-left">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 block">
                Estimated Flat Rate
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-[#C5A46D]">
                  ${currentEstimatedPrice}
                </span>
                <span className="text-[11px] text-zinc-400">
                  {activeTab === 'hourly' ? `(${hourlyDuration} hrs total)` : 'all-inclusive est.'}
                </span>
              </div>
            </div>

            <div className="text-left text-xs text-zinc-400 hidden sm:block">
              <div className="text-white font-medium flex items-center gap-1.5">
                <span>{selectedVehicle.name}</span>
                {activeTab === 'airport' && (
                  <span className="text-[11px] text-zinc-500">• {selectedAirport.time} ({selectedAirport.dist})</span>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Includes flight radar tracking, 45-min grace, tolls & chauffeur meet & greet.
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-7 py-3.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 shadow-luxury-gold active:scale-95 group cursor-pointer"
          >
            <span>Proceed to Reservation & Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroQuickBookingWidget;
