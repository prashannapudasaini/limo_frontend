import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plane, Clock, ArrowRight, MapPin, Phone, RefreshCw } from 'lucide-react';
import { calculateInstantQuote, getAirports } from '../../services/api';

const FALLBACK_AIRPORTS = [
  { code: 'MDT', name: 'Harrisburg International (MDT)' },
  { code: 'PHL', name: 'Philadelphia International (PHL)' },
  { code: 'JFK', name: 'New York JFK International (JFK)' },
  { code: 'LGA', name: 'LaGuardia Airport (LGA)' },
  { code: 'EWR', name: 'Newark Liberty International (EWR)' },
  { code: 'BWI', name: 'Baltimore/Washington International (BWI)' },
  { code: 'DCA', name: 'Ronald Reagan Washington National (DCA)' },
];

const money = (n) =>
  Number(n || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });

/**
 * Single-vehicle fare calculator (black 2025 Lincoln Navigator L).
 * All prices come from POST /api/pricing/calculate. If that call fails we show
 * a "call us" message and never fall back to invented numbers.
 */
const InstantFareCalculator = ({ onRateSelected }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [airports, setAirports] = useState(FALLBACK_AIRPORTS);
  const [mode, setMode] = useState('airport'); // 'airport' | 'hourly'
  const [airportCode, setAirportCode] = useState(searchParams.get('airport') || 'MDT');
  const [pickup, setPickup] = useState('');
  const [tripType, setTripType] = useState('one_way');
  const [hours, setHours] = useState(3);
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    getAirports()
      .then((rows) => {
        const active = (rows || []).filter((a) => a.is_active !== false && a.code);
        if (alive && active.length) setAirports(active.map((a) => ({ code: a.code, name: a.name || a.code })));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const airport = useMemo(
    () => airports.find((a) => a.code === airportCode) || airports[0],
    [airports, airportCode]
  );

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setFailed(false);
    calculateInstantQuote({
      service_type: mode === 'hourly' ? 'Private Hourly Chauffeur' : 'Airport Transportation',
      pickup_location: pickup,
      dropoff_location: mode === 'hourly' ? '' : airport?.name,
      airport_code: mode === 'hourly' ? null : airport?.code,
      vehicle_type: 'suv',
      trip_type: mode === 'hourly' ? 'hourly' : tripType,
      duration_hours: hours,
    })
      .then((res) => alive && setQuote(res))
      .catch(() => alive && (setQuote(null), setFailed(true)))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [mode, airport, pickup, tripType, hours]);

  const proceed = () => {
    const params = new URLSearchParams();
    params.set('service', mode === 'hourly' ? 'Private Hourly Chauffeur' : 'Airport Transportation');
    if (mode === 'airport' && airport) {
      params.set('airport', airport.code);
      params.set('dropoff', airport.name);
    }
    if (pickup) params.set('pickup', pickup);
    params.set('trip_type', mode === 'hourly' ? 'hourly' : tripType);
    if (onRateSelected) onRateSelected(quote);
    else navigate(`/booking?${params.toString()}`);
  };

  const tab = (id, label, Icon) => (
    <button
      type="button"
      onClick={() => setMode(id)}
      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
        mode === id ? 'bg-[#C5A46D] text-[#0B0B0C]' : 'bg-[#1A1A1E] text-zinc-400 hover:text-white border border-white/10'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  const field = 'w-full bg-[#0B0B0C] border border-white/15 focus:border-[#C5A46D] rounded-xl px-4 py-3 text-sm text-white outline-none';

  return (
    <div className="bg-[#121216] border border-[#C5A46D]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      <div className="pb-5 border-b border-white/10 mb-6">
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A46D] block mb-1">
          Clear pricing • Advance booking
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">Instant Fare Estimate</h2>
        <p className="text-xs text-zinc-400 mt-1">
          Black 2025 Lincoln Navigator L, up to 6 passengers. Tolls, parking and applicable fees are not included.
        </p>
      </div>

      <div className="flex gap-3 mb-6">
        {tab('airport', 'Airport Transfer', Plane)}
        {tab('hourly', 'Hourly Chauffeur', Clock)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label className="block">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1.5">Pickup city or address</span>
          <input className={field} value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Hershey, Harrisburg, Lancaster…" />
        </label>

        {mode === 'airport' ? (
          <>
            <label className="block">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1.5">Airport</span>
              <select className={field} value={airport?.code} onChange={(e) => setAirportCode(e.target.value)}>
                {airports.map((a) => (
                  <option key={a.code} value={a.code}>{a.name}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1.5">Trip</span>
              <select className={field} value={tripType} onChange={(e) => setTripType(e.target.value)}>
                <option value="one_way">One way</option>
                <option value="round_trip">Round trip (5% off)</option>
              </select>
            </label>
          </>
        ) : (
          <label className="block">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-1.5">Hours (3-hour minimum)</span>
            <input type="number" min="3" max="24" step="0.5" className={field} value={hours} onChange={(e) => setHours(Math.max(3, Number(e.target.value) || 3))} />
          </label>
        )}
      </div>

      <div className="rounded-2xl bg-[#0B0B0C] border border-white/10 p-5 mb-6 min-h-[120px]">
        {failed && (
          <p className="text-sm text-zinc-300">
            We couldn’t load a live fare right now. Please call{' '}
            <a href="tel:+19294037867" className="text-[#C5A46D] font-semibold">(929) 403-7867</a> and we’ll quote your trip.
          </p>
        )}
        {!failed && loading && !quote && (
          <p className="text-sm text-zinc-400 inline-flex items-center gap-2"><RefreshCw className="w-4 h-4 animate-spin" /> Calculating…</p>
        )}
        {!failed && quote && (
          <>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <span className="text-xs uppercase tracking-widest text-zinc-500">Estimated fare</span>
              <span className="font-serif text-4xl text-[#C5A46D]">{money(quote.estimated_total)}</span>
            </div>
            {(quote.est_time || quote.est_distance) && mode === 'airport' && (
              <p className="text-xs text-zinc-400 inline-flex items-center gap-1.5 mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                {[quote.est_distance, quote.est_time].filter(Boolean).join(' • ')}
              </p>
            )}
            <ul className="space-y-1.5 text-xs text-zinc-400 border-t border-white/10 pt-3">
              {(quote.breakdown || []).map((row, i) => (
                <li key={i} className="flex justify-between gap-3">
                  <span>{row.label}</span>
                  <span className="text-zinc-300 shrink-0">{row.amount ? money(row.amount) : row.detail || 'Included'}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={proceed}
          disabled={failed}
          className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] disabled:opacity-50 text-[#0B0B0C] text-xs font-bold uppercase tracking-[0.15em] transition-colors"
        >
          <span>Book My Ride</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href="tel:+19294037867"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-[#C5A46D] text-white hover:text-[#C5A46D] text-xs font-bold uppercase tracking-[0.15em] transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span>Long-distance? Call</span>
        </a>
      </div>
      <p className="text-[11px] text-zinc-500 mt-4">
        Going elsewhere in PA, NY, NJ, MD or DC? Call or message us for a quote. Gratuity is optional and never added automatically.
      </p>
    </div>
  );
};

export default InstantFareCalculator;
