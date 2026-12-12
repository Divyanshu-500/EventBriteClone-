import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import {
  TrendingUp, Users, Ticket, DollarSign, Plus, Eye, Edit3, Trash2,
  Download, CheckSquare, MoreVertical, Search, ChevronDown
} from 'lucide-react'
import { mockEvents, mockDashboardStats, mockAttendees } from '../../utils/mockData'
import { useToast } from '../../context/ToastContext'

const tabs = ['Overview', 'Events', 'Attendees', 'Analytics']
const PIE_COLORS = ['#d1410c', '#3d5af1', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; change?: string; positive?: boolean }> =
  ({ icon, label, value, change, positive }) => (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">{icon}</div>
        {change && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
            {positive ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-black text-gray-900 mt-3">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5 font-medium">{label}</p>
    </div>
  )

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview')
  const [attendeeSearch, setAttendeeSearch] = useState('')
  const [selectedAttendees, setSelectedAttendees] = useState<string[]>([])
  const { showToast } = useToast()

  const filteredAttendees = mockAttendees.filter(a =>
    a.name.toLowerCase().includes(attendeeSearch.toLowerCase()) ||
    a.email.toLowerCase().includes(attendeeSearch.toLowerCase())
  )

  const toggleAttendee = (id: string) => {
    setSelectedAttendees(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const toggleAll = () => {
    setSelectedAttendees(prev => prev.length === filteredAttendees.length ? [] : filteredAttendees.map(a => a.id))
  }

  const exportCSV = () => {
    const rows = [['Name', 'Email', 'Ticket Type', 'Order #', 'Purchase Date', 'Checked In']]
    filteredAttendees.forEach(a => rows.push([a.name, a.email, a.ticketType, a.orderNumber, a.purchaseDate, a.checkedIn ? 'Yes' : 'No']))
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'attendees.csv'; a.click()
    showToast('Attendee list exported!', 'success')
  }

  const checkIn = (id: string) => showToast('Attendee checked in! ✓', 'success')

  const stats = mockDashboardStats

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mt-0.5">Manage your events and track performance</p>
            </div>
            <Link to="/create-event" className="flex items-center gap-2 bg-[#d1410c] text-white font-semibold px-4 py-2 rounded-full hover:bg-[#b83509] transition-colors text-sm">
              <Plus className="w-4 h-4" /> Create Event
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 mt-4 border-b border-gray-200 -mb-px">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                  activeTab === tab ? 'border-[#d1410c] text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard icon={<TrendingUp className="w-5 h-5 text-[#d1410c]" />} label="Total Events" value={String(stats.totalEvents)} change="2 new" positive />
              <StatCard icon={<Ticket className="w-5 h-5 text-[#d1410c]" />} label="Tickets Sold" value={stats.totalTicketsSold.toLocaleString()} change="12%" positive />
              <StatCard icon={<DollarSign className="w-5 h-5 text-[#d1410c]" />} label="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} change="8.3%" positive />
              <StatCard icon={<Users className="w-5 h-5 text-[#d1410c]" />} label="Total Attendees" value={stats.totalAttendees.toLocaleString()} change="5.1%" positive />
            </div>

            {/* Revenue chart */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="text-base font-bold text-gray-900 mb-5">Revenue by Month</h2>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={stats.revenueByMonth} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Revenue']} />
                  <Bar dataKey="revenue" fill="#d1410c" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Attendees by day */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h2 className="text-base font-bold text-gray-900 mb-4">Attendees This Week</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={stats.attendeesByDate}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="attendees" stroke="#d1410c" strokeWidth={2.5} dot={{ r: 4, fill: '#d1410c' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Tickets by event */}
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h2 className="text-base font-bold text-gray-900 mb-4">Tickets by Event</h2>
                <div className="flex items-center justify-center gap-4">
                  <PieChart width={160} height={160}>
                    <Pie data={stats.ticketsByEvent} cx={75} cy={75} innerRadius={45} outerRadius={75} dataKey="tickets" paddingAngle={2}>
                      {stats.ticketsByEvent.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                  <div className="space-y-1.5">
                    {stats.ticketsByEvent.map((item, i) => (
                      <div key={item.event} className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                        <span className="text-xs text-gray-600 truncate max-w-[100px]">{item.event}</span>
                        <span className="text-xs font-bold text-gray-900 ml-auto">{item.tickets}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EVENTS TAB */}
        {activeTab === 'Events' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">My Events ({mockEvents.slice(0, 6).length})</h2>
              <Link to="/create-event" className="flex items-center gap-1.5 text-sm font-semibold text-[#d1410c] hover:underline">
                <Plus className="w-4 h-4" /> Add new
              </Link>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    {['Event', 'Date', 'Tickets Sold', 'Revenue', 'Status', ''].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockEvents.slice(0, 6).map(event => (
                    <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={event.image} alt={event.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate max-w-[180px]">{event.title}</p>
                            <p className="text-xs text-gray-500">{event.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{event.date}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-1.5 w-16">
                            <div
                              className="bg-[#d1410c] h-1.5 rounded-full"
                              style={{ width: `${event.attendees && event.maxAttendees ? (event.attendees / event.maxAttendees) * 100 : 0}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-600 whitespace-nowrap">{event.attendees || 0}/{event.maxAttendees || 100}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                        {event.isFree ? 'Free' : `$${((event.attendees || 0) * (event.price ?? 0)).toLocaleString()}`}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${event.isPromoted ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                          {event.isPromoted ? 'Promoted' : 'Active'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link to={`/events/${event.id}`} className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="View">
                            <Eye className="w-4 h-4 text-gray-500" />
                          </Link>
                          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Edit">
                            <Edit3 className="w-4 h-4 text-gray-500" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-red-50 rounded transition-colors"
                            title="Delete"
                            onClick={() => showToast('Event deleted', 'success')}
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ATTENDEES TAB */}
        {activeTab === 'Attendees' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h2 className="text-base font-bold text-gray-900">Attendees ({filteredAttendees.length})</h2>
              <div className="flex items-center gap-3">
                {selectedAttendees.length > 0 && (
                  <span className="text-xs text-gray-500 font-medium">{selectedAttendees.length} selected</span>
                )}
                <button
                  onClick={exportCSV}
                  className="flex items-center gap-1.5 border border-gray-300 text-gray-700 font-semibold px-3 py-1.5 rounded-full hover:bg-gray-50 text-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 relative max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search attendees..."
                  value={attendeeSearch}
                  onChange={e => setAttendeeSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-full text-sm outline-none focus:border-[#d1410c]"
                />
              </div>
              <button className="flex items-center gap-1.5 border border-gray-300 text-gray-600 px-3 py-2 rounded-full text-sm hover:bg-gray-50">
                Filter <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 w-10">
                      <input type="checkbox" checked={selectedAttendees.length === filteredAttendees.length} onChange={toggleAll} className="accent-[#d1410c]" />
                    </th>
                    {['Name', 'Email', 'Ticket Type', 'Order #', 'Purchase Date', 'Check-in', ''].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredAttendees.map(attendee => (
                    <tr key={attendee.id} className={`hover:bg-gray-50 transition-colors ${selectedAttendees.includes(attendee.id) ? 'bg-orange-50' : ''}`}>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedAttendees.includes(attendee.id)}
                          onChange={() => toggleAttendee(attendee.id)}
                          className="accent-[#d1410c]"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#d1410c] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {attendee.name.charAt(0)}
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{attendee.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{attendee.email}</td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-0.5 rounded">{attendee.ticketType}</span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500 font-mono">{attendee.orderNumber}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{attendee.purchaseDate}</td>
                      <td className="px-4 py-3">
                        {attendee.checkedIn ? (
                          <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                            <CheckSquare className="w-3.5 h-3.5" /> Checked in
                          </span>
                        ) : (
                          <button
                            onClick={() => checkIn(attendee.id)}
                            className="text-xs font-semibold text-[#d1410c] hover:underline"
                          >
                            Check in
                          </button>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredAttendees.length === 0 && (
                <div className="text-center py-10 text-sm text-gray-500">No attendees found</div>
              )}
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'Analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h2 className="text-base font-bold text-gray-900 mb-4">Monthly Revenue Trend</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={stats.revenueByMonth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, 'Revenue']} />
                    <Line type="monotone" dataKey="revenue" stroke="#d1410c" strokeWidth={2.5} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <h2 className="text-base font-bold text-gray-900 mb-4">Ticket Sales by Event</h2>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={stats.ticketsByEvent} layout="vertical" margin={{ left: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="event" tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="tickets" fill="#d1410c" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Summary table */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="text-base font-bold text-gray-900 mb-4">Revenue Summary</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      {['Month', 'Revenue', 'vs Prev Month', 'Cumulative'].map(h => (
                        <th key={h} className="py-2 px-3 text-left text-xs font-bold text-gray-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {stats.revenueByMonth.map((item, i) => {
                      const prev = i > 0 ? stats.revenueByMonth[i - 1].revenue : item.revenue
                      const change = ((item.revenue - prev) / prev * 100).toFixed(1)
                      const cumulative = stats.revenueByMonth.slice(0, i + 1).reduce((s, r) => s + r.revenue, 0)
                      return (
                        <tr key={item.month} className="hover:bg-gray-50">
                          <td className="py-2 px-3 text-sm text-gray-700">{item.month}</td>
                          <td className="py-2 px-3 text-sm font-semibold text-gray-900">${item.revenue.toLocaleString()}</td>
                          <td className="py-2 px-3">
                            <span className={`text-xs font-semibold ${Number(change) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                              {Number(change) >= 0 ? '↑' : '↓'} {Math.abs(Number(change))}%
                            </span>
                          </td>
                          <td className="py-2 px-3 text-sm text-gray-600">${cumulative.toLocaleString()}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
