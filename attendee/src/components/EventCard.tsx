import type { Event } from '../types';
import { MapPin, Calendar, Users } from 'lucide-react';

interface EventCardProps {
  event: Event;
  onEdit?: (id: string) => void;
  onView?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function EventCard({ event, onEdit, onView, onDelete }: EventCardProps) {
  const eventDate = event.startDate ?? event.date;
  const formattedDate = eventDate
    ? new Date(eventDate).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Date unavailable';

  const statusColors: Record<string, string> = {
    draft: 'bg-yellow-100 text-yellow-700',
    published: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    ended: 'bg-gray-200 text-gray-700',
  };
  const statusClass = event.status ? statusColors[event.status] : 'bg-gray-200 text-gray-700';

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition duration-200">
      {event.bannerUrl && (
        <div className="w-full h-48 bg-slate-200 overflow-hidden">
          <img
            src={event.bannerUrl}
            alt={event.title}
            className="w-full h-48 object-cover rounded-t-lg"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="font-semibold text-slate-800 line-clamp-1">{event.title}</h3>
        <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
          <Calendar size={14} className="shrink-0" />
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
          <MapPin size={14} className="shrink-0" />
          <span className="line-clamp-1">{event.location}</span>
        </div>
        <div className="flex items-center gap-2 mt-2 text-sm text-slate-600">
          <Users size={14} className="shrink-0" />
          <span>{event.ticketsSold} sold</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span
            className={`inline-flex px-2 py-1 rounded-md text-xs font-medium capitalize ${statusClass}`}
          >
            {event.status ?? 'Unknown'}
          </span>
          <div className="flex gap-2">
            {onView && (
              <button
                type="button"
                onClick={() => onView(event.id)}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                View
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(event.id)}
                className="text-sm text-slate-600 hover:text-slate-800 font-medium"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(event.id)}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

