import { useState } from 'react'
import { Eye, CalendarDays } from 'lucide-react'
import DataTable, { Column } from '../components/DataTable'
import SearchBar from '../components/SearchBar'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import { mockEvents, Event } from '../services/api'

const eventDetails = {
  1: { description: 'The premier technology conference bringing together industry leaders.', ticketTypes: ['General', 'VIP'], price: '₹1,499 / ₹2,999', total: 500, remaining: 180 },
  2: { description: 'A celebration of live music across multiple stages.', ticketTypes: ['Day Pass', 'Weekend Pass'], price: '₹1,999 / ₹2,999', total: 2000, remaining: 800 },
  3: { description: 'Intensive workshop on scaling your startup in 2026.', ticketTypes: ['Standard'], price: '₹499', total: 100, remaining: 15 },
  4: { description: 'Showcasing literary voices from across India.', ticketTypes: ['General', 'Premium'], price: '₹199 / ₹499', total: 800, remaining: 370 },
  5: { description: 'Pitch your startup to top investors.', ticketTypes: ['Attendee', 'Pitcher'], price: '₹199 / Free', total: 200, remaining: 50 },
  6: { description: 'Hands-on React workshop for intermediate developers.', ticketTypes: ['Standard'], price: 'Free', total: 250, remaining: 50 },
}

export default function Events() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Event | null>(null)
  const details = selected ? eventDetails[selected.id as keyof typeof eventDetails] : null

  const filtered = mockEvents.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.organizer.toLowerCase().includes(search.toLowerCase())
  )

  const columns: Column<any>[] = [
    { key: 'name',        label: 'Event',    render: (v: any) => <span className="font-semibold" style={{ color: '#111827' }}>{v as string}</span> },
    { key: 'organizer',   label: 'Organizer' },
    { key: 'category',    label: 'Category' },
    { key: 'location',    label: 'Location' },
    { key: 'date',        label: 'Date' },
    { key: 'ticketsSold', label: 'Tickets' },
    { key: 'status',      label: 'Status',   render: (v: any) => <StatusBadge status={v as string} /> },
    {
      key: 'actions', label: '',
      render: (_: any, row: any) => (
        <button onClick={() => setSelected(row as Event)}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:gap-2"
          style={{ background: '#F0F2F5', color: '#374151' }}>
          <Eye size={12} /> View
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="page-header-label">Management</p>
          <h1 className="page-title">Events</h1>
          <p className="page-subtitle">{mockEvents.length} events on the platform</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #FFF1EC, #FFE4D6)' }}>
          <CalendarDays size={18} style={{ color: '#E85D26' }} />
        </div>
      </div>

      <div className="card">
        <div className="mb-5">
          <SearchBar value={search} onChange={setSearch} placeholder="Search events or organizers..." />
        </div>
        <DataTable columns={columns as any} data={filtered as any} />
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name || ''}>
        {selected && details && (
          <div className="space-y-4">
            <p className="text-sm" style={{ color: '#6B7280' }}>{details.description}</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Organizer', val: selected.organizer },
                { label: 'Category', val: selected.category },
                { label: 'Total Tickets', val: details.total },
                { label: 'Remaining', val: details.remaining },
                { label: 'Ticket Types', val: details.ticketTypes.join(', ') },
                { label: 'Price', val: details.price },
              ].map((item: any) => (
                <div key={item.label} className="p-3 rounded-xl" style={{ background: '#F8F9FB', border: '1px solid #F0F2F5' }}>
                  <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#9CA3AF' }}>{item.label}</p>
                  <p className="text-sm font-semibold" style={{ color: '#111827' }}>{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
