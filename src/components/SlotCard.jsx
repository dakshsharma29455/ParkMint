import {
  MapPin,
  Star,
  ShieldCheck,
  Navigation,
  Clock,
  Car,
  Hash,
  User,
} from 'lucide-react';
import BayArtwork from './BayArtwork';
import { formatShort12h, formatTimeWindow, isSlotAvailableNow } from '../data/mockData';

export default function SlotCard({ slot, onBook }) {
  const hasEV = slot.amenities.includes('EV Charger');
  const bayNumber =
    slot.bayNumber || `P-${slot.id.replace(/\D/g, '').slice(-2) || '01'}`;
  const societyName = slot.societyName || slot.area || slot.title;
  const timeWindow = formatTimeWindow(slot);
  const openNow = isSlotAvailableNow(slot);
  const bookedWindows = slot.bookedWindows || [];
  const hasActiveBookings = bookedWindows.length > 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5">
      {/* Visual header */}
      <BayArtwork themeId={slot.theme} bayCode={bayNumber} hasEV={hasEV} className="h-32">
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur-md ${
                !slot.available
                  ? 'bg-slate-900/80 text-slate-200'
                  : openNow
                    ? 'bg-white/95 text-emerald-700'
                    : 'bg-white/90 text-slate-700'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  !slot.available
                    ? 'bg-slate-400'
                    : openNow
                      ? 'bg-emerald-500'
                      : 'bg-amber-500'
                }`}
              />
              {!slot.available ? 'Paused' : 'Available'}
            </span>
            {hasActiveBookings && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/95 px-2.5 py-1 text-[11px] font-bold text-amber-800 shadow-sm backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Booked
              </span>
            )}
            {slot.isUserListing && (
              <span className="rounded-full bg-amber-400/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm">
                Your Listing
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {slot.rating.toFixed(1)}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/65 px-2.5 py-1 text-xs font-extrabold tracking-wide text-white backdrop-blur-sm">
            <Hash className="h-3 w-3 text-emerald-300" />
            {bayNumber}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <Navigation className="h-3 w-3" />
            {slot.distanceKm} km
          </span>
        </div>
      </BayArtwork>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Society Name & Area */}
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {slot.area}, {slot.city}
            </span>
          </div>
          <h3 className="mt-1 font-display text-base font-bold leading-snug text-slate-900 line-clamp-1">
            {societyName}
          </h3>
        </div>

        {/* Key requested details grid */}
        <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-3 text-xs">
          <div className="min-w-0">
            <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
              <Hash className="h-3 w-3" />
              Slot No.
            </span>
            <p className="mt-0.5 truncate font-bold text-slate-900">{bayNumber}</p>
          </div>
          <div className="min-w-0">
            <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
              <User className="h-3 w-3" />
              Owner
            </span>
            <p className="mt-0.5 flex items-center gap-1 truncate font-semibold text-slate-900">
              {slot.hostVerified && (
                <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-600" />
              )}
              <span className="truncate">{slot.hostName}</span>
            </p>
          </div>
          <div className="col-span-2 flex items-center justify-between border-t border-slate-200/70 pt-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
              <Clock className="h-3.5 w-3.5 text-emerald-600" />
              {timeWindow}
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {slot.spotsLeft} {slot.spotsLeft === 1 ? 'spot' : 'spots'} left
            </span>
          </div>
        </div>

        {/* Vehicle Type Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Car className="mr-0.5 h-3.5 w-3.5 text-slate-400" />
          {slot.vehicleTypes.map((vt) => (
            <span
              key={vt}
              className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200/70"
            >
              {vt}
            </span>
          ))}
        </div>

        {/* Booked Time Badges */}
        {bookedWindows.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {bookedWindows.slice(0, 2).map((bw) => (
              <span
                key={bw.bookingId}
                className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Booked {formatShort12h(bw.startTime)}–{formatShort12h(bw.endTime)}
              </span>
            ))}
          </div>
        )}

        {/* Footer: Hourly Rate & CTA */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-xl font-extrabold text-slate-900">
                  ₹{slot.pricePerHour}
                </span>
                <span className="text-xs font-medium text-slate-500">/hr</span>
              </div>
              <p className="text-[11px] text-slate-500">Daily cap ₹{slot.dailyCap}</p>
            </div>
            <button
              type="button"
              disabled={!slot.available}
              onClick={() => onBook(slot)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-150 ${
                slot.available
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-700 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-slate-100 text-slate-400'
              }`}
            >
              {slot.available ? 'Book Slot' : 'Unavailable'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
