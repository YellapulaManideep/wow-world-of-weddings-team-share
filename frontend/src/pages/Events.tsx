import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Plus,
  Search,
  Filter,
  LayoutGrid,
  List,
  ChevronDown,
  ArrowUpDown,
  X,
} from 'lucide-react';
import EventCard, { EventItem } from '../components/events/EventCard';
import Modal from '../components/events/Modal';
import StatsCard from '../components/events/StatsCard';

const initialEvents: EventItem[] = [
  {
    id: 'event-01',
    title: 'Anika & Rohan Wedding',
    description: 'A joyful ceremony with cultural rituals, floral décor, and live music for close family and friends.',
    category: 'Ceremony',
    type: 'Wedding',
    date: '2026-08-14',
    time: '5:30 PM',
    location: 'Lotus Gardens, Udaipur',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    budget: 32000,
    confirmedGuests: 145,
    totalGuests: 190,
  },
  {
    id: 'event-02',
    title: 'Mehendi Night for Priya',
    description: 'Colorful pre-wedding celebrations with henna artists, dancers, and family performances.',
    category: 'Mehendi',
    type: 'Mehendi',
    date: '2026-07-21',
    time: '7:00 PM',
    location: 'Royal Lawn, Jaipur',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80',
    budget: 14500,
    confirmedGuests: 110,
    totalGuests: 140,
  },
  {
    id: 'event-03',
    title: 'Sangeet Celebration',
    description: 'An evening of music, dance, and gourmet cuisine for the wedding party and guests.',
    category: 'Sangeet',
    type: 'Sangeet',
    date: '2026-08-10',
    time: '8:00 PM',
    location: 'Lakeview Terrace, Goa',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    budget: 28500,
    confirmedGuests: 98,
    totalGuests: 130,
  },
  {
    id: 'event-04',
    title: 'Destination Reception',
    description: 'An elegant beachfront reception with sunset views, cocktails, and live entertainment.',
    category: 'Reception',
    type: 'Reception',
    date: '2026-09-18',
    time: '6:30 PM',
    location: 'Ocean Pearl Resort, Goa',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80',
    budget: 37000,
    confirmedGuests: 180,
    totalGuests: 220,
  },
  {
    id: 'event-05',
    title: 'Haldi Ceremony',
    description: 'A warm family gathering with colorful décor, incense, and traditional haldi rituals.',
    category: 'Haldi',
    type: 'Haldi',
    date: '2026-08-12',
    time: '11:00 AM',
    location: 'Heritage Villa, Jodhpur',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=1200&q=80',
    budget: 12500,
    confirmedGuests: 62,
    totalGuests: 80,
  },
  {
    id: 'event-06',
    title: 'Engagement Soiree',
    description: 'A refined engagement party with floral installations, Champagne, and sunset photos.',
    category: 'Engagement',
    type: 'Engagement',
    date: '2026-07-05',
    time: '6:00 PM',
    location: 'Moonlight Banquet, Delhi',
    status: 'Completed',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    budget: 9800,
    confirmedGuests: 72,
    totalGuests: 75,
  },
  {
    id: 'event-07',
    title: 'Traditional Ceremony',
    description: 'A classical wedding event with handcrafted decor, rituals, and intimate family seating.',
    category: 'Luxury',
    type: 'Wedding',
    date: '2026-08-25',
    time: '4:00 PM',
    location: 'Marigold Estate, Udaipur',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=80',
    budget: 41500,
    confirmedGuests: 210,
    totalGuests: 250,
  },
  {
    id: 'event-08',
    title: 'Post-Wedding Brunch',
    description: 'A relaxed brunch with family, floral tablescapes, and live acoustic music.',
    category: 'Brunch',
    type: 'Reception',
    date: '2026-09-20',
    time: '11:00 AM',
    location: 'Sunrise Garden, Chennai',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1499696015490-9af4cedeb8c9?auto=format&fit=crop&w=1200&q=80',
    budget: 15600,
    confirmedGuests: 84,
    totalGuests: 100,
  },
];

const eventTypes = ['All', 'Wedding', 'Reception', 'Engagement', 'Sangeet', 'Mehendi', 'Haldi'];
const statusFilters = ['All', 'Upcoming', 'In Progress', 'Completed', 'Cancelled'];
const sortOptions = ['Upcoming', 'Newest', 'Oldest', 'Date'] as const;

function formatCurrency(value: number) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDetailDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const eventImageMap: Record<string, string> = {
  Wedding: 'https://images.unsplash.com/photo-1515991981163-10c5e3ef2f0e?auto=format&fit=crop&w=1200&q=80',
  Reception: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
  Engagement: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  Sangeet: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80',
  Mehendi: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80',
  Haldi: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80',
  Ceremony: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
  Brunch: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  Luxury: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
};

