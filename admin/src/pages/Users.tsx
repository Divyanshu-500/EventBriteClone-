import { useState } from 'react'
import { UserCheck, UserX, Eye, Users as UsersIcon } from 'lucide-react'
import DataTable, { Column } from '../components/DataTable'
import SearchBar from '../components/SearchBar'
import StatusBadge from '../components/StatusBadge'
import Pagination from '../components/Pagination'
import { mockUsers } from '../services/api'

const ROLES = ['All', 'Attendee', 'Organizer', 'Admin']
const PER_PAGE = 5

export default function Users() {
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('All')
  const [page, setPage] = useState(1)

  const filtered = mockUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    return matchSearch && (role === 'All' || u.role === role)
  }) as any[]

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const columns: Column<any>[] = [
    { key: 'name',       label: 'Name',       render: (v: any) => <span className="font-semibold" style={{ color: '#111827' }}>{v}</span> },
    { key: 'email',      label: 'Email' },
    { key: 'role',       label: 'Role',       render: (v: any) => <StatusBadge status={v} /> },
    { key: 'registered', label: 'Registered' },
    { key: 'status',     label: 'Status',     render: (v: any) => <StatusBadge status={v} /> },
    {
      key: 'actions', label: 'Actions',
      render: (_: any, row: any) => (
        <div className="flex items-center gap-1">
          <button className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-gray-100" style={{ color: '#6B7280' }}>
            <Eye size={13} />
          </button>
          {(row as any).status === 'Active' ? (
            <button className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-red-50" style={{ color: '#E85D26' }}>
              <UserX size={13} />
            </button>
          ) : (
            <button className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-green-50" style={{ color: '#16A34A' }}>
              <UserCheck size={13} />
            </button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="page-header-label">Management</p>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{mockUsers.length} total users registered</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #DBEAFE, #EFF6FF)' }}>
          <UsersIcon size={18} style={{ color: '#2563EB' }} />
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Users',    value: mockUsers.length,                                          from: '#6B7280', to: '#4B5563', glow: 'rgba(107,114,128,0.2)', dot: '#9CA3AF' },
          { label: 'Active Users',   value: mockUsers.filter(u => u.status === 'Active').length,       from: '#16A34A', to: '#15803D', glow: 'rgba(22,163,74,0.2)',   dot: '#22C55E' },
          { label: 'Suspended',      value: mockUsers.filter(u => u.status === 'Suspended').length,    from: '#E85D26', to: '#C94D1A', glow: 'rgba(232,93,38,0.2)',   dot: '#F97316' },
        ].map((s: any) => (
          <div key={s.label} className="relative overflow-hidden rounded-2xl bg-white"
            style={{ border: '1px solid rgba(228,230,234,0.8)', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04)', padding: '20px 24px' }}>
            {/* top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
              style={{ background: `linear-gradient(90deg, ${s.from}, ${s.to})` }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', color: '#9CA3AF' }}>{s.label}</p>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: s.dot, boxShadow: `0 0 0 3px ${s.glow}`, display: 'inline-block' }} />
            </div>
            <p style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.03em', color: '#0F1117', lineHeight: 1 }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <SearchBar value={search} onChange={(v: string) => { setSearch(v); setPage(1) }} placeholder="Search by name or email..." />
          <div className="flex gap-1.5 flex-wrap">
            {ROLES.map((r) => (
              <button key={r} onClick={() => { setRole(r); setPage(1) }}
                className={`filter-pill ${role === r ? 'active' : ''}`}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <DataTable columns={columns as any} data={paginated as any} />
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  )
}
