import { useState } from 'react'
import { CreditCard, TrendingUp, CheckCircle, RefreshCw } from 'lucide-react'
import DataTable, { Column } from '../components/DataTable'
import SearchBar from '../components/SearchBar'
import StatusBadge from '../components/StatusBadge'
import Pagination from '../components/Pagination'
import { mockPayments } from '../services/api'

const allPayments = [
  ...mockPayments,
  { id: 'TXN-006', user: 'Ananya Reddy',  event: 'React India Workshop',      amount: 0,    status: 'Completed' },
  { id: 'TXN-007', user: 'Vikram Singh',  event: 'India Tech Summit 2026',    amount: 1999, status: 'Completed' },
  { id: 'TXN-008', user: 'Divya Krishnan',event: 'Sunburn Arena – Mumbai',    amount: 2999, status: 'Refunded'  },
]

const PER_PAGE = 5

const columns: Column<any>[] = [
  { key: 'id',     label: 'Transaction ID', render: (v: any) => <span className="font-mono text-xs font-semibold" style={{ color: '#6B7280' }}>{v}</span> },
  { key: 'user',   label: 'User',   render: (v: any) => <span className="font-semibold" style={{ color: '#111827' }}>{v}</span> },
  { key: 'event',  label: 'Event' },
  { key: 'amount', label: 'Amount', render: (v: any) => <span className="font-bold" style={{ color: '#111827' }}>₹{(v as number).toLocaleString('en-IN')}</span> },
  { key: 'status', label: 'Status', render: (v: any) => <StatusBadge status={v} /> },
]

const totalRevenue = allPayments.filter(p => p.status === 'Completed').reduce((s, p) => s + p.amount, 0)

export default function Payments() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = allPayments.filter((p) =>
    p.user.toLowerCase().includes(search.toLowerCase()) ||
    p.event.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const summaryCards = [
    { label: 'Total Transactions', value: allPayments.length,                                          icon: CreditCard,   from: '#3B82F6', to: '#1D4ED8', glow: 'rgba(59,130,246,0.25)' },
    { label: 'Completed',          value: allPayments.filter(p => p.status === 'Completed').length,    icon: CheckCircle,  from: '#10B981', to: '#059669', glow: 'rgba(16,185,129,0.25)' },
    { label: 'Total Revenue',      value: `₹${totalRevenue.toLocaleString('en-IN')}`,                  icon: TrendingUp,   from: '#E85D26', to: '#C94D1A', glow: 'rgba(232,93,38,0.25)'  },
    { label: 'Refunded',           value: allPayments.filter(p => p.status === 'Refunded').length,     icon: RefreshCw,    from: '#8B5CF6', to: '#6D28D9', glow: 'rgba(139,92,246,0.25)' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="page-header-label">Finance</p>
        <h1 className="page-title">Payments</h1>
        <p className="page-subtitle">{allPayments.length} total transactions</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {summaryCards.map((s) => (
          <div key={s.label} className="relative overflow-hidden rounded-2xl bg-white"
            style={{ padding: '24px', border: '1px solid rgba(228,230,234,0.8)', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04)' }}>
            <div className="absolute top-0 left-0 right-0 rounded-t-2xl"
              style={{ height: '4px', background: `linear-gradient(90deg, ${s.from}, ${s.to})` }} />
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10 blur-xl"
              style={{ background: s.from }} />
            <div className="flex items-start justify-between" style={{ marginBottom: '16px' }}>
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#9CA3AF', marginTop: '4px' }}>{s.label}</p>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${s.from}, ${s.to})`, boxShadow: `0 4px 12px ${s.glow}` }}>
                <s.icon size={16} className="text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold tracking-tight" style={{ color: '#111827' }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="mb-5">
          <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(1) }} placeholder="Search by user, event, or ID..." />
        </div>
        <DataTable columns={columns as any} data={paginated as any} />
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  )
}
