import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus } from 'lucide-react';
import { dummyEvents } from '../data/dummyEvents';
import EventCard from '../components/EventCard';

export default function MyEvents() {
  const [events] = useState(dummyEvents);
  const [filter, setFilter] = useState<string>('all');

  const filtered =
    filter === 'all'
      ? events
      : events.filter((e) => e.status === filter);

  const hasNoEvents = events.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-800">My Events</h2>
        <div className="flex gap-2">
          {['all', 'published', 'draft', 'ended'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-smooth ${
                filter === status
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {hasNoEvents ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-12 text-center">
          <h3 className="text-lg font-semibold text-slate-800">No events created yet</h3>
          <p className="mt-2 text-slate-500">Create your first event to start selling tickets</p>
          <Link
            to="/create-event"
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
          >
            <CalendarPlus size={18} strokeWidth={2} />
            Create Event
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onEdit={(id) => console.log('Edit', id)}
                onView={(id) => console.log('View', id)}
                onDelete={(id) => console.log('Delete', id)}
              />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-500">
              No events match your filter.
            </div>
          )}
        </>
      )}
    </div>
  );
}

