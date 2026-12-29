export const CITIES = ['All Cities', 'Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad'];

export const VEHICLE_TYPES = [
  { id: 'All', label: 'All Vehicles' },
  { id: 'Hatchback', label: 'Hatchback' },
  { id: 'Sedan', label: 'Sedan' },
  { id: 'SUV', label: 'SUV' },
  { id: '2-Wheeler', label: '2-Wheeler' },
  { id: 'EV', label: 'EV Ready' },
];

export const AMENITIES_LIST = [
  'Covered',
  'EV Charger',
  'CCTV',
  'Security Guard',
  '24/7 Access',
  'Automated Gate',
  'Well-Lit',
  'Valet Assist',
];

export const BAY_THEMES = [
  {
    id: 'emerald',
    label: 'Covered Mint',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
    accent: '#a7f3d0',
  },
  {
    id: 'slate',
    label: 'Basement Pro',
    gradient: 'from-slate-800 via-slate-700 to-emerald-800',
    accent: '#6ee7b7',
  },
  {
    id: 'sky',
    label: 'Rooftop Open',
    gradient: 'from-sky-600 via-teal-600 to-emerald-600',
    accent: '#bae6fd',
  },
  {
    id: 'indigo',
    label: 'EV Hub',
    gradient: 'from-indigo-700 via-slate-800 to-teal-700',
    accent: '#5eead4',
  },
];

