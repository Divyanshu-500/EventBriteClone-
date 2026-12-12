import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Ticket, Settings, DollarSign, FileText, User } from 'lucide-react'

const HelpCenterPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [orderTab, setOrderTab] = useState<'upcoming' | 'past'>('upcoming')

  const bookings: any[] = (() => {
    try {
      const saved = localStorage.getItem('eb_bookings')
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })()

  const now = new Date()
  const upcoming = bookings.filter(b => b.status !== 'cancelled' && new Date(b.eventDate || '') >= now)
  const past = bookings.filter(b => b.status !== 'cancelled' && new Date(b.eventDate || '') < now)
  const displayed = orderTab === 'upcoming' ? upcoming : past

  const featuredArticles = [
    { icon: '🎫', title: 'Find your tickets' },
    { icon: '💸', title: 'Request a refund' },
    { icon: '📞', title: 'Contact the event organizer' },
    { icon: '💳', title: 'What is this charge from Eventbrite?' },
    { icon: '🔄', title: 'Transfer tickets to someone else' },
    { icon: '🗑️', title: 'Edit your order information' },
  ]

  const topics = [
    { icon: <DollarSign style={{ width: 20, height: 20, color: '#3659E3' }} />, label: 'Buy and register' },
    { icon: <Ticket style={{ width: 20, height: 20, color: '#3659E3' }} />, label: 'Your tickets' },
    { icon: <User style={{ width: 20, height: 20, color: '#3659E3' }} />, label: 'Your account' },
    { icon: <FileText style={{ width: 20, height: 20, color: '#3659E3' }} />, label: 'Terms and policies' },
  ]

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>

      {/* ── Hero ── */}
      <div className="flex flex-col items-center pt-16 pb-12 px-4" style={{ backgroundColor: '#fff' }}>
        <h1 className="font-bold text-center mb-8" style={{ fontSize: 64, color: '#1E0A3C' }}>
          How can we help?
        </h1>

        {/* Search bar */}
        <div className="relative" style={{ width: 376, height: 49 }}>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#6F7287' }} />
          <input
            type="text"
            placeholder="Search help articles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full h-full pl-11 pr-4 outline-none text-sm"
            style={{ border: '1px solid #DDDBE5', color: '#1E0A3C', fontSize: 14, borderRadius: 9999 }}
          />
        </div>

        {/* Tabs */}
        <div className="flex justify-center mt-8 border-b w-full max-w-[900px]" style={{ borderColor: '#DDDBE5' }}>
          <button
            className="pb-4 mr-16 font-semibold border-b-4 -mb-px"
            style={{ borderColor: '#3659E3', color: '#3659E3', fontSize: 14 }}
          >
            Attending an event
          </button>
          <button
            className="pb-4 -mb-px border-b-4 border-transparent"
            style={{ color: '#6F7287', fontSize: 14 }}
          >
            Organizing an event
          </button>
        </div>
      </div>

      {/* ── My Tickets ── */}
      <div className="px-16 pb-10 -mt-4">
        <div className="rounded-lg overflow-hidden flex flex-col" style={{ width: 800, height: 297, border: '1px solid #EEEDF2' }}>
          {/* Heading inside box */}
          <div className="px-6 pt-5 pb-2">
            <h2 className="font-bold" style={{ fontSize: 22, color: '#1E0A3C' }}>My tickets</h2>
          </div>

          {/* Top: icon + text centered */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <Ticket className="mb-3" style={{ width: 32, height: 32, color: '#39364F' }} />
            <p className="font-semibold mb-2" style={{ color: '#39364F', fontSize: 16 }}>No upcoming orders</p>
            <Link to="/tickets" className="hover:underline" style={{ color: '#3659E3', fontSize: 14 }}>
              View past orders
            </Link>
          </div>

          {/* Bottom: two buttons */}
          <div className="flex gap-3 px-6 pb-5">
            <Link
              to="/tickets"
              className="flex-1 flex items-center justify-center font-bold hover:opacity-90 transition-opacity"
              style={{ height: 44, backgroundColor: '#d1410c', color: '#fff', fontSize: 14, borderRadius: 4 }}
            >
              Find my tickets
            </Link>
            <Link
              to="/search"
              className="flex-1 flex items-center justify-center font-bold hover:bg-gray-50 transition-colors"
              style={{ height: 44, backgroundColor: '#fff', color: '#1E0A3C', fontSize: 14, border: '2px solid #a9a8b3', borderRadius: 4 }}
            >
              Browse events
            </Link>
          </div>
        </div>
      </div>

      {/* ── Featured articles ── */}
      <div className="px-16 pb-12">
        <h2 className="font-bold mb-5" style={{ fontSize: 24, color: '#1E0A3C' }}>Featured articles</h2>
        <div className="grid grid-cols-3 gap-4">
          {featuredArticles.map((a, i) => (
            <a
              key={i}
              href="#"
              className="flex items-center gap-3 px-4 py-8 hover:bg-gray-50 transition-colors"
              style={{ border: '2px solid #EEEDF2', color: '#39364F', textDecoration: 'none', borderRadius: 6 }}
            >
              <FileText className="flex-shrink-0" style={{ width: 22, height: 22, color: '#39364F' }} />
              <span style={{ fontSize: 14, color: '#1E0A3C', fontWeight: 500, lineHeight: 1.4 }}>{a.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* ── Browse by topic ── */}
      <div className="px-16 pb-16">
        <h2 className="font-bold mb-6" style={{ fontSize: 24, color: '#1E0A3C' }}>Browse by topic</h2>
        <div className="grid grid-cols-4 gap-4">
          {topics.map((t, i) => (
            <a
              key={i}
              href="#"
              className="flex flex-col items-center gap-4 py-8 px-4 hover:bg-gray-50 transition-colors text-center"
              style={{ border: '2px solid #EEEDF2', textDecoration: 'none', borderRadius: 6 }}
            >
              <div className="rounded-full flex items-center justify-center" style={{ width: 48, height: 48, backgroundColor: '#EEF0FB' }}>
                {t.icon}
              </div>
              <span style={{ fontSize: 14, color: '#1E0A3C', fontWeight: 500 }}>{t.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* ── Still have questions ── */}
      <hr style={{ borderColor: '#d1d5db', borderTopWidth: 1, margin: '0 64px' }} />
      <div className="flex flex-col items-center pt-12 pb-20 px-4 bg-white">
        <h2 className="font-bold text-center mb-8" style={{ fontSize: 24, color: '#1E0A3C' }}>
          Still have questions?
        </h2>
        <button
          className="font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: '#d1410c', color: '#fff', fontSize: 14, width: 146, height: 35, borderRadius: 4 }}
        >
          Contact us
        </button>
      </div>

    </div>
  )
}

export default HelpCenterPage
