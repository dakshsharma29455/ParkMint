import { useMemo, useState } from 'react';
import {
  X,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Car,
  ArrowRight,
  KeyRound,
  AlertCircle,
  Hash,
} from 'lucide-react';
import BayArtwork from './BayArtwork';
import QrPass from './QrPass';
import {
  formatReadableDate,
  formatShort12h,
  formatTimeWindow,
  getTodayISO,
} from '../data/mockData';

function toMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return 0;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function minutesToHHMM(mins) {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, mins));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export default function BookingModal({
  slot,
  existingBookings = [],
  onClose,
  onConfirm,
  onViewBookings,
}) {
  const windowStart = slot.availableFrom || '00:00';
  const windowEnd = slot.availableUntil || '23:59';
  const startMinBound = toMinutes(windowStart);
  const endMinBound = toMinutes(windowEnd);

  const defaultStartMin =
    windowStart === '00:00' ? Math.max(startMinBound, 10 * 60) : startMinBound;
  const defaultEndMin = Math.min(endMinBound, defaultStartMin + 120);

  const [date, setDate] = useState(getTodayISO());
  const [startTime, setStartTime] = useState(minutesToHHMM(defaultStartMin));
  const [endTime, setEndTime] = useState(
    minutesToHHMM(defaultEndMin > defaultStartMin ? defaultEndMin : endMinBound)
  );
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const activeSlotBookingsOnDate = useMemo(
    () =>
      existingBookings.filter(
        (b) => b.slotId === slot.id && b.date === date && b.status === 'active'
      ),
    [existingBookings, slot.id, date]
  );

  const calc = useMemo(() => {
    const s = toMinutes(startTime);
    const e = toMinutes(endTime);
    const diffMin = e - s;
    const totalHours = diffMin > 0 ? Number((diffMin / 60).toFixed(2)) : 0;
    const totalPrice = Math.round(totalHours * slot.pricePerHour);
    const withinWindow = s >= startMinBound && e <= endMinBound;
    const validOrder = diffMin > 0;
    const conflict = activeSlotBookingsOnDate.find((b) => {
      const bs = toMinutes(b.startTime);
      const be = b.endTime
        ? toMinutes(b.endTime)
        : bs + Math.round((b.durationHours || 1) * 60);
      return s < be && e > bs;
    });
    return {
      totalHours,
      totalPrice,
      withinWindow,
      validOrder,
      conflict,
    };
  }, [startTime, endTime, startMinBound, endMinBound, slot.pricePerHour, activeSlotBookingsOnDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!calc.validOrder) {
      setError('End Time must be later than Start Time.');
      return;
    }
    if (!calc.withinWindow) {
      setError(
        `Please pick a time within the owner's available window (${formatTimeWindow(slot)}).`
      );
      return;
    }
    if (calc.conflict) {
      const conflictEnd =
        calc.conflict.endTime ||
        minutesToHHMM(
          toMinutes(calc.conflict.startTime) + Math.round((calc.conflict.durationHours || 1) * 60)
        );
      setError(
        `This slot is already booked from ${formatShort12h(calc.conflict.startTime)} to ${formatShort12h(conflictEnd)} on ${formatReadableDate(date)}. Choose a different time.`
      );
      return;
    }
    const cleanedPlate = vehicleNumber.trim().toUpperCase();
    if (cleanedPlate.length < 4) {
      setError('Please enter a valid Vehicle Number (e.g., KA 01 AB 1234).');
      return;
    }

    setError('');
    const newBooking = onConfirm({
      slot,
      date,
      startTime,
      endTime,
      durationHours: calc.totalHours,
      vehicleType: slot.vehicleTypes[0] || 'Sedan',
      vehiclePlate: cleanedPlate,
      totalPrice: calc.totalPrice,
    });
    setConfirmedBooking(newBooking);
  };

  const bayNumber = slot.bayNumber || `P-${slot.id.replace(/\D/g, '').slice(-2) || '01'}`;
  const societyName = slot.societyName || slot.area || slot.title;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl animate-slide-up sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur transition hover:bg-white hover:text-slate-950"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedBooking ? (
          <div className="p-6 text-center sm:p-7">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
              Booking Confirmed!
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your slot is marked as <strong>Booked</strong> for this time and saved to localStorage.
            </p>

            {/* Prominent Booking Confirmation ID */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Confirmation ID
              </span>
              <span className="font-display text-lg font-extrabold tracking-wide text-emerald-900">
                {confirmedBooking.id}
              </span>
            </div>

            {/* Digital Pass */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/70 p-4 text-left">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    <Hash className="h-3 w-3" />
                    Slot {bayNumber} · {societyName}
                  </span>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {formatReadableDate(confirmedBooking.date)} ·{' '}
                    {formatShort12h(confirmedBooking.startTime)}–
                    {formatShort12h(confirmedBooking.endTime)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {confirmedBooking.durationHours}{' '}
                    {confirmedBooking.durationHours === 1 ? 'hr' : 'hrs'} · Vehicle{' '}
                    <span className="font-bold text-slate-900">{confirmedBooking.vehiclePlate}</span>
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-900 ring-1 ring-emerald-200">
                    <KeyRound className="h-3.5 w-3.5 text-emerald-600" />
                    Gate PIN:{' '}
                    <span className="tracking-widest text-emerald-700">
                      {confirmedBooking.accessPin}
                    </span>
                  </div>
                </div>
                <QrPass seed={`${confirmedBooking.id}-${confirmedBooking.accessPin}`} size={86} />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-emerald-200/70 pt-2.5 text-xs">
                <span className="text-slate-600">Total Amount</span>
                <span className="font-display text-base font-extrabold text-emerald-800">
                  ₹{confirmedBooking.totalPrice}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewBookings();
                }}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                My Bookings
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <BayArtwork themeId={slot.theme} bayCode={bayNumber} className="h-32">
              <div className="absolute inset-x-4 bottom-3 pr-16">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <MapPin className="h-3 w-3" />
                    {slot.area}, {slot.city}
                  </span>
                  <span className="rounded-full bg-slate-950/65 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                    Slot {bayNumber}
                  </span>
                </div>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-display text-lg font-extrabold leading-tight text-white drop-shadow-sm"
                >
                  {societyName}
                </h2>
              </div>
            </BayArtwork>

            <div className="space-y-4 p-5 sm:p-6">
              {/* Available window notice */}
              <div className="flex items-center justify-between rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                  <Clock className="h-3.5 w-3.5 text-emerald-600" />
                  Owner&apos;s window: {formatTimeWindow(slot)}
                </span>
                <span className="font-bold text-emerald-900">₹{slot.pricePerHour}/hr</span>
              </div>

              {/* Date */}
              <label className="block">
                <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                  Booking Date
                </span>
                <input
                  type="date"
                  min={getTodayISO()}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setError('');
                  }}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                />
              </label>

              {/* Start Time & End Time */}
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-emerald-600" />
                    Start Time
                  </span>
                  <input
                    type="time"
                    min={windowStart}
                    max={windowEnd}
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value);
                      setError('');
                    }}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-emerald-600" />
                    End Time
                  </span>
                  <input
                    type="time"
                    min={windowStart}
                    max={windowEnd}
                    value={endTime}
                    onChange={(e) => {
                      setEndTime(e.target.value);
                      setError('');
                    }}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                  />
                </label>
              </div>

              {/* Already booked slots hint */}
              {activeSlotBookingsOnDate.length > 0 && (
                <div className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800 ring-1 ring-amber-200/70">
                  <span className="font-bold">Booked on this date: </span>
                  {activeSlotBookingsOnDate
                    .map((b) => {
                      const be =
                        b.endTime ||
                        minutesToHHMM(
                          toMinutes(b.startTime) + Math.round((b.durationHours || 1) * 60)
                        );
                      return `${formatShort12h(b.startTime)}–${formatShort12h(be)}`;
                    })
                    .join(', ')}
                </div>
              )}

              {/* Vehicle Number */}
              <label className="block">
                <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Car className="h-3.5 w-3.5 text-emerald-600" />
                  Vehicle Number <span className="text-rose-500">*</span>
                </span>
                <input
                  type="text"
                  value={vehicleNumber}
                  onChange={(e) => {
                    setVehicleNumber(e.target.value);
                    setError('');
                  }}
                  placeholder="e.g. KA 01 AB 1234"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold uppercase tracking-wide text-slate-900 placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                />
              </label>

              {error && (
                <p className="flex items-start gap-1.5 rounded-xl bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              {/* Live Calculation Summary */}
              <div className="rounded-2xl bg-slate-50 p-3.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Total Hours</span>
                  <span className="font-bold text-slate-900">
                    {calc.totalHours > 0
                      ? `${calc.totalHours} ${calc.totalHours === 1 ? 'hr' : 'hrs'}`
                      : '—'}
                  </span>
                </div>
                <div className="mt-1.5 flex justify-between text-slate-600">
                  <span>Rate</span>
                  <span className="font-medium text-slate-900">
                    {calc.totalHours > 0
                      ? `${calc.totalHours} × ₹${slot.pricePerHour}/hr`
                      : `₹${slot.pricePerHour}/hr`}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-200 pt-2.5">
                  <span className="font-bold text-slate-900">Total Price</span>
                  <span className="font-display text-xl font-extrabold text-emerald-700">
                    ₹{calc.totalPrice}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
              >
                <ShieldCheck className="h-4 w-4" />
                Confirm Booking · ₹{calc.totalPrice}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
