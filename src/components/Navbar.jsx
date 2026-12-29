import { CalendarCheck, PlusCircle, Search, X, MapPin } from 'lucide-react';

const TABS = [
  { id: 'find', label: 'Find Parking', shortLabel: 'Find', icon: MapPin },
  { id: 'list', label: 'List My Slot', shortLabel: 'List Slot', icon: PlusCircle },
  { id: 'bookings', label: 'My Bookings', shortLabel: 'Bookings', icon: CalendarCheck },
];

export default function Navbar({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  activeBookingCount,
}) {
  const handleSearchFocus = () => {
    if (activeTab !== 'find') {
      onTabChange('find');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main desktop row / top mobile row */}
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onTabChange('find')}
            className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none group"
            aria-label="ParkMINT home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-600/25 transition-transform duration-200 group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 17V7h4.5a3.5 3.5 0 0 1 0 7H9" />
                <circle cx="17.5" cy="17.5" r="2.2" className="fill-emerald-200 stroke-none" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                Park<span className="text-emerald-600">MINT</span>
              </span>
              <span className="hidden text-[10px] font-medium tracking-wide text-slate-500 sm:block">
                Peer-to-peer metro parking
              </span>
            </span>
          </button>

          {/* Search Bar (Desktop & Tablet inline) */}
          <div className="hidden flex-1 max-w-md md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={handleSearchFocus}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activeTab !== 'find') onTabChange('find');
                }}
                placeholder="Search area, metro station, city, or EV..."
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Toggle Tabs (Desktop) */}
          <nav
            className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/90 p-1 lg:flex"
            aria-label="Primary navigation"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200/70'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {tab.id === 'bookings' && activeBookingCount > 0 && (
                    <span
                      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                        isActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {activeBookingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact mobile badge/button when nav drops below */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => onTabChange('list')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition sm:hidden ${
                activeTab === 'list'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70'
              }`}
            >
              + List
            </button>
            <div className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/90 p-1 sm:flex">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-white text-emerald-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.id === 'bookings' && activeBookingCount > 0 && (
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                        {activeBookingCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="pb-2.5 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={handleSearchFocus}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== 'find') onTabChange('find');
              }}
              placeholder="Search neighborhood, metro, city..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Toggle Tabs (Segmented control) */}
        <nav
          className="mb-2.5 grid grid-cols-3 gap-1 rounded-xl border border-slate-200/80 bg-slate-100/90 p-1 sm:hidden"
          aria-label="Mobile navigation"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200/60'
                    : 'text-slate-600'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
                {tab.id === 'bookings' && activeBookingCount > 0 && (
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">
                    {activeBookingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
