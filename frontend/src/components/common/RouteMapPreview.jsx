import React from 'react';
import { Navigation, Clock, ShieldCheck, MapPin, Radio, Compass, ArrowRight } from 'lucide-react';

const ROUTE_DATA = {
  mdt: { name: 'Harrisburg (MDT)', x: 120, y: 150, time: '35m', dist: '18 mi', highway: 'PA-283 E' },
  phl: { name: 'Philadelphia (PHL)', x: 380, y: 190, time: '1h 45m', dist: '98 mi', highway: 'I-76 E / PA Turnpike' },
  jfk: { name: 'New York JFK (JFK)', x: 520, y: 120, time: '3h 15m', dist: '185 mi', highway: 'I-78 E & I-95 N' },
  ewr: { name: 'Newark Liberty (EWR)', x: 480, y: 110, time: '2h 30m', dist: '148 mi', highway: 'I-78 E Corridor' },
  lga: { name: 'LaGuardia (LGA)', x: 515, y: 105, time: '3h 10m', dist: '178 mi', highway: 'I-78 E & Grand Central Pkwy' },
  bwi: { name: 'Baltimore (BWI)', x: 220, y: 240, time: '1h 35m', dist: '88 mi', highway: 'I-83 S Corridor' },
  iad: { name: 'Washington D.C. (IAD)', x: 180, y: 270, time: '2h 10m', dist: '124 mi', highway: 'US-15 S & I-270 S' }
};

const RouteMapPreview = ({
  pickup = 'Central PA',
  dropoff = 'PHL Airport',
  airportCode = 'PHL',
  className = ''
}) => {
  // Normalize target
  const codeKey = (airportCode || '').toLowerCase();
  const target = ROUTE_DATA[codeKey] || ROUTE_DATA.phl;
  const origin = { name: pickup || 'Harrisburg, PA', x: 110, y: 150 };

  // Calculate curve control points for stylized aeronautical curve
  const midX = (origin.x + target.x) / 2;
  const midY = Math.min(origin.y, target.y) - 40;
  const pathD = `M ${origin.x} ${origin.y} Q ${midX} ${midY} ${target.x} ${target.y}`;

  return (
    <div className={`bg-[#111115] border border-[#272732] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden ${className}`}>
      {/* Background Radar Compass Grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#C5A46D_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Header Strip with Live Telemetry Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-[#22222A] relative z-10">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
            Live Route Radar & Journey Telemetry
          </span>
        </div>

        <div className="flex items-center gap-3 text-[10px] text-zinc-400">
          <span className="text-emerald-400 font-medium">● FlightAware® & GPS Synced</span>
          <span className="hidden sm:inline text-zinc-600">•</span>
          <span className="hidden sm:inline">Real-Time Traffic Routing</span>
        </div>
      </div>

      {/* SVG Interactive Animated Radar Canvas */}
      <div className="relative w-full h-44 sm:h-52 bg-[#0D0D10] rounded-xl border border-[#1E1E26] overflow-hidden my-2 flex items-center justify-center">
        {/* Subtle Map Coordinate Grid Lines */}
        <svg className="w-full h-full" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C5A46D" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#E6CA92" stopOpacity="1" />
              <stop offset="100%" stopColor="#C5A46D" stopOpacity="0.8" />
            </linearGradient>

            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Latitude / Longitude stylized grid */}
          <line x1="0" y1="75" x2="600" y2="75" stroke="#252530" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="150" x2="600" y2="150" stroke="#252530" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="225" x2="600" y2="225" stroke="#252530" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="150" y1="0" x2="150" y2="300" stroke="#252530" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="300" y1="0" x2="300" y2="300" stroke="#252530" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="450" y1="0" x2="450" y2="300" stroke="#252530" strokeWidth="1" strokeDasharray="3 3" />

          {/* Other Regional Destination Anchor Dots (Dull) */}
          {Object.entries(ROUTE_DATA).map(([key, item]) => {
            const isTarget = key === codeKey;
            if (isTarget) return null;
            return (
              <g key={key} opacity="0.45">
                <circle cx={item.x} cy={item.y} r="3" fill="#6B6B78" />
                <text x={item.x + 8} y={item.y + 4} fill="#888899" fontSize="9" fontFamily="monospace">
                  {key.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Animated Route Path Line with Glowing Gradient */}
          <path
            d={pathD}
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#goldGlow)"
          />

          {/* Secondary animated dash line simulating vehicle / radar motion */}
          <path
            d={pathD}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="8 12"
            strokeDashoffset="100"
            className="animate-pulse"
          />

          {/* Origin Marker (Harrisburg / Pickup) */}
          <g>
            <circle cx={origin.x} cy={origin.y} r="8" fill="#C5A46D" fillOpacity="0.2" className="animate-ping" />
            <circle cx={origin.x} cy={origin.y} r="5" fill="#C5A46D" />
            <circle cx={origin.x} cy={origin.y} r="2" fill="#0B0B0C" />
            <text x={origin.x - 10} y={origin.y - 12} fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              PICKUP
            </text>
          </g>

          {/* Destination Marker (Airport / Dropoff) */}
          <g>
            <circle cx={target.x} cy={target.y} r="12" fill="#10B981" fillOpacity="0.25" className="animate-ping" />
            <circle cx={target.x} cy={target.y} r="6" fill="#10B981" />
            <circle cx={target.x} cy={target.y} r="2.5" fill="#0B0B0C" />
            <text x={target.x - 15} y={target.y - 14} fill="#10B981" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
              {target.name.split(' (')[0].toUpperCase()}
            </text>
          </g>
        </svg>

        {/* Ambient Corner Overlay */}
        <div className="absolute top-2 left-3 text-[9px] font-mono text-zinc-500 uppercase">
          RADAR REF: 40.27° N, 76.88° W &bull; DISPATCH GRID EEL-NAV
        </div>
      </div>

      {/* Telemetry Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
        <div className="bg-[#16161C] p-2.5 rounded-xl border border-[#24242E]">
          <span className="text-[10px] text-zinc-400 block uppercase tracking-wider">Est. Drive Time</span>
          <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
            <Clock className="w-3.5 h-3.5 text-[#C5A46D]" /> {target.time}
          </span>
        </div>

        <div className="bg-[#16161C] p-2.5 rounded-xl border border-[#24242E]">
          <span className="text-[10px] text-zinc-400 block uppercase tracking-wider">Road Distance</span>
          <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
            <Navigation className="w-3.5 h-3.5 text-[#C5A46D]" /> {target.dist}
          </span>
        </div>

        <div className="bg-[#16161C] p-2.5 rounded-xl border border-[#24242E]">
          <span className="text-[10px] text-zinc-400 block uppercase tracking-wider">Transit Corridor</span>
          <span className="font-semibold text-white truncate block mt-0.5">
            {target.highway}
          </span>
        </div>

        <div className="bg-[#16161C] p-2.5 rounded-xl border border-[#24242E]">
          <span className="text-[10px] text-zinc-400 block uppercase tracking-wider">Traffic Condition</span>
          <span className="font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Normal Flow
          </span>
        </div>
      </div>
    </div>
  );
};

export default RouteMapPreview;
