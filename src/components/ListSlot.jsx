import { useState } from 'react';
import {
  PlusCircle,
  TrendingUp,
  MapPin,
  ShieldCheck,
  Clock,
  Sparkles,
  Car,
  Hash,
  User,
  IndianRupee,
  AlertCircle,
} from 'lucide-react';
import { BAY_THEMES, CITIES } from '../data/mockData';
import BayArtwork from './BayArtwork';

const CITY_OPTIONS = CITIES.filter((c) => c !== 'All Cities');
const VEHICLE_OPTIONS = ['Hatchback', 'Sedan', 'SUV', '2-Wheeler'];

function timeToMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return 0;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export default function ListSlot({ onCreateSlot }) {
  const [ownerName, setOwnerName] = useState('');
  const [societyArea, setSocietyArea] = useState('');
  const [city, setCity] = useState(CITY_OPTIONS[0]);
  const [slotNumber, setSlotNumber] = useState('');
  const [availableFrom, setAvailableFrom] = useState('09:00');
  const [availableUntil, setAvailableUntil] = useState('19:00');
  const [hourlyRate, setHourlyRate] = useState('50');
  const [vehicleType, setVehicleType] = useState('Sedan');
  const [theme, setTheme] = useState('emerald');
  const [fieldErrors, setFieldErrors] = useState({});

  const numericRate = Number(hourlyRate) || 0;
  const openHours = Math.max(
    0,
    (timeToMinutes(availableUntil) - timeToMinutes(availableFrom)) / 60
  );
  // Conservative host earnings estimate (65% utilization across 22 weekdays, 10% platform fee)
  const monthlyEstimate = Math.round(numericRate * Math.min(openHours, 10) * 0.65 * 22 * 0.9);

  const clearError = (key) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validate = () => {
    const errors = {};
    if (!ownerName.trim() || ownerName.trim().length < 2) {
      errors.ownerName = 'Enter the owner name (at least 2 characters).';
    }
    if (!societyArea.trim() || societyArea.trim().length < 3) {
      errors.societyArea = 'Enter a valid society or area name.';
    }
    if (!slotNumber.trim()) {
      errors.slotNumber = 'Enter your parking slot number (e.g., B2-14).';
    }
    if (!availableFrom) {
      errors.availableFrom = 'Select a start time.';
    }
    if (!availableUntil) {
      errors.availableUntil = 'Select an end time.';
    }
    if (availableFrom && availableUntil && timeToMinutes(availableUntil) <= timeToMinutes(availableFrom)) {
      errors.availableUntil = 'End time must be after start time.';
    }
    const rateVal = Number(hourlyRate);
    if (!hourlyRate || Number.isNaN(rateVal) || rateVal < 10 || rateVal > 1000) {
      errors.hourlyRate = 'Enter an hourly rate between ₹10 and ₹1,000.';
    }
    if (!VEHICLE_OPTIONS.includes(vehicleType)) {
      errors.vehicleType = 'Please select a vehicle type.';
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const cleanRate = Math.round(Number(hourlyRate));
    const cleanSlotNum = slotNumber.trim().toUpperCase();
    const cleanArea = societyArea.trim();
    const cleanOwner = ownerName.trim();
    const computedDailyCap = Math.max(
      cleanRate * 2,
      Math.round(cleanRate * Math.min(Math.max(openHours, 4), 8) * 0.85)
    );

    const newSlot = {
      id: `pm-user-${Date.now().toString().slice(-5)}`,
      title: `${cleanArea} · Slot ${cleanSlotNum}`,
      societyName: cleanArea,
      area: cleanArea,
      city,
      address: `${cleanArea}, Bay ${cleanSlotNum}`,
      bayNumber: cleanSlotNum,
      pricePerHour: cleanRate,
      dailyCap: computedDailyCap,
      vehicleTypes: [vehicleType],
      amenities: ['Covered', 'Well-Lit', 'CCTV'],
      availableFrom,
      availableUntil,
      availability: `${availableFrom} – ${availableUntil}`,
      available: true,
      distanceKm: Number((0.3 + Math.random() * 1.4).toFixed(1)),
      rating: 5.0,
      reviews: 1,
      hostName: cleanOwner,
      hostVerified: true,
      spotsLeft: 1,
      theme,
      instructions: `Park inside ${cleanArea} at designated bay ${cleanSlotNum}. Present your ParkMINT QR pass at the gate.`,
      mapPos: {
        x: Math.floor(18 + Math.random() * 64),
        y: Math.floor(20 + Math.random() * 54),
      },
      isUserListing: true,
    };

    onCreateSlot(newSlot);

    // Reset form to clean defaults
    setOwnerName('');
    setSocietyArea('');
    setSlotNumber('');
    setAvailableFrom('09:00');
    setAvailableUntil('19:00');
    setHourlyRate('50');
    setVehicleType('Sedan');
    setFieldErrors({});
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-700 to-slate-900 p-5 text-white shadow-lg sm:p-7">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100">
              <Sparkles className="h-3.5 w-3.5" />
              Turn your unused slot into monthly income
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              List My Slot
            </h1>
            <p className="mt-1.5 text-sm text-emerald-50/90">
              Add your society bay details below. Once published, it saves to localStorage and goes live in Find Parking immediately.
            </p>
          </div>
          <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-md ring-1 ring-white/20 md:min-w-[230px]">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-200">
              <TrendingUp className="h-4 w-4" />
              Est. Monthly Payout
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">
              ₹{monthlyEstimate.toLocaleString('en-IN')}
              <span className="text-sm font-medium text-emerald-100">/mo</span>
            </p>
            <p className="mt-1 text-[11px] text-emerald-100/80">
              {openHours > 0 ? `${openHours.toFixed(1)} hrs/day window` : 'Adjust times to estimate'}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7"
        >
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Parking Slot Details</h2>
            <p className="text-xs text-slate-500">All fields are required to publish your listing.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Owner Name */}
            <label className="block sm:col-span-2">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <User className="h-3.5 w-3.5 text-emerald-600" />
                Owner Name <span className="text-rose-500">*</span>
              </span>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => {
                  setOwnerName(e.target.value);
                  clearError('ownerName');
                }}
                placeholder="e.g. Rohan Sharma"
                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
                  fieldErrors.ownerName
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10'
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
              />
              {fieldErrors.ownerName && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.ownerName}
                </p>
              )}
            </label>

            {/* Society / Area Name */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                Society / Area Name <span className="text-rose-500">*</span>
              </span>
              <input
                type="text"
                value={societyArea}
                onChange={(e) => {
                  setSocietyArea(e.target.value);
                  clearError('societyArea');
                }}
                placeholder="e.g. Prestige Palms, Indiranagar"
                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
                  fieldErrors.societyArea
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10'
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
              />
              {fieldErrors.societyArea && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.societyArea}
                </p>
              )}
            </label>

            {/* City */}
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">
                Metro City
              </span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
              >
                {CITY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            {/* Parking Slot Number */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Hash className="h-3.5 w-3.5 text-emerald-600" />
                Parking Slot Number <span className="text-rose-500">*</span>
              </span>
              <input
                type="text"
                value={slotNumber}
                onChange={(e) => {
                  setSlotNumber(e.target.value);
                  clearError('slotNumber');
                }}
                placeholder="e.g. B2-14"
                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm font-semibold uppercase tracking-wide text-slate-900 placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
                  fieldErrors.slotNumber
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10'
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
              />
              {fieldErrors.slotNumber && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.slotNumber}
                </p>
              )}
            </label>

            {/* Hourly Rate */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                Hourly Rate (₹) <span className="text-rose-500">*</span>
              </span>
              <input
                type="number"
                min="10"
                max="1000"
                step="5"
                value={hourlyRate}
                onChange={(e) => {
                  setHourlyRate(e.target.value);
                  clearError('hourlyRate');
                }}
                placeholder="e.g. 50"
                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
                  fieldErrors.hourlyRate
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10'
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
              />
              {fieldErrors.hourlyRate && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.hourlyRate}
                </p>
              )}
            </label>

            {/* Available From */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Clock className="h-3.5 w-3.5 text-emerald-600" />
                Available From <span className="text-rose-500">*</span>
              </span>
              <input
                type="time"
                value={availableFrom}
                onChange={(e) => {
                  setAvailableFrom(e.target.value);
                  clearError('availableFrom');
                  clearError('availableUntil');
                }}
                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 transition focus:bg-white focus:outline-none focus:ring-4 ${
                  fieldErrors.availableFrom
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10'
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
              />
              {fieldErrors.availableFrom && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.availableFrom}
                </p>
              )}
            </label>

            {/* Available Until */}
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Clock className="h-3.5 w-3.5 text-emerald-600" />
                Available Until <span className="text-rose-500">*</span>
              </span>
              <input
                type="time"
                value={availableUntil}
                onChange={(e) => {
                  setAvailableUntil(e.target.value);
                  clearError('availableUntil');
                }}
                className={`w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 transition focus:bg-white focus:outline-none focus:ring-4 ${
                  fieldErrors.availableUntil
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10'
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
              />
              {fieldErrors.availableUntil && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fieldErrors.availableUntil}
                </p>
              )}
            </label>
          </div>

          {/* Vehicle Type */}
          <div>
            <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Car className="h-3.5 w-3.5 text-emerald-600" />
              Vehicle Type <span className="text-rose-500">*</span>
            </span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {VEHICLE_OPTIONS.map((type) => {
                const active = vehicleType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setVehicleType(type);
                      clearError('vehicleType');
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
            {fieldErrors.vehicleType && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {fieldErrors.vehicleType}
              </p>
            )}
          </div>

          {/* Card Theme Picker */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              Listing Card Accent
            </span>
            <div className="grid grid-cols-4 gap-2">
              {BAY_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  title={t.label}
                  className={`h-8 rounded-xl bg-gradient-to-br ${t.gradient} transition ${
                    theme === t.id
                      ? 'ring-2 ring-emerald-600 ring-offset-2'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  aria-label={t.label}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
          >
            <PlusCircle className="h-4 w-4" />
            Publish Parking Slot
          </button>
        </form>

        {/* Live Driver Preview */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Live Driver Preview
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Instant Publish
              </span>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <BayArtwork
                themeId={theme}
                bayCode={slotNumber.trim().toUpperCase() || 'B2-14'}
                className="h-40"
              >
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-emerald-700 shadow-sm">
                    ● 1 left
                  </span>
                  <span className="rounded-full bg-amber-400/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm">
                    Your Listing
                  </span>
                </div>
              </BayArtwork>

              <div className="p-4">
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>
                    {societyArea.trim() || 'Society / Area'}, {city}
                  </span>
                </div>
                <h4 className="mt-1 font-display text-base font-bold text-slate-900">
                  {societyArea.trim() || 'Your Society'} · Slot{' '}
                  {slotNumber.trim().toUpperCase() || 'B2-14'}
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">
                  Bay {slotNumber.trim().toUpperCase() || 'B2-14'} · Listed by{' '}
                  {ownerName.trim() || 'Owner Name'}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {availableFrom || '09:00'} – {availableUntil || '19:00'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Car className="h-3.5 w-3.5 text-slate-400" />
                    {vehicleType}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      ₹{numericRate || 0}
                      <span className="text-xs font-medium text-slate-500">/hr</span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {ownerName.trim() || 'Owner Name'}
                    </p>
                  </div>
                  <span className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white opacity-90">
                    Book Slot
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
