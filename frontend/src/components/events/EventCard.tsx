import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Clock,
  MapPin,
  MoreVertical,
  Eye,
  Edit3,
  Copy,
  Trash2,
  Share2,
} from 'lucide-react';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  category: string;
  type: string;
  date: string;
  time: string;
  location: string;
  status: 'Upcoming' | 'In Progress' | 'Completed' | 'Cancelled';
  image: string;
  budget: number;
  confirmedGuests: number;
  totalGuests: number;
}

interface EventCardProps {
  event: EventItem;
  viewMode: 'grid' | 'list';
  onViewDetails: (event: EventItem) => void;
  onEdit: (event: EventItem) => void;
  onDuplicate: (event: EventItem) => void;
  onDelete: (event: EventItem) => void;
  onShare: (event: EventItem) => void;
}

const statusStyles: Record<string, string> = {
  Upcoming: 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  Completed: 'bg-slate-100 text-slate-700',
  Cancelled: 'bg-rose-100 text-rose-700',
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EventCard({
  event,
  viewMode,
  onViewDetails,
  onEdit,
  onDuplicate,
  onDelete,
  onShare,
}: EventCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const progress = useMemo(() => {
    if (event.totalGuests === 0) return 0;
    return Math.min(100, Math.round((event.confirmedGuests / event.totalGuests) * 100));
  }, [event.confirmedGuests, event.totalGuests]);

  return (
    <article
      className={`group bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm transition-shadow duration-300 hover:shadow-xl ${
        viewMode === 'list' ? 'lg:flex lg:items-stretch' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${viewMode === 'list' ? 'lg:w-72 lg:flex-shrink-0' : 'h-60'}`}>
        <img
          src={event.image}
          alt={event.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-4 px-4 flex items-start justify-between">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${statusStyles[event.status]}`}>
            {event.status}
          </span>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur hover:bg-slate-100 transition"
              aria-label="Open actions"
            >
              <MoreVertical size={18} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-slate-200 bg-white shadow-xl ring-1 ring-slate-900/5 transition duration-200 ease-out opacity-100 scale-100">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit(event);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 size={16} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDuplicate(event);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Copy size={16} /> Duplicate
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onShare(event);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  <Share2 size={16} /> Share
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete(event);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-3 text-left text-sm text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <h3 className="text-xl font-semibold text-slate-900">{event.title}</h3>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
              {event.category}
            </span>
          </div>
          <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-slate-400" />
              <span>{formatDate(event.date)} · {event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-slate-400" />
              <span>{event.location}</span>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Confirmed Guests</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {event.confirmedGuests} / {event.totalGuests}
              </p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
              {progress}%
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onViewDetails(event)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <Eye size={16} /> View Details
          </button>
          <button
            type="button"
            onClick={() => onEdit(event)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            <Edit3 size={16} /> Edit
          </button>
        </div>
      </div>
    </article>
  );
}