function getDefaultEventImage(type: string, category: string) {
  return eventImageMap[type] || eventImageMap[category] || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80';
}

const initialForm: Omit<EventItem, 'id'> = {
  title: '',
  description: '',
  category: 'Ceremony',
  type: 'Wedding',
  date: '',
  time: '6:00 PM',
  location: '',
  status: 'Upcoming',
  image: '',
  budget: 0,
  confirmedGuests: 0,
  totalGuests: 0,
};

export default function Events() {
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState<(typeof sortOptions)[number]>('Upcoming');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeModal, setActiveModal] = useState<'add' | 'edit' | 'details' | 'delete' | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [formState, setFormState] = useState<Omit<EventItem, 'id'>>(initialForm);
  const [formError, setFormError] = useState('');
  const [shareMessage, setShareMessage] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState<'type' | 'status' | 'sort' | null>(null);
  const filtersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: globalThis.MouseEvent) {
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) {
        setDropdownOpen(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredEvents = useMemo(() => {
    return events
      .filter((event: EventItem) => {
        const query = searchQuery.trim().toLowerCase();
        const matchesQuery = query
          ? event.title.toLowerCase().includes(query) || event.location.toLowerCase().includes(query)
          : true;
        const matchesType = selectedType === 'All' ? true : event.type === selectedType;
        const matchesStatus = selectedStatus === 'All' ? true : event.status === selectedStatus;
        return matchesQuery && matchesType && matchesStatus;
      })
      .sort((a: EventItem, b: EventItem) => {
        if (sortBy === 'Upcoming') {
          const priority: Record<EventItem['status'], number> = { Upcoming: 0, 'In Progress': 1, Completed: 2, Cancelled: 3 };
          const statusComparison = priority[a.status] - priority[b.status];
          if (statusComparison !== 0) return statusComparison;
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        }

        if (sortBy === 'Newest') {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        }

        if (sortBy === 'Oldest') {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        }

        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
  }, [events, searchQuery, selectedType, selectedStatus, sortBy]);

  const stats = useMemo(() => {
    const totalEvents = events.length;
    const totalGuests = events.reduce((sum: number, event: EventItem) => sum + event.totalGuests, 0);
    const confirmedGuests = events.reduce((sum: number, event: EventItem) => sum + event.confirmedGuests, 0);
    const upcomingEvents = events.filter((event: EventItem) => event.status === 'Upcoming').length;
    const totalBudget = events.reduce((sum: number, event: EventItem) => sum + event.budget, 0);
    return { totalEvents, totalGuests, confirmedGuests, upcomingEvents, totalBudget };
  }, [events]);

  const openAddModal = () => {
    setFormState(initialForm);
    setFormError('');
    setSelectedEvent(null);
    setActiveModal('add');
  };

  const openEditModal = (event: EventItem) => {
    setSelectedEvent(event);
    setFormState({
      title: event.title,
      description: event.description,
      category: event.category,
      type: event.type,
      status: event.status,
      date: event.date,
      time: event.time,
      location: event.location,
      image: event.image,
      budget: event.budget,
      confirmedGuests: event.confirmedGuests,
      totalGuests: event.totalGuests,
    });
    setFormError('');
    setActiveModal('edit');
  };

  const openDetailsModal = (event: EventItem) => {
    setSelectedEvent(event);
    setActiveModal('details');
  };

  const openDeleteModal = (event: EventItem) => {
    setSelectedEvent(event);
    setActiveModal('delete');
  };

  const handleSaveEvent = () => {
    if (!formState.title.trim() || !formState.date || !formState.location.trim()) {
      setFormError('Title, date, and location are required.');
      return;
    }

    if (formState.totalGuests <= 0) {
      setFormError('Total guest count must be greater than zero.');
      return;
    }

    const payload: EventItem = {
      id: selectedEvent ? selectedEvent.id : `event-${Math.random().toString(36).slice(2, 10)}`,
      title: formState.title.trim(),
      description: formState.description.trim(),
      category: formState.category,
      type: formState.type,
      date: formState.date,
      time: formState.time,
      location: formState.location.trim(),
      status: selectedEvent ? selectedEvent.status : 'Upcoming',
      image: selectedEvent?.image || formState.image || getDefaultEventImage(formState.type, formState.category),
      budget: formState.budget,
      confirmedGuests: formState.confirmedGuests,
      totalGuests: formState.totalGuests,
    };

    if (activeModal === 'edit' && selectedEvent) {
      setEvents((current: EventItem[]) => current.map((event: EventItem) => (event.id === selectedEvent.id ? payload : event)));
    } else {
      setEvents((current: EventItem[]) => [payload, ...current]);
    }

    setActiveModal(null);
  };

  const handleDeleteEvent = () => {
    if (!selectedEvent) return;
    setEvents((current: EventItem[]) => current.filter((event: EventItem) => event.id !== selectedEvent.id));
    setActiveModal(null);
    setSelectedEvent(null);
  };

  const handleDuplicateEvent = (event: EventItem) => {
    const duplicate: EventItem = {
      ...event,
      id: `event-${Math.random().toString(36).slice(2, 10)}`,
      title: `${event.title} Copy`,
    };
    setEvents((current: EventItem[]) => [duplicate, ...current]);
  };

  const handleShareEvent = async (event: EventItem) => {
    const shareUrl = `${window.location.origin}/app/events/${event.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareMessage('Event link copied to clipboard.');
    } catch {
      setShareMessage(`Share this link: ${shareUrl}`);
    }
    setTimeout(() => setShareMessage(''), 2800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Marriage Events</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">Manage ceremonies, receptions & guest lists with elegant planning and event oversight.</p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/5 transition hover:bg-slate-800"
        >
          <Plus size={18} /> New Event
        </button>
      </div>

      <section className="mb-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 xl:grid-cols-[1.8fr_1fr]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events by name or location"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
            />
          </div>

          <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-[1.4fr_1fr_1fr]" ref={filtersRef}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((current) => (current === 'type' ? null : 'type'))}
                className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300"
              >
                <span>{selectedType === 'All' ? 'Event Type' : selectedType}</span>
                <ChevronDown size={18} className="text-slate-400" />
              </button>
              {dropdownOpen === 'type' && (
                <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-3xl border border-slate-200 bg-white text-sm shadow-xl">
                  {eventTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setSelectedType(type);
                        setDropdownOpen(null);
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <span>{type}</span>
                      {selectedType === type ? <X size={16} className="text-slate-400" /> : null}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={filtersRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((current) => (current === 'status' ? null : 'status'))}
                className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300"
              >
                <span>{selectedStatus === 'All' ? 'Status' : selectedStatus}</span>
                <ChevronDown size={18} className="text-slate-400" />
              </button>
              {dropdownOpen === 'status' && (
                <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-3xl border border-slate-200 bg-white text-sm shadow-xl">
                  {statusFilters.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => {
                        setSelectedStatus(status);
                        setDropdownOpen(null);
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <span>{status}</span>
                      {selectedStatus === status ? <X size={16} className="text-slate-400" /> : null}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={filtersRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((current) => (current === 'sort' ? null : 'sort'))}
                className="flex w-full items-center justify-between rounded-3xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300"
              >
                <span>Sort by: {sortBy}</span>
                <ArrowUpDown size={18} className="text-slate-400" />
              </button>
              {dropdownOpen === 'sort' && (
                <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-3xl border border-slate-200 bg-white text-sm shadow-xl">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSortBy(option);
                        setDropdownOpen(null);
                      }}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <span>{option}</span>
                      {sortBy === option ? <X size={16} className="text-slate-400" /> : null}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 shadow-inner">
            <Filter className="text-slate-400" size={16} />
            <span>{filteredEvents.length} events found</span>
          </div>
          <div className="inline-flex overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold transition ${
                viewMode === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <LayoutGrid size={18} /> Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold transition ${
                viewMode === 'list' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <List size={18} /> List
            </button>
          </div>
        </div>
      </section>

      {shareMessage ? (
        <div className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-sm">{shareMessage}</div>
      ) : null}

      <section className="space-y-6">
        {filteredEvents.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center text-slate-600 shadow-sm">
            <p className="text-lg font-semibold text-slate-900">No results found</p>
            <p className="mt-2 text-sm">Try adjusting your search or filter settings to find events.</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid gap-6 xl:grid-cols-2' : 'space-y-6'}>
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                viewMode={viewMode}
                onViewDetails={openDetailsModal}
                onEdit={openEditModal}
                onDuplicate={handleDuplicateEvent}
                onDelete={openDeleteModal}
                onShare={handleShareEvent}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mt-8 grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
        <StatsCard title="Total Events" value={`${stats.totalEvents}`} accent="sky" description="Events" />
        <StatsCard title="Total Guests" value={`${stats.totalGuests}`} accent="emerald" description="Guests" />
        <StatsCard title="Confirmed Guests" value={`${stats.confirmedGuests}`} accent="amber" description="Confirmed" />
        <StatsCard title="Upcoming Events" value={`${stats.upcomingEvents}`} accent="slate" description="Upcoming" />
        <StatsCard title="Total Budget" value={formatCurrency(stats.totalBudget)} accent="rose" description="Budget" />
      </section>
                                                                                                                                                                                                                                       
      <Modal
        title={activeModal === 'add' ? 'Add New Event' : activeModal === 'edit' ? 'Edit Event' : activeModal === 'details' ? selectedEvent?.title ?? 'Event Details' : activeModal === 'delete' ? 'Delete Event' : ''}
        open={activeModal !== null}
        onClose={() => setActiveModal(null)}
        footer={
          activeModal === 'delete' ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteEvent}
                className="rounded-3xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500"
              >
                Delete Event
              </button>
            </div>
          ) : activeModal === 'details' ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEvent}
                className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {activeModal === 'edit' ? 'Save Changes' : 'Create Event'}
              </button>
            </div>
          )
        }
      >
        {activeModal === 'details' && selectedEvent ? (
          <div className="space-y-6">
            <img src={selectedEvent.image} alt={selectedEvent.title} className="h-72 w-full rounded-[1.75rem] object-cover" />
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Category</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{selectedEvent.category}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Date & Time</p>
                  <p className="mt-2 text-lg text-slate-900">{formatDetailDate(selectedEvent.date)} · {selectedEvent.time}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Location</p>
                  <p className="mt-2 text-lg text-slate-900">{selectedEvent.location}</p>
                </div>
              </div>
              <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Status</p>
                  <p className="mt-2 text-lg text-slate-900">{selectedEvent.status}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Guests</p>
                  <p className="mt-2 text-lg text-slate-900">{selectedEvent.confirmedGuests} confirmed • {selectedEvent.totalGuests} total</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500">Budget</p>
                  <p className="mt-2 text-lg text-slate-900">{formatCurrency(selectedEvent.budget)}</p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-slate-500">Description</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">{selectedEvent.description}</p>
            </div>
          </div>
        ) : activeModal === 'delete' && selectedEvent ? (
          <div className="space-y-5">
            <p className="text-sm leading-6 text-slate-600">
              Are you sure you want to remove <span className="font-semibold text-slate-900">{selectedEvent.title}</span>? This action cannot be undone.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Event Title</label>
                <input
                  value={formState.title}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setFormState((current) => ({ ...current, title: e.target.value }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                  placeholder="Event name"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Category</label>
                <input
                  value={formState.category}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setFormState((current) => ({
                    ...current,
                    category: e.target.value,
                    image: getDefaultEventImage(current.type, e.target.value),
                  }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                  placeholder="e.g., Ceremony"
                />
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Type</label>
                <select
                  value={formState.type}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormState((current) => ({
                    ...current,
                    type: e.target.value,
                    image: getDefaultEventImage(e.target.value, current.category),
                  }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                >
                  <option>Wedding</option>
                  <option>Reception</option>
                  <option>Engagement</option>
                  <option>Sangeet</option>
                  <option>Mehendi</option>
                  <option>Haldi</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Status</label>
                <select
                  value={formState.status}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormState((current) => ({ ...current, status: e.target.value as EventItem['status'] }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                >
                  <option>Upcoming</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Date</label>
                <input
                  type="date"
                  value={formState.date}
                  onChange={(e) => setFormState((current) => ({ ...current, date: e.target.value }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Time</label>
                <input
                  type="time"
                  value={formState.time}
                  onChange={(e) => setFormState((current) => ({ ...current, time: e.target.value }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Budget</label>
                <input
                  type="number"
                  value={formState.budget}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const value = e.target.value === '' ? 0 : Number(e.target.value);
                    setFormState((current) => ({ ...current, budget: Number.isNaN(value) ? 0 : value }));
                  }}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Location</label>
              <input
                value={formState.location}
                onChange={(e) => setFormState((current) => ({ ...current, location: e.target.value }))}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                placeholder="Ceremony location"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Description</label>
              <textarea
                value={formState.description}
                onChange={(e) => setFormState((current) => ({ ...current, description: e.target.value }))}
                rows={4}
                className="w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                placeholder="Add a short event description"
              />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Total Guests</label>
                <input
                  type="number"
                  value={formState.totalGuests === 0 ? '' : formState.totalGuests}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const value = e.target.value === '' ? 0 : Number(e.target.value);
                    setFormState((current) => ({ ...current, totalGuests: Number.isNaN(value) ? 0 : value }));
                  }}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Confirmed Guests</label>
                <input
                  type="number"
                  value={formState.confirmedGuests === 0 ? '' : formState.confirmedGuests}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const value = e.target.value === '' ? 0 : Number(e.target.value);
                    setFormState((current) => ({ ...current, confirmedGuests: Number.isNaN(value) ? 0 : value }));
                  }}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                />
              </div>
            </div>
            {formError ? <p className="rounded-3xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</p> : null}
          </div>
        )}
      </Modal>

    </div>
  );
}

// comment line
// ---------------
// --------------
// ---------------