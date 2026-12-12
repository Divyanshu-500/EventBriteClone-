import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import ChartCard from '../components/ChartCard'
import {
  mockTicketSalesData, mockRevenueData, mockEventsPerMonth,
  mockTopEvents, mockTopOrganizers
} from '../services/api'

const tipStyle = {
  contentStyle: {
    borderRadius: '12px',
    border: '1px solid #E4E6EA',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    fontFamily: 'Inter, sans-serif',
    fontSize: '12px',
    padding: '10px 14px',
  },
  labelStyle: { fontWeight: 700, color: '#111827', marginBottom: 4 },
  cursor: { fill: 'rgba(232,93,38,0.04)' },
}

const axisStyle = { fontSize: 11, fontFamily: 'Inter, sans-serif', fill: '#9CA3AF', fontWeight: 600 }

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <p className="page-header-label">Insights</p>
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">Platform performance over the last 6 months</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard title="Ticket Sales" subtitle="Tickets sold per month">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mockTicketSalesData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#E85D26" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#E85D26" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" vertical={false} />
              <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...tipStyle} />
              <Area type="monotone" dataKey="sales" stroke="#E85D26" strokeWidth={2.5} fill="url(#sg)" dot={false} activeDot={{ r: 5, fill: '#E85D26' }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue" subtitle="Monthly revenue growth">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mockRevenueData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10B981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" vertical={false} />
              <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
              <Tooltip {...tipStyle} formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2.5} fill="url(#rg)" dot={false} activeDot={{ r: 5, fill: '#10B981' }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Events Per Month" subtitle="New events created each month">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockEventsPerMonth} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" vertical={false} />
              <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip {...tipStyle} />
              <Bar dataKey="events" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Top Performing Events" subtitle="By tickets sold">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockTopEvents} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" horizontal={false} />
              <XAxis type="number" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ ...axisStyle, fill: '#374151' }} width={140} axisLine={false} tickLine={false} />
              <Tooltip {...tipStyle} />
              <Bar dataKey="tickets" fill="#E85D26" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Top Organizers by Revenue" subtitle="Revenue generated per organizer">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={mockTopOrganizers} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" vertical={false} />
            <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
            <Tooltip {...tipStyle} formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
            <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
              {mockTopOrganizers.map((_, i) => (
                <rect key={i} fill={['#E85D26','#3B82F6','#10B981','#8B5CF6','#F59E0B'][i % 5]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
