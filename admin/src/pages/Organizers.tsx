import { useState, useMemo } from 'react'
import { Building2, TrendingUp, Ticket, CalendarDays } from 'lucide-react'
import DataTable, { Column } from '../components/DataTable'
import SearchBar from '../components/SearchBar'
import { mockOrganizers } from '../services/api'

const columns: Column<any>[] = [
  { key: 'name',        label: 'Organizer',    render: (v: any) => <span className="font-semibold" style={{ color: '#111827' }}>{v}</span> },
  { key: 'email',       label: 'Email' },
  { key: 'totalEvents', label: 'Events',       render: (v: any) => <span className="font-semibold">{v}</span> },
  { key: 'ticketsSold', label: 'Tickets Sold', render: (v: any) => <span className="font-semibold">{(v as number).toLocaleString('en-IN')}</span> },
  { key: 'revenue',     label: 'Revenue',      render: (v: any) => <span className="font-bold" style={{ color: '#111827' }}>₹{(v as number).toLocaleString('en-IN')}</span> },
]

interface SortDropdownProps {
  label: string
  field: string
  value: string
  onChange: (value: string) => void
}

function SortDropdown({ label, field, value, onChange }: SortDropdownProps) {
  const current = value === `${field}_desc` ? 'desc' : value === `${field}_asc` ? 'asc' : ''
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#9CA3AF' }}>{label}</label>
      <select value={current} onChange={(e) => onChange(e.target.value ? `${field}_${e.target.value}` : 'none')}
        className="eb-input" style={{ width: '160px' }}>
        <option value="">No sort</option>
        <option value="desc">High → Low</option>
        <option value="asc">Low → High</option>
      </select>
    </div>
  )
}

export default function Organizers() {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('none')

  const data = useMemo(() => {
    let list = mockOrganizers.filter(
      (o) => o.name.toLowerCase().includes(search.toLowerCase()) ||
             o.email.toLowerCase().includes(search.toLowerCase())
    )
    if (sort !== 'none') {
      const [field, dir] = sort.split('_')
      list = [...list].sort((a: any, b: any) => dir === 'desc' ? b[field] - a[field] : a[field] - b[field])
    }
    return list
  }, [search, sort])

  const totalRevenue = mockOrganizers.reduce((s, o) => s + o.revenue, 0)
  const totalTickets = mockOrganizers.reduce((s, o) => s + o.ticketsSold, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="page-header-label">Management</p>
          <h1 className="page-title">Organizers</h1>
          <p className="page-subtitle">{data.length} of {mockOrganizers.length} organizers</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #EDE9FE, #DDD6FE)' }}>
          <Building2 size={18} style={{ color: '#7C3AED' }} />
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Organizers',  value: mockOrganizers.length,                          icon: Building2,  from: '#8B5CF6', to: '#6D28D9', glow: 'rgba(139,92,246,0.25)' },
          { label: 'Total Tickets Sold', value: totalTickets.toLocaleString('en-IN'),           icon: Ticket,     from: '#E85D26', to: '#C94D1A', glow: 'rgba(232,93,38,0.25)'  },
          { label: 'Total Revenue',      value: `₹${(totalRevenue/10000000).toFixed(1)}Cr`,    icon: TrendingUp, from: '#10B981', to: '#059669', glow: 'rgba(16,185,129,0.25)' },
        ].map((s) => (
          <div key={s.label} className="relative overflow-hidden rounded-2xl bg-white"
            style={{ border: '1px solid rgba(228,230,234,0.8)', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04)', padding: '24px 28px' }}>
            {/* top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
              style={{ background: `linear-gradient(90deg, ${s.from}, ${s.to})` }} />
            {/* subtle bg glow */}
            <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-10 blur-2xl"
              style={{ background: s.from }} />
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', color: '#9CA3AF' }}>{s.label}</p>
              <div style={{
                width: '44px', height: '44px', borderRadius: '13px', flexShrink: 0,
                background: `linear-gradient(135deg, ${s.from}, ${s.to})`,
                boxShadow: `0 4px 14px ${s.glow}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <s.icon size={20} color="#fff" strokeWidth={2} />
              </div>
            </div>
            <p style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '-0.035em', color: '#0F1117', lineHeight: 1 }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card space-y-5">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email..." />

        <div className="flex flex-wrap gap-4 pb-5" style={{ borderBottom: '1px solid #F0F2F5' }}>
          <SortDropdown label="Revenue"      field="revenue"     value={sort} onChange={setSort} />
          <SortDropdown label="Tickets Sold" field="ticketsSold" value={sort} onChange={setSort} />
          <SortDropdown label="Total Events" field="totalEvents" value={sort} onChange={setSort} />
          {sort !== 'none' && (
            <div className="flex items-end">
              <button onClick={() => setSort('none')} className="btn-ghost text-xs" style={{ color: '#E85D26' }}>
                Clear sort
              </button>
            </div>
          )}
        </div>

        <DataTable columns={columns as any} data={data as any} emptyMessage="No organizers found." />
      </div>
    </div>
  )
}
