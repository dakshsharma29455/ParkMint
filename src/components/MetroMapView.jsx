import { useState } from 'react';
import { MapPin, Navigation, Star, Zap, Clock } from 'lucide-react';

export default function MetroMapView({ slots, onBookSlot }) {
  const [selectedId, setSelectedId] = useState(slots[0]?.id || null);
  const selectedSlot = slots.find((s) => s.id === selectedId) || slots[0] || null;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
      <div className="relative h-[420px] w-full bg-slate-100 sm:h-[480px]">
        {/* Stylized Metro Grid Background */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 500"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="1000" height="500" fill="#eef4f2" />
          {/* City blocks */}
          <g fill="#e2ece9">
            <rect x="40" y="30" width="160" height="90" rx="14" />
            <rect x="230" y="25" width="190" height="100" rx="14" />
            <rect x="460" y="30" width="210" height="80" rx="14" />
            <rect x="705" y="25" width="250" height="115" rx="14" />
            <rect x="55" y="155" width="190" height="130" rx="14" />
            <rect x="285" y="160" width="165" height="120" rx="14" />
            <rect x="485" y="145" width="185" height="145" rx="14" />
            <rect x="710" y="175" width="235" height="125" rx="14" />
            <rect x="45" y="320" width="225" height="145" rx="14" />
            <rect x="305" y="315" width="185" height="150" rx="14" />
            <rect x="525" y="325" width="180" height="135" rx="14" />
            <rect x="740" y="330" width="210" height="135" rx="14" />
          </g>
          {/* Main arterial roads */}
          <path
            d="M0 135 H1000 M0 305 H1000 M265 0 V500 M470 0 V500 M690 0 V500"
            stroke="#ffffff"
            strokeWidth="12"
          />
          {/* Metro transit lines */}
          <path
            d="M0 400 Q240 240 500 220 T1000 100"
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeDasharray="10 8"
            opacity="0.55"
          />
          <path
            d="M120 0 Q290 210 560 350 T960 470"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.5"
            strokeDasharray="8 7"
            opacity="0.4"
          />
          {/* Water / Park zones */}
          <circle cx="845" cy="92" r="34" fill="#b8ebd6" opacity="0.7" />
          <ellipse cx="145" cy="390" rx="68" ry="38" fill="#b8ebd6" opacity="0.65" />
          {/* Subtle metro node labels */}
          <g fill="#475569" fontSize="11" fontWeight="600" opacity="0.65" fontFamily="Inter, sans-serif">
            <text x="72" y="128">Central Hub</text>
            <text x="295" y="128">Tech Corridor</text>
            <text x="515" y="128">Midtown Metro</text>
            <text x="740" y="162">Business District</text>
            <text x="320" y="340">South Ring Rd</text>
            <text x="560" y="440">Heritage Zone</text>
          </g>
        </svg>

        {/* Map Legend */}
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm backdrop-blur-sm sm:left-4 sm:top-4">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>{slots.length} live bays</span>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500">Tap a pin to preview</span>
        </div>

        {/* Interactive Price Pins */}
        {slots.map((slot, index) => {
          const isSelected = selectedSlot?.id === slot.id;
          const x = slot.mapPos?.x ?? ((index * 17 + 18) % 80) + 10;
          const y = slot.mapPos?.y ?? ((index * 23 + 20) % 62) + 15;
          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => setSelectedId(slot.id)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                isSelected ? 'z-20 scale-110' : 'z-10 hover:z-20 hover:scale-105'
              }`}
            >
              <span
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold shadow-md ring-2 transition ${
                  !slot.available
                    ? 'bg-slate-400 text-white ring-white'
                    : isSelected
                      ? 'bg-slate-900 text-white ring-emerald-400'
                      : 'bg-emerald-600 text-white ring-white hover:bg-emerald-700'
                }`}
              >
                ₹{slot.pricePerHour}/h
                {slot.amenities.includes('EV Charger') && (
                  <Zap className="h-3 w-3 fill-amber-300 text-amber-300" />
                )}
              </span>
            </button>
          );
        })}

        {/* Floating Preview Card */}
        {selectedSlot && (
          <div className="absolute inset-x-3 bottom-3 z-30 mx-auto max-w-md rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 shadow-xl backdrop-blur-md sm:inset-x-auto sm:bottom-4 sm:left-4 sm:right-4 sm:mx-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {selectedSlot.area}, {selectedSlot.city}
                  </span>
                </div>
                <h4 className="mt-0.5 truncate font-display text-sm font-bold text-slate-900">
                  {selectedSlot.title}
                </h4>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {selectedSlot.rating}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Navigation className="h-3 w-3" />
                    {selectedSlot.distanceKm} km
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {selectedSlot.availability}
                  </span>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-lg font-extrabold text-slate-900">
                  ₹{selectedSlot.pricePerHour}
                  <span className="text-xs font-medium text-slate-500">/hr</span>
                </p>
                <p className="text-[11px] text-slate-500">
                  Cap ₹{selectedSlot.dailyCap}/day
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {selectedSlot.amenities.slice(0, 3).map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
              <button
                type="button"
                disabled={!selectedSlot.available}
                onClick={() => onBookSlot(selectedSlot)}
                className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  selectedSlot.available
                    ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 active:scale-[0.98]'
                    : 'cursor-not-allowed bg-slate-200 text-slate-500'
                }`}
              >
                {selectedSlot.available ? 'Book Slot' : 'Paused'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