export const INITIAL_SLOTS = [
  {
    id: 'pm-101',
    title: 'Indiranagar 100ft Rd Covered Bay',
    societyName: 'Indiranagar Residency',
    area: 'Indiranagar',
    city: 'Bengaluru',
    address: '12th Main, near 100 Feet Road Metro Exit',
    bayNumber: 'B1-04',
    pricePerHour: 60,
    dailyCap: 380,
    vehicleTypes: ['Sedan', 'SUV', 'EV'],
    amenities: ['Covered', 'EV Charger', 'CCTV', '24/7 Access'],
    availableFrom: '00:00',
    availableUntil: '23:59',
    availability: '24/7 Available',
    available: true,
    distanceKm: 0.4,
    rating: 4.9,
    reviews: 128,
    hostName: 'Rohan Mehta',
    hostVerified: true,
    spotsLeft: 2,
    theme: 'emerald',
    instructions: 'Enter via the silver sliding gate beside Blue Tokai. Use your ParkMINT PIN on the keypad.',
    mapPos: { x: 26, y: 34 },
    isUserListing: false,
  },
  {
    id: 'pm-102',
    title: 'Koramangala 4th Block Driveway',
    societyName: 'Sobha Meadows',
    area: 'Koramangala',
    city: 'Bengaluru',
    address: '80 Feet Road, Opp. Sony World Signal',
    bayNumber: 'G-12',
    pricePerHour: 45,
    dailyCap: 290,
    vehicleTypes: ['Hatchback', 'Sedan', '2-Wheeler'],
    amenities: ['Covered', 'CCTV', 'Well-Lit', 'Security Guard'],
    availableFrom: '06:00',
    availableUntil: '23:30',
    availability: '6 AM–11:30 PM',
    available: true,
    distanceKm: 1.1,
    rating: 4.7,
    reviews: 84,
    hostName: 'Ananya Nair',
    hostVerified: true,
    spotsLeft: 1,
    theme: 'slate',
    instructions: 'Ring the caretaker bell at Gate B and mention your ParkMINT booking code.',
    mapPos: { x: 48, y: 62 },
    isUserListing: false,
  },
  {
    id: 'pm-103',
    title: 'Bandra West Pali Hill Private Spot',
    societyName: 'Pali Crest Towers',
    area: 'Bandra West',
    city: 'Mumbai',
    address: 'Carter Road Link, 2 mins from Pali Naka',
    bayNumber: 'B2-14',
    pricePerHour: 95,
    dailyCap: 590,
    vehicleTypes: ['Sedan', 'SUV', 'EV'],
    amenities: ['Covered', 'EV Charger', 'Automated Gate', 'Security Guard', '24/7 Access'],
    availableFrom: '00:00',
    availableUntil: '23:59',
    availability: '24/7 Available',
    available: true,
    distanceKm: 0.6,
    rating: 4.95,
    reviews: 214,
    hostName: 'Kabir Malhotra',
    hostVerified: true,
    spotsLeft: 3,
    theme: 'indigo',
    instructions: 'Basement Level 2, Bay #B2-14. Fast 7.4kW Type-2 charger available on the pillar.',
    mapPos: { x: 70, y: 28 },
    isUserListing: false,
  },
  {
    id: 'pm-104',
    title: 'Lower Parel High-Street Valet Bay',
    societyName: 'Lodha One Parel',
    area: 'Lower Parel',
    city: 'Mumbai',
    address: 'Senapati Bapat Marg, near Phoenix Mills',
    bayNumber: 'P3-09',
    pricePerHour: 80,
    dailyCap: 490,
    vehicleTypes: ['Hatchback', 'Sedan', 'SUV'],
    amenities: ['Covered', 'CCTV', 'Valet Assist', 'Well-Lit'],
    availableFrom: '08:00',
    availableUntil: '22:00',
    availability: '8 AM–10 PM',
    available: true,
    distanceKm: 1.4,
    rating: 4.8,
    reviews: 162,
    hostName: 'Sneha Joshi',
    hostVerified: true,
    spotsLeft: 2,
    theme: 'slate',
    instructions: 'Hand your booking pass to the security desk at Tower 2 ramp entrance.',
    mapPos: { x: 78, y: 66 },
    isUserListing: false,
  },
  {
    id: 'pm-105',
    title: 'Connaught Place Outer Circle Lot',
    societyName: 'Block M Courtyard',
    area: 'Connaught Place',
    city: 'Delhi NCR',
    address: 'Block M Lane, 300m from Rajiv Chowk Gate 4',
    bayNumber: 'M-03',
    pricePerHour: 55,
    dailyCap: 340,
    vehicleTypes: ['Hatchback', '2-Wheeler', 'EV'],
    amenities: ['EV Charger', 'CCTV', 'Security Guard', 'Well-Lit'],
    availableFrom: '07:00',
    availableUntil: '23:00',
    availability: '7 AM–11 PM',
    available: true,
    distanceKm: 0.8,
    rating: 4.6,
    reviews: 95,
    hostName: 'Vikramaditya Singh',
    hostVerified: true,
    spotsLeft: 4,
    theme: 'sky',
    instructions: 'Park in marked green Mint bays (#3 to #6) right behind the corner ATM.',
    mapPos: { x: 35, y: 22 },
    isUserListing: false,
  },
  {
    id: 'pm-106',
    title: 'Cyber Hub Executive Stilt Slot',
    societyName: 'DLF Gateway Stilt',
    area: 'DLF Cyber City',
    city: 'Delhi NCR',
    address: 'Phase 2, walking distance to Rapid Metro',
    bayNumber: 'S1-18',
    pricePerHour: 70,
    dailyCap: 420,
    vehicleTypes: ['Sedan', 'SUV', 'EV'],
    amenities: ['Covered', 'EV Charger', 'Automated Gate', 'CCTV', '24/7 Access'],
    availableFrom: '00:00',
    availableUntil: '23:59',
    availability: '24/7 Available',
    available: true,
    distanceKm: 1.8,
    rating: 4.85,
    reviews: 141,
    hostName: 'Priya Kapoor',
    hostVerified: true,
    spotsLeft: 2,
    theme: 'emerald',
    instructions: 'Automated boom barrier opens with your 4-digit access PIN.',
    mapPos: { x: 56, y: 39 },
    isUserListing: false,
  },
  {
    id: 'pm-107',
    title: 'HITEC City Mindspace Bay',
    societyName: 'Mindspace Enclave',
    area: 'HITEC City',
    city: 'Hyderabad',
    address: 'Raheja Mindspace Link Rd, Opp. Metro Pillar',
    bayNumber: 'A-21',
    pricePerHour: 35,
    dailyCap: 220,
    vehicleTypes: ['Hatchback', '2-Wheeler'],
    amenities: ['Covered', 'Well-Lit', '24/7 Access'],
    availableFrom: '09:00',
    availableUntil: '19:00',
    availability: '9 AM–7 PM',
    available: true,
    distanceKm: 0.9,
    rating: 4.75,
    reviews: 63,
    hostName: 'Arjun Reddy',
    hostVerified: false,
    spotsLeft: 5,
    theme: 'sky',
    instructions: 'Take the first left past the cafe. Green painted kerb marks your reserved spot.',
    mapPos: { x: 20, y: 68 },
    isUserListing: false,
  },
  {
    id: 'pm-108',
    title: 'Jubilee Hills Road 36 Shaded Driveway',
    societyName: 'Jubilee Crest Villas',
    area: 'Jubilee Hills',
    city: 'Hyderabad',
    address: 'Road No. 36, beside Peddamma Metro Station',
    bayNumber: 'J-02',
    pricePerHour: 50,
    dailyCap: 310,
    vehicleTypes: ['Sedan', 'SUV'],
    amenities: ['Covered', 'CCTV', 'Security Guard', 'Well-Lit'],
    availableFrom: '09:00',
    availableUntil: '19:00',
    availability: '9 AM–7 PM',
    available: true,
    distanceKm: 1.5,
    rating: 4.88,
    reviews: 77,
    hostName: 'Meera Rao',
    hostVerified: true,
    spotsLeft: 1,
    theme: 'indigo',
    instructions: 'Enter the white residential porch gate. Guard will guide you to Bay J-02.',
    mapPos: { x: 64, y: 78 },
    isUserListing: false,
  },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'BK-9042',
    slotId: 'pm-101',
    slotTitle: 'Indiranagar 100ft Rd Covered Bay',
    area: 'Indiranagar',
    city: 'Bengaluru',
    address: '12th Main, near 100 Feet Road Metro Exit',
    hostName: 'Rohan Mehta',
    date: getTodayISO(),
    startTime: '18:00',
    durationHours: 3,
    vehicleType: 'EV',
    vehiclePlate: 'KA 01 MJ 4821',
    evAddon: true,
    basePrice: 180,
    platformFee: 15,
    evFee: 60,
    totalPrice: 255,
    accessPin: '7429',
    status: 'active',
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    instructions: 'Enter via the silver sliding gate beside Blue Tokai. Use your ParkMINT PIN on the keypad.',
    theme: 'emerald',
  },
  {
    id: 'BK-8817',
    slotId: 'pm-103',
    slotTitle: 'Bandra West Pali Hill Private Spot',
    area: 'Bandra West',
    city: 'Mumbai',
    address: 'Carter Road Link, 2 mins from Pali Naka',
    hostName: 'Kabir Malhotra',
    date: getOffsetDateISO(-3),
    startTime: '10:30',
    durationHours: 4,
    vehicleType: 'Car',
    vehiclePlate: 'MH 02 DN 9130',
    evAddon: false,
    basePrice: 380,
    platformFee: 15,
    evFee: 0,
    totalPrice: 395,
    accessPin: '3914',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    instructions: 'Basement Level 1, Bay #B-14. Fast 7.4kW Type-2 charger available on the pillar.',
    theme: 'indigo',
  },
];

