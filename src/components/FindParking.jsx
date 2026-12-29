import { useMemo, useState } from 'react';
import {
  LayoutGrid,
  Map as MapIcon,
  Search,
  X,
  ArrowUpDown,
  Zap,
  Clock,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { isSlotAvailableNow } from '../data/mockData';
import SlotCard from './SlotCard';
import MetroMapView from './MetroMapView';

const VEHICLE_CHIPS = [
  { id: 'All', label: 'All Vehicles' },
  { id: 'Hatchback', label: 'Hatchback' },
  { id: 'Sedan', label: 'Sedan' },
  { id: 'SUV', label: 'SUV' },
  { id: '2-Wheeler', label: '2-Wheeler' },
];

export default function FindParking({
  slots,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onBookSlot,
  onSwitchToList,
}) {
  const [selectedVehicle, setSelectedVehicle] = useState('All');
  const [priceLowToHigh, setPriceLowToHigh] = useState(false);
  const [availableNowOnly, setAvailableNowOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const resetFilters = () => {
    setSelectedVehicle('All');
    setPriceLowToHigh(false);
    setAvailableNowOnly(false);
    onClearSearch();
  };

  const hasActiveFilters =
    selectedVehicle !== 'All' ||
    priceLowToHigh ||
    availableNowOnly ||
    searchQuery.trim().length > 0;

  const filteredSlots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = slots.filter((slot) => {
      if (!slot.available) return false;
      if (availableNowOnly && !isSlotAvailableNow(slot)) return false;
      if (selectedVehicle !== 'All' && !slot.vehicleTypes.includes(selectedVehicle)) {
        return false;
      }
      if (q) {
        const haystack = [
          slot.societyName,
          slot.title,
          slot.area,
          slot.city,
          slot.address,
          slot.bayNumber,
          slot.hostName,
          ...slot.vehicleTypes,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (priceLowToHigh) {
      return [...list].sort((a, b) => a.pricePerHour - b.pricePerHour);
    }
    return [...list].sort((a, b) => b.rating - a.rating);
  }, [slots, selectedVehicle, priceLowToHigh, availableNowOnly, searchQuery]);

  const openNowCount = slots.filter((s) => isSlotAvailableNow(s)).length;
  const minRate = filteredSlots.length
    ? Math.min(...filteredSlots.map((s) => s.pricePerHour))
    : 0;

  return (
    <div className="space-y-5">
      {/* Compact Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-5 text-white shadow-lg sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/25">
              <Sparkles className="h-3.5 w-3.5" />
              Find Parking
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Verified society parking, ready when you arrive.
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Search by society or area, filter by vehicle type, and book instantly with a digital QR pass.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[340px]">
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm ring-1 ring-white/10">
              <p className="font-display text-xl font-extrabold text-emerald-300">{openNowCount}</p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-slate-300">
                <Clock className="h-3 w-3 text-emerald-400" />
                Open Now
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm ring-1 ring-white/10">
              <p className="font-display text-xl font-extrabold text-white">
                {minRate ? `₹${minRate}` : '—'}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-slate-300">Starts /hr</p>
            </div>
            <button
              type="button"
              onClick={onSwitchToList}
              className="rounded-2xl bg-emerald-500/20 p-3 text-left backdrop-blur-sm ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/30"
            >
              <p className="font-display text-sm font-bold text-emerald-200">List Slot</p>
              <p className="mt-0.5 text-[11px] font-medium text-emerald-100/80">Earn monthly →</p>
            </button>
          </div>
        </div>
      </section>

      {/* Search Bar & Quick Filter Chips */}
      <section className="space-y-3 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Dedicated search by area / society */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by area or society name (e.g. Indiranagar, Sobha, B2-14)..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-200/80 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Grid / Map View Toggle */}
          <div className="flex items-center self-start rounded-2xl border border-slate-200 bg-slate-100 p-1 sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'grid' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'map' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
              }`}
              aria-label="Map view"
            >
              <MapIcon className="h-3.5 w-3.5" />
              Map
            </button>
          </div>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          {/* Vehicle Type chips */}
          {VEHICLE_CHIPS.map((vt) => {
            const active = selectedVehicle === vt.id;
            return (
              <button
                key={vt.id}
                type="button"
                onClick={() => setSelectedVehicle(vt.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {vt.label}
              </button>
            );
          })}

          <span className="mx-0.5 hidden h-5 w-px bg-slate-200 sm:inline-block" />

          {/* Price: Low to High */}
          <button
            type="button"
            onClick={() => setPriceLowToHigh((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              priceLowToHigh
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
            }`}
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            Price: Low to High
          </button>

          {/* Available Now */}
          <button
            type="button"
            onClick={() => setAvailableNowOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              availableNowOnly
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            Available Now
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1">
        <p className="text-sm font-medium text-slate-600">
          Showing <span className="font-bold text-slate-900">{filteredSlots.length}</span> available{' '}
          {filteredSlots.length === 1 ? 'slot' : 'slots'}
          {searchQuery.trim() && (
            <span>
              {' '}
              for <span className="font-semibold text-emerald-700">“{searchQuery.trim()}”</span>
            </span>
          )}
        </p>
        {priceLowToHigh && (
          <span className="text-xs font-semibold text-emerald-700">
            Sorted by lowest hourly rate
          </span>
        )}
      </div>

      {/* Results Grid / Map / Empty State */}
      {filteredSlots.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            No matching parking slots
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing a filter or searching another area or society name.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'map' ? (
        <MetroMapView slots={filteredSlots} onBookSlot={onBookSlot} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSlots.map((slot) => (
            <SlotCard key={slot.id} slot={slot} onBook={onBookSlot} />
          ))}
        </div>
      )}
    </div>
  );
}
