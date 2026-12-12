import { Users, CalendarDays, Ticket, DollarSign, ShieldAlert, ArrowRight, TrendingUp, Activity, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import StatCard from '../components/StatCard'
import DataTable, { Column } from '../components/DataTable'
import StatusBadge from '../components/StatusBadge'
import { mockStats, mockUpcomingEvents, mockPayments, mockPendingEvents } from '../services/api'

const statCards = [
  { title: 'Total Users',   value: mockStats.totalUsers.toLocaleString('en-IN'),  icon: Users,        color: 'bg-blue-500',   change: '+12%' },
  { title: 'Total Events',  value: mockStats.totalEvents.toLocaleString('en-IN'), icon: CalendarDays, color: 'bg-violet-500', change: '+8%'  },
  { title: 'Tickets Sold',  value: mockStats.ticketsSold.toLocaleString('en-IN'), icon: Ticket,       color: 'bg-orange-500', change: '+23%' },
  { title: 'Total Revenue', value: `₹${(mockStats.totalRevenue/10000000).toFixed(1)}Cr`, icon: DollarSign, color: 'bg-emerald-500', change: '+18%' },
]

const eventColumns: Column<any>[] = [
  { key: 'name',        label: 'Event' },
  { key: 'organizer',   label: 'Organizer' },
  { key: 'date',        label: 'Date' },
  { key: 'location',    label: 'Location' },
  { key: 'ticketsSold', label: 'Tickets' },
  { key: 'status',      label: 'Status', render: (v: any) => <StatusBadge status={v} /> },
]

const paymentColumns: Column<any>[] = [
  { key: 'id',     label: 'Transaction' },
  { key: 'user',   label: 'User' },
  { key: 'event',  label: 'Event' },
  { key: 'amount', label: 'Amount', render: (v: any) => <span className="font-semibold" style={{ color: '#111827' }}>₹{(v as number).toLocaleString('en-IN')}</span> },
  { key: 'status', label: 'Status', render: (v: any) => <StatusBadge status={v} /> },
]

const healthMetrics = [
  { label: 'Active Events',       value: '1,642', pct: 87, color: '#3B82F6' },
  { label: 'Ticket Sell-through', value: '73%',   pct: 73, color: '#E85D26' },
  { label: 'Verified Organizers', value: '89%',   pct: 89, color: '#10B981' },
  { label: 'Payment Success',     value: '96%',   pct: 96, color: '#8B5CF6' },
]

export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">

      {/* Header */}
      <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
        <p className="text-xs font-medium mb-1" style={{ color: '#9CA3AF' }}>{today}</p>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#111827' }}>
          Good morning, divyanshu  👋
        </h1>
        <p className="text-sm mt-1" style={{ color: '#6B7280' }}>
          Here's what's happening on your platform today.
        </p>
      </motion.div>

      {/* Moderation alert */}
      {mockPendingEvents.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Link to="/moderation"
            className="flex items-center justify-between px-5 py-4 group transition-all rounded-2xl"
            style={{ background: 'linear-gradient(135deg, #FFF7ED 0%, #FFF1E6 100%)', border: '1.5px solid #FED7AA' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #FB923C, #EA580C)', boxShadow: '0 4px 12px rgba(234,88,12,0.3)' }}>
                <ShieldAlert size={18} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#9A3412' }}>
                  {mockPendingEvents.length} events awaiting moderation
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#C2410C' }}>
                  Review and approve or reject submitted events
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all group-hover:gap-2"
              style={{ background: 'rgba(234,88,12,0.1)', color: '#C2410C' }}>
              Review <ArrowRight size={12} />
            </div>
          </Link>
        </motion.div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card: any, i: number) => (
          <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <StatCard {...card} />
          </motion.div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Upcoming Events */}
        <div className="xl:col-span-2 overflow-hidden"
          style={{ background: '#fff', borderRadius: '18px', border: '1px solid #EAECF0', boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #F4F5F7', background: '#FAFBFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(37,99,235,0.3)' }}>
                <Activity size={14} color="#fff" />
              </div>
              <div>
                <p style={{ fontSize: '13.5px', fontWeight: 700, color: '#0A0D14', letterSpacing: '-0.01em' }}>Upcoming Events</p>
                <p style={{ fontSize: '11.5px', color: '#9CA3AF', marginTop: '1px' }}>Next scheduled events</p>
              </div>
            </div>
            <Link to="/events" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, padding: '6px 12px', borderRadius: '8px', background: '#FFF1EC', color: '#E85D26', textDecoration: 'none', transition: 'background 0.15s' }}>
              View all <ArrowRight size={11} />
            </Link>
          </div>
          <DataTable columns={eventColumns as any} data={mockUpcomingEvents as any} />
        </div>
        {/* Platform Health */}
        <div className="card flex flex-col gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)' }}>
              <TrendingUp size={15} style={{ color: '#16A34A' }} />
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: '#111827' }}>Platform Health</p>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>Key performance metrics</p>
            </div>
          </div>

          <div className="space-y-4">
            {healthMetrics.map((m: any) => (
              <div key={m.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium" style={{ color: '#6B7280' }}>{m.label}</span>
                  <span className="text-xs font-bold" style={{ color: '#111827' }}>{m.value}</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#F3F4F6' }}>
                  <motion.div className="h-full rounded-full"
                    initial={{ width: 0 }} animate={{ width: `${m.pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                    style={{ background: m.color }} />
                </div>
              </div>
            ))}
          </div>

          <hr className="divider" />

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#9CA3AF' }}>Top Cities</p>
            <div className="space-y-2.5">
              {[
                { city: 'Mumbai',    pct: 34, events: 412 },
                { city: 'Bengaluru', pct: 28, events: 338 },
                { city: 'Delhi',     pct: 21, events: 254 },
              ].map((c: any, i: number) => (
                <div key={c.city} className="flex items-center gap-3">
                  <span className="text-xs font-bold w-5 text-center rounded"
                    style={{ color: '#9CA3AF' }}>{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold" style={{ color: '#374151' }}>{c.city}</span>
                      <span className="text-xs" style={{ color: '#9CA3AF' }}>{c.events} events</span>
                    </div>
                    <div className="h-1 rounded-full" style={{ background: '#F3F4F6' }}>
                      <div className="h-1 rounded-full" style={{ width: `${c.pct}%`, background: 'linear-gradient(90deg, #E85D26, #FF8C5A)' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-4 flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg, #0D0D1A, #1a1a35)' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'rgba(232,93,38,0.2)' }}>
              <Zap size={15} style={{ color: '#FF8C5A' }} />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Platform running smoothly</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>All systems operational</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div style={{ background: '#fff', borderRadius: '18px', border: '1px solid #EAECF0', boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #F4F5F7', background: '#FAFBFC' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: 'linear-gradient(135deg, #059669, #047857)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(5,150,105,0.3)' }}>
              <DollarSign size={14} color="#fff" />
            </div>
            <div>
              <p style={{ fontSize: '13.5px', fontWeight: 700, color: '#0A0D14', letterSpacing: '-0.01em' }}>Recent Payments</p>
              <p style={{ fontSize: '11.5px', color: '#9CA3AF', marginTop: '1px' }}>Latest transactions</p>
            </div>
          </div>
          <Link to="/payments" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, padding: '6px 12px', borderRadius: '8px', background: '#F0FDF4', color: '#16A34A', textDecoration: 'none' }}>
            View all <ArrowRight size={11} />
          </Link>
        </div>
        <DataTable columns={paymentColumns as any} data={mockPayments as any} />
      </div>

    </div>
  )
}
