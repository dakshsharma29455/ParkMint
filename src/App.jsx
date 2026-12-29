import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import Navbar from './components/Navbar';
import FindParking from './components/FindParking';
import ListSlot from './components/ListSlot';
import MyBookings from './components/MyBookings';
import BookingModal from './components/BookingModal';
import Toast from './components/Toast';
import {
  loadBookings,
  loadSlots,
  resetDemoData,
  saveBookings,
  saveSlots,
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState('find');
  const [searchQuery, setSearchQuery] = useState('');
  const [slots, setSlots] = useState(() => loadSlots());
  const [bookings, setBookings] = useState(() => loadBookings());
  const [selectedSlotForBooking, setSelectedSlotForBooking] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    saveSlots(slots);
  }, [slots]);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (title, message = '', type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ title, message, type });
    toastTimer.current = setTimeout(() => {
      setToast(null);
    }, 3600);
  };

  const handleConfirmBooking = (details) => {
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: bookingId,
      slotId: details.slot.id,
      slotTitle: details.slot.societyName || details.slot.title,
      bayNumber: details.slot.bayNumber,
      area: details.slot.area,
      city: details.slot.city,
      address: details.slot.address,
      hostName: details.slot.hostName,
      date: details.date,
      startTime: details.startTime,
      endTime: details.endTime,
      durationHours: details.durationHours,
      vehicleType: details.vehicleType,
      vehiclePlate: details.vehiclePlate,
      evAddon: false,
      basePrice: details.totalPrice,
      platformFee: 0,
      evFee: 0,
      totalPrice: details.totalPrice,
      accessPin: pin,
      status: 'active',
      createdAt: new Date().toISOString(),
      instructions: details.slot.instructions,
      theme: details.slot.theme,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSlots((prev) =>
      prev.map((s) =>
        s.id === details.slot.id
          ? {
              ...s,
              bookedWindows: [
                ...(s.bookedWindows || []),
                {
                  bookingId,
                  date: details.date,
                  startTime: details.startTime,
                  endTime: details.endTime,
                },
              ],
            }
          : s
      )
    );
    showToast('Booking confirmed!', `ID ${bookingId} saved · Slot marked Booked for ${details.startTime}–${details.endTime}.`);
    return newBooking;
  };

  const handleCreateSlot = (newSlot) => {
    setSlots((prev) => [newSlot, ...prev]);
    setActiveTab('find');
    setSearchQuery('');
    showToast(
      'Slot published live!',
      `"${newSlot.title}" is now visible in Find Parking.`
    );
  };

  const handleCancelBooking = (bookingId) => {
    const target = bookings.find((b) => b.id === bookingId);
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    if (target) {
      setSlots((prev) =>
        prev.map((s) =>
          s.id === target.slotId
            ? {
                ...s,
                bookedWindows: (s.bookedWindows || []).filter(
                  (bw) => bw.bookingId !== bookingId
                ),
              }
            : s
        )
      );
    }
    showToast('Booking cancelled', `Reservation ${bookingId} has been cancelled.`, 'info');
  };

  const handleToggleSlotAvailability = (slotId) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, available: !s.available } : s))
    );
    showToast('Listing updated', 'Availability status saved to local storage.', 'info');
  };

  const handleDeleteUserSlot = (slotId) => {
    setSlots((prev) => prev.filter((s) => s.id !== slotId));
    showToast('Listing removed', 'Your parking slot has been deleted.', 'info');
  };

  const handleResetDemo = () => {
    const fresh = resetDemoData();
    setSlots(fresh.slots);
    setBookings(fresh.bookings);
    setSearchQuery('');
    setActiveTab('find');
    showToast('Demo data restored', 'Sample metro parking slots and bookings reloaded.', 'info');
  };

  const activeBookingCount = bookings.filter((b) => b.status === 'active').length;
  const userSlots = slots.filter((s) => s.isUserListing);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeBookingCount={activeBookingCount}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        {activeTab === 'find' && (
          <FindParking
            slots={slots}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={() => setSearchQuery('')}
            onBookSlot={setSelectedSlotForBooking}
            onSwitchToList={() => setActiveTab('list')}
          />
        )}

        {activeTab === 'list' && <ListSlot onCreateSlot={handleCreateSlot} />}

        {activeTab === 'bookings' && (
          <MyBookings
            bookings={bookings}
            userSlots={userSlots}
            onCancelBooking={handleCancelBooking}
            onToggleSlotAvailability={handleToggleSlotAvailability}
            onDeleteUserSlot={handleDeleteUserSlot}
            onGoFind={() => setActiveTab('find')}
            onGoList={() => setActiveTab('list')}
          />
        )}
      </main>

      <footer className="mt-8 border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-slate-800">
              Park<span className="text-emerald-600">MINT</span>
            </span>
            <span>·</span>
            <span>Peer-to-peer urban parking demo · Persisted in localStorage</span>
          </div>
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
        </div>
      </footer>

      {selectedSlotForBooking && (
        <BookingModal
          slot={selectedSlotForBooking}
          existingBookings={bookings}
          onClose={() => setSelectedSlotForBooking(null)}
          onConfirm={handleConfirmBooking}
          onViewBookings={() => setActiveTab('bookings')}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
