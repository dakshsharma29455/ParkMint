import { useMemo, useState } from 'react';
import {
  CalendarCheck,
  MapPin,
  Clock,
  Car,
  KeyRound,
  XCircle,
  Trash2,
  Power,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  TrendingUp,
  Hash,
} from 'lucide-react';
import QrPass from './QrPass';
import {
  formatEndTime,
  formatReadableDate,
  formatShort12h,
  formatTimeWindow,
} from '../data/mockData';

export default function MyBookings({
  bookings,
  userSlots,
  onCancelBooking,
  onToggleSlotAvailability,
  onDeleteUserSlot,
  onGoFind,
  onGoList,
}) {
  const [subTab, setSubTab] = useState('parked');

  const activeBookings = bookings.filter((b) => b.status === 'active');

  // Earnings summary: total rent earned from non-cancelled bookings on the user's listed slots
  const earnings = useMemo(() => {
    const userSlotIds = new Set(userSlots.map((s) => s.id));
    const earnedBookings = bookings.filter(
      (b) => userSlotIds.has(b.slotId) && b.status !== 'cancelled'
    );
    const totalEarned = earnedBookings.reduce((sum, b) => sum + b.totalPrice, 0);
    const bookedSlotIds = new Set(
      earnedBookings.filter((b) => b.status === 'active').map((b) => b.slotId)
    );
    return {
      totalEarned,
      earnedBookingsCount: earnedBookings.length,
      bookedSlotsCount: bookedSlotIds.size,
      earnedBySlotId: earnedBookings.reduce((acc, b) => {
        acc[b.slotId] = (acc[b.slotId] || 0) + b.totalPrice;
        return acc;
      }, {}),
    };
  }, [bookings, userSlots]);

  return (
    <div className="space-y-5">
      {/* Earnings Summary Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-700 to-slate-900 p-5 text-white shadow-lg sm:p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100">
              <TrendingUp className="h-3.5 w-3.5" />
              Host Earnings Summary
            </p>
            <h2 className="mt-2.5 flex items-baseline gap-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              <IndianRupee className="h-6 w-6 text-emerald-300" />
              {earnings.totalEarned.toLocaleString('en-IN')}
            </h2>
            <p className="mt-1 text-xs text-emerald-100/90">
              Total rent earned from {earnings.earnedBookingsCount}{' '}
              {earnings.earnedBookingsCount === 1 ? 'booking' : 'bookings'} across your listed slots
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:min-w-[300px]">
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-sm ring-1 ring-white/15">
              <p className="font-display text-xl font-extrabold">{activeBookings.length}</p>
              <p className="mt-0.5 text-[11px] font-medium text-emerald-100/90">Parked</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-sm ring-1 ring-white/15">
              <p className="font-display text-xl font-extrabold">{userSlots.length}</p>
              <p className="mt-0.5 text-[11px] font-medium text-emerald-100/90">Listed</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-sm ring-1 ring-white/15">
              <p className="font-display text-xl font-extrabold text-emerald-300">
                {earnings.bookedSlotsCount}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-emerald-100/90">Booked</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Section Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setSubTab('parked')}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              subTab === 'parked'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            My Parked Vehicles ({activeBookings.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('listed')}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              subTab === 'listed'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            My Listed Slots ({userSlots.length})
          </button>
        </div>
      </div>

      {/* Sub-section 1: My Parked Vehicles */}
      {subTab === 'parked' ? (
        activeBookings.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <CalendarCheck className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 font-display text-lg font-bold text-slate-900">
              No active parked vehicles
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Book a slot in Find Parking and your digital QR pass will appear here.
            </p>
            <button
              type="button"
              onClick={onGoFind}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Find Parking
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {activeBookings.map((booking) => {
              const displayEnd =
                booking.endTime || formatEndTime(booking.startTime, booking.durationHours);

              return (
                <article
                  key={booking.id}
                  className="overflow-hidden rounded-3xl border border-emerald-200/90 bg-white p-4 shadow-sm transition sm:p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Active Booking
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                          ID: {booking.id}
                        </span>
                        {booking.bayNumber && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                            <Hash className="h-3 w-3 text-emerald-300" />
                            Slot {booking.bayNumber}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          {booking.slotTitle}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          {booking.area}, {booking.city} — {booking.address}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-medium text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-emerald-600" />
                          {formatReadableDate(booking.date)} · {formatShort12h(booking.startTime)}–
                          {formatShort12h(displayEnd)} ({booking.durationHours}{' '}
                          {booking.durationHours === 1 ? 'hr' : 'hrs'})
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Car className="h-3.5 w-3.5 text-emerald-600" />
                          {booking.vehiclePlate}
                        </span>
                      </div>

                      <div className="rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                        <strong className="text-slate-800">Gate instructions:</strong>{' '}
                        {booking.instructions}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                        <QrPass seed={`${booking.id}-${booking.accessPin}`} size={76} />
                        <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                          <KeyRound className="h-3.5 w-3.5" />
                          PIN: <span className="tracking-widest">{booking.accessPin}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] font-medium text-slate-500">Total Rent</p>
                        <p className="font-display text-xl font-extrabold text-slate-900">
                          ₹{booking.totalPrice}
                        </p>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(booking.id)}
                          className="mt-2 inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : userSlots.length === 0 ? (
        /* Sub-section 2: My Listed Slots (Empty) */
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            You haven&apos;t listed any slots yet
          </p>
          <p className="mt-1 text-sm text-slate-500">
            List your unused parking space to start earning rent from nearby drivers.
          </p>
          <button
            type="button"
            onClick={onGoList}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            List My Slot
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        /* Sub-section 2: My Listed Slots */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {userSlots.map((slot) => {
            const activeSlotBookings = bookings.filter(
              (b) => b.slotId === slot.id && b.status === 'active'
            );
            const isBooked = activeSlotBookings.length > 0;
            const slotEarned = earnings.earnedBySlotId[slot.id] || 0;

            return (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* Availability Pill */}
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          slot.available
                            ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            slot.available ? 'bg-emerald-500' : 'bg-slate-400'
                          }`}
                        />
                        {slot.available ? 'Available' : 'Paused'}
                      </span>

                      {/* Booking Status Pill */}
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          isBooked
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isBooked
                          ? `Booked (${activeSlotBookings.length})`
                          : 'Unbooked'}
                      </span>
                    </div>

                    <span className="font-display text-lg font-extrabold text-slate-900">
                      ₹{slot.pricePerHour}/hr
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-bold text-slate-900">
                    {slot.societyName || slot.title}
                  </h3>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Hash className="h-3 w-3 text-emerald-600" />
                      Slot {slot.bayNumber || '—'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-emerald-600" />
                      {formatTimeWindow(slot)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Car className="h-3 w-3 text-emerald-600" />
                      {slot.vehicleTypes.join(', ')}
                    </span>
                  </p>

                  {/* Booked windows & slot earnings */}
                  <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-600">Rent earned on this slot</span>
                      <span className="font-display text-sm font-extrabold text-emerald-700">
                        ₹{slotEarned.toLocaleString('en-IN')}
                      </span>
                    </div>
                    {isBooked && (
                      <div className="mt-2 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-2">
                        {activeSlotBookings.map((b) => (
                          <span
                            key={b.id}
                            className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200"
                          >
                            {formatShort12h(b.startTime)}–
                            {formatShort12h(
                              b.endTime || formatEndTime(b.startTime, b.durationHours)
                            )}{' '}
                            · {b.vehiclePlate}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Toggle Availability & Delete */}
                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onToggleSlotAvailability(slot.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
                      slot.available
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" />
                    {slot.available ? 'Set Unavailable' : 'Set Available'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteUserSlot(slot.id)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                    aria-label="Delete listing"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
