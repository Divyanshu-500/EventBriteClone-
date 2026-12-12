import { Link } from 'react-router-dom';
import { CalendarDays, Ticket, DollarSign, Calendar, Plus } from 'lucide-react';
import { dummyEvents } from '../data/dummyEvents';
import type { Event, EventStatus } from '../types';

const totalEvents = dummyEvents.length;
const totalTicketsSold = dummyEvents.reduce((sum, e) => sum + (e.ticketsSold ?? 0), 0);
const totalRevenue = dummyEvents.reduce((sum, e) => sum + (e.revenue ?? 0), 0);
const upcomingCount = dummyEvents.filter(
  (e) => e.startDate && new Date(e.startDate) > new Date() && e.status === 'published'
).length;

const cards = [
  { label: 'Total Events', value: totalEvents, icon: CalendarDays, light: 'bg-primary-50', text: 'text-primary-600', indicator: '+2 this month' },
  { label: 'Tickets Sold', value: totalTicketsSold, icon: Ticket, light: 'bg-emerald-50', text: 'text-emerald-600', indicator: '+12% vs last month' },
  { label: 'Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, light: 'bg-blue-50', text: 'text-blue-600', indicator: '+8% vs last month' },
  { label: 'Upcoming Events', value: upcomingCount, icon: Calendar, light: 'bg-violet-50', text: 'text-violet-600', indicator: 'Next 90 days' },
];

function formatDateTime(dateStr?: string) {
  if (!dateStr) return 'Date unavailable';
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function StatusBadge({ status }: { status: Event['status'] }) {
  const classes: Record<EventStatus, string> = {
    draft: 'bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md text-xs',
    published: 'bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs',
    cancelled: 'bg-red-100 text-red-700 px-2 py-1 rounded-md text-xs',
    ended: 'bg-gray-200 text-gray-700 px-2 py-1 rounded-md text-xs',
  };
  const displayedStatus = status ?? 'draft';
  return (
    <span className={`inline-flex font-medium capitalize ${classes[displayedStatus]}`}>
      {status ?? 'Unknown'}
    </span>
  );
}

function getEventCapacity(event: Event): number {
  return (event.tickets ?? []).reduce((sum, t) => sum + t.quantity, 0);
}

export default function Dashboard() {
  const recentEvents = [...dummyEvents].sort(
    (a, b) => new Date(b.createdAt ?? '').getTime() - new Date(a.createdAt ?? '').getTime()
  ).slice(0, 5);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div />
        <Link
          to="/create-event"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
        >
          <Plus size={18} strokeWidth={2} />
          Create Event
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(({ label, value, icon: Icon, light, text, indicator }) => (
          <div
            key={label}
            className="rounded-lg bg-white border border-gray-200 p-4 shadow-sm hover:shadow transition-shadow"
          >
            <div className="flex items-start justify-between gap-2">
              <div className={`inline-flex p-2 rounded-lg ${light} ${text}`}>
                <Icon size={20} strokeWidth={2} />
              </div>
            </div>
            <p className="mt-3 text-sm font-medium text-gray-500">{label}</p>
            <p className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
            <p className="mt-1 text-xs text-gray-500">{indicator}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg bg-white border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-slate-900">Ticket Sales (Last 30 Days)</h2>
        <p className="mt-1 text-sm text-gray-500">Sales trend over the past month</p>
        <div className="mt-4 h-48 flex items-center justify-center rounded-lg bg-gray-50 border border-gray-100 text-gray-400 text-sm">
          Chart placeholder
        </div>
      </div>

      <div className="rounded-lg bg-white border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-slate-900">Recent Events</h2>
          <p className="mt-0.5 text-sm text-gray-500">Your latest events at a glance</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Event Name
                </th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tickets
                </th>
                <th className="text-left py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right py-3 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentEvents.map((event) => {
                const capacity = getEventCapacity(event);
                const ticketsSold = event.ticketsSold ?? 0;
                const pct = capacity > 0 ? Math.min(100, (ticketsSold / capacity) * 100) : 0;
                return (
                  <tr key={event.id} className="hover:bg-gray-50 transition duration-150">
                    <td className="py-3 px-6">
                      <span className="font-semibold text-slate-900">{event.title}</span>
                    </td>
                    <td className="py-3 px-6 text-sm text-gray-600">
                      {formatDateTime(event.startDate)}
                    </td>
                    <td className="py-3 px-6 text-sm text-gray-600 max-w-[200px] truncate">
                      {event.location}
                    </td>
                    <td className="py-3 px-6">
                      <div>
                        <span className="text-sm font-medium text-slate-700">
                          {ticketsSold} / {capacity} tickets
                        </span>
                        <div className="mt-1 w-full bg-gray-200 h-2 rounded overflow-hidden">
                          <div
                            className="bg-green-500 h-2 rounded transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-6">
                      <StatusBadge status={event.status} />
                    </td>
                    <td className="py-3 px-6 text-right">
                      <div className="flex justify-end gap-3">
                        <button type="button" className="text-sm text-indigo-600 hover:underline">
                          Edit
                        </button>
                        <button type="button" className="text-sm text-gray-600 hover:underline">
                          View
                        </button>
                        <button type="button" className="text-sm text-red-600 hover:underline">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