export function getTodayISO() {
  const now = new Date();
  return formatDateISO(now);
}

export function getOffsetDateISO(dayOffset) {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  return formatDateISO(d);
}

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function formatEndTime(startTime, durationHours) {
  if (!startTime) return '';
  const [hh, mm] = startTime.split(':').map(Number);
  const totalMin = hh * 60 + mm + durationHours * 60;
  const endH = Math.floor(totalMin / 60) % 24;
  const endM = totalMin % 60;
  return `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
}

export function formatShort12h(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return hhmm || '';
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export function formatTimeWindow(slot) {
  if (slot.availableFrom && slot.availableUntil) {
    if (slot.availableFrom === '00:00' && slot.availableUntil === '23:59') {
      return '24/7 Open';
    }
    return `${formatShort12h(slot.availableFrom)}–${formatShort12h(slot.availableUntil)}`;
  }
  return slot.availability || '24/7 Open';
}

export function isSlotAvailableNow(slot) {
  if (!slot.available) return false;
  if (!slot.availableFrom || !slot.availableUntil) return true;
  if (slot.availableFrom === '00:00' && slot.availableUntil === '23:59') return true;
  const now = new Date();
  const currentMin = now.getHours() * 60 + now.getMinutes();
  const [fh, fm] = slot.availableFrom.split(':').map(Number);
  const [th, tm] = slot.availableUntil.split(':').map(Number);
  const fromMin = fh * 60 + fm;
  const toMin = th * 60 + tm;
  return currentMin >= fromMin && currentMin <= toMin;
}
