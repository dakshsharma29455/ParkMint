import { INITIAL_BOOKINGS, INITIAL_SLOTS } from '../data/mockData';

const SLOTS_KEY = 'parkmint_slots_v1';
const BOOKINGS_KEY = 'parkmint_bookings_v1';

export function loadSlots() {
  try {
    const raw = localStorage.getItem(SLOTS_KEY);
    if (!raw) {
      localStorage.setItem(SLOTS_KEY, JSON.stringify(INITIAL_SLOTS));
      return INITIAL_SLOTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_SLOTS;
  } catch {
    return INITIAL_SLOTS;
  }
}

export function saveSlots(slots) {
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify(slots));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(INITIAL_BOOKINGS));
      return INITIAL_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_BOOKINGS;
  } catch {
    return INITIAL_BOOKINGS;
  }
}

export function saveBookings(bookings) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetDemoData() {
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify(INITIAL_SLOTS));
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(INITIAL_BOOKINGS));
  } catch {
    // Ignore
  }
  return { slots: INITIAL_SLOTS, bookings: INITIAL_BOOKINGS };
}
