import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Pencil, User, Heart, UserPlus } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import TicketBookingModal from '../../components/event/TicketBookingModal'
import { Booking } from '../../types'

type OrderTab = 'upcoming' | 'past'
type MainTab = 'tickets' | 'liked' | 'following'

const TicketsPage: React.FC = () => {
  const [mainTab, setMainTab] = useState<MainTab>('tickets')
  const [orderTab, setOrderTab] = useState<OrderTab>('upcoming')
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [bookings, setBookings] = useState<any[]>([])
  const [likes, setLikes] = useState<Record<string, boolean>>({})
  const [follows, setFollows] = useState<Record<string, boolean>>({})

  const fetchState = () => {
    try {
      const savedBookings = localStorage.getItem('eb_bookings')
      const savedLikes = localStorage.getItem('eb_likes')
      const savedFollows = localStorage.getItem('eb_follows')
      
      setBookings(savedBookings ? JSON.parse(savedBookings) : [])
      setLikes(savedLikes ? JSON.parse(savedLikes) : {})
      setFollows(savedFollows ? JSON.parse(savedFollows) : {})
    } catch {
      setBookings([])
      setLikes({})
      setFollows({})
    }
  }

  React.useEffect(() => {
    fetchState()
  }, [isModalOpen])

  const now = new Date()
  const upcomingOrders = bookings.filter((b) => {
    return new Date(b.eventDate || '') >= now
  })
  const pastOrders = bookings.filter((b) => {
    return new Date(b.eventDate || '') < now
  })
  const displayedOrders = orderTab === 'upcoming' ? upcomingOrders : pastOrders

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-[121px] h-[121px] rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <User className="w-14 h-14 text-gray-400" strokeWidth={1.2} />
          </div>
          <h2 className="font-bold text-2xl mb-2" style={{ color: '#1E0A3C' }}>Sign in to view your orders</h2>
          <p className="text-sm mb-6" style={{ color: '#4B4D63' }}>Your tickets and orders will appear here once you're signed in.</p>
          <Link to="/login" className="inline-block bg-[#d1410c] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#b83509] transition-colors text-sm">
            Sign in
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="pb-20">

        {/* ── Profile header — desktop: row left-aligned | mobile: centered column ── */}
        <div className="flex flex-col items-center md:flex-row md:items-center gap-5 pt-20 pb-6 px-16 md:text-left text-center">
          {/* Avatar 121×121 */}
          <div
            className="flex-shrink-0 rounded-full flex items-center justify-center overflow-hidden"
            style={{ width: 121, height: 121, backgroundColor: '#f3f3f5', border: '1px solid #e5e7eb' }}
          >
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-14 h-14" style={{ color: '#9ca3af' }} strokeWidth={1.2} />
            )}
          </div>

          {/* Name + pencil + stats */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <h1 className="font-bold" style={{ fontSize: 28, color: '#1E0A3C', letterSpacing: '-0.75px' }}>
                {user?.name}
              </h1>
              <button
                onClick={() => navigate('/profile')}
                aria-label="Edit profile"
                className="hover:opacity-60 transition-opacity"
                style={{ color: '#4B4D63' }}
              >
                <Pencil style={{ width: 16, height: 16 }} />
              </button>
            </div>
            <p style={{ fontSize: 14, color: '#4B4D63' }} className="whitespace-nowrap">
              {bookings.length} orders &nbsp;·&nbsp; 0 likes &nbsp;·&nbsp; 0 following
            </p>
          </div>
        </div>

        {/* ── Orders — near left margin ── */}
        <div className="ml-[420px] mr-16 mt-4"> 
        <section className="mb-20">
          <h2
            className="mb-6"
            style={{ fontSize: 20, color: '#39364F', letterSpacing: '-0.25px', fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', fontWeight: 400 }}
          >
            Orders
          </h2>

          {displayedOrders.length === 0 ? (
            <div className="flex flex-col items-center py-6">
              {/* Ticket scroll icon in light gray circle */}
              <div
                className="rounded-full flex items-center justify-center mb-6"
                style={{ width: 96, height: 96, backgroundColor: '#EEEDF2' }}
              >
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="9" y="12" width="34" height="26" rx="2.5" stroke="#6B7280" strokeWidth="1.8" fill="none"/>
                  <path d="M9 18 Q4 22 9 27" stroke="#6B7280" strokeWidth="1.8" fill="none"/>
                  <line x1="9" y1="38" x2="43" y2="38" stroke="#6B7280" strokeWidth="1.2" strokeDasharray="3 2.5"/>
                  <circle cx="9" cy="38" r="2.8" fill="#EEEDF2" stroke="#6B7280" strokeWidth="1.2"/>
                  <circle cx="43" cy="38" r="2.8" fill="#EEEDF2" stroke="#6B7280" strokeWidth="1.2"/>
                  <rect x="17" y="15" width="2" height="10" rx="0.7" fill="#6B7280"/>
                  <rect x="21" y="15" width="1.3" height="10" rx="0.5" fill="#6B7280"/>
                  <rect x="24" y="15" width="2.5" height="10" rx="0.7" fill="#6B7280"/>
                  <rect x="28.5" y="15" width="1.3" height="10" rx="0.5" fill="#6B7280"/>
                  <rect x="31.5" y="15" width="2" height="10" rx="0.7" fill="#6B7280"/>
                  <rect x="35.5" y="15" width="1.3" height="10" rx="0.5" fill="#6B7280"/>
                  <rect x="17" y="41" width="18" height="2" rx="1" fill="#9CA3AF"/>
                  <rect x="17" y="45" width="13" height="2" rx="1" fill="#9CA3AF"/>
                </svg>
              </div>

              <p style={{ fontSize: 20, color: '#6F7287', margin: '8px -0.25px 16px 0px', fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
                No upcoming orders
              </p>
              <button
                onClick={() => setOrderTab('past')}
                className="hover:underline"
                style={{ fontSize: 14, color: '#3659E3', padding: '0px 30px 1px', fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
              >
                See past orders
              </button>
            </div>
          ) : (
            <div className="space-y-3">
                  {displayedOrders.map((order: any) => (
                    <div
                      key={order.id}
                      onClick={() => {
                        setSelectedBooking(order);
                        setIsModalOpen(true);
                      }}
                      className="flex items-center gap-4 rounded-xl p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
                      style={{ border: '1px solid #EEEDF2' }}
                    >
                      {order.eventImage && (
                        <img src={order.eventImage} alt={order.eventTitle} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                           <p className="text-sm font-bold truncate group-hover:text-blue-600 transition-colors" style={{ color: '#1E0A3C' }}>{order.eventTitle}</p>
                           {order.status === 'cancelled' && (
                             <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded uppercase">Cancelled</span>
                           )}
                        </div>
                        <p className="text-xs mt-0.5 font-medium" style={{ color: '#4B4D63' }}>{order.eventDate} • {order.eventTime || 'TBA'}</p>
                        <p className="text-xs truncate" style={{ color: '#6B7280' }}>{order.eventVenue}, {order.eventLocation}</p>
                        <div className="flex items-center gap-2 mt-1">
                           <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold">
                             {order.tickets?.reduce((acc: number, t: any) => acc + t.quantity, 0)} Ticket(s)
                           </span>
                           <span className="text-[10px] text-gray-400">Order #{order.id}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: '#6B7280' }} />
                    </div>
                  ))}
            </div>
          )}
        </section>

        {mainTab === 'liked' && (
          <section className="mb-12">
            <h3 className="text-xl font-bold mb-6" style={{ color: '#1E0A3C' }}>Liked Events</h3>
            {Object.keys(likes).filter(k => likes[k]).length === 0 ? (
               <p className="text-gray-500">You haven't liked any events yet.</p>
            ) : (
               <p className="text-gray-500">You have {Object.keys(likes).filter(k => likes[k]).length} liked events. (Event items would render here using event IDs)</p>
            )}
          </section>
        )}

        {mainTab === 'following' && (
          <section className="mb-12">
            <h3 className="text-xl font-bold mb-6" style={{ color: '#1E0A3C' }}>Following Organizers</h3>
            {Object.keys(follows).filter(k => follows[k]).length === 0 ? (
               <p className="text-gray-500">You aren't following any organizers yet.</p>
            ) : (
               <p className="text-gray-500">You are following {Object.keys(follows).filter(k => follows[k]).length} organizers. (Organizer cards would render here using organizer IDs)</p>
            )}
          </section>
        )}

        {/* ── Interests ── */}
        <section className="max-w-[680px]">
          <hr style={{ borderColor: '#c4c4c4', borderTopWidth: 1 }} />
          <div style={{ padding: '48px 0px 64px' }}>
            <Link
              to="/interests"
              className="flex items-center gap-1 hover:opacity-70 transition-opacity"
              style={{ fontSize: 20, color: '#39364F', fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', fontWeight: 400 }}
            >
              Interests
              <ChevronRight className="w-4 h-4 ml-0.5" style={{ color: '#39364F' }} />
            </Link>
          </div>
          <hr style={{ borderColor: '#c4c4c4', borderTopWidth: 1 }} />
        </section>

        {/* ── Tickets missing? ── */}
        <section className="mt-6 max-w-[680px]">
          <div
            className="flex items-center gap-4 rounded-xl"
            style={{ backgroundColor: '#F8F7FA', padding: '20px 24px', border: '1.5px solid #9ca3af' }}
          >
            {/* Dark circle i icon */}
            <div
              className="rounded-full flex items-center justify-center flex-shrink-0"
              style={{ width: 40, height: 40, backgroundColor: '#1E0A3C', border: '2px solid #1E0A3C' }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="white" strokeWidth="1.5"/>
                <rect x="9.25" y="8.5" width="1.5" height="6" rx="0.75" fill="white"/>
                <circle cx="10" cy="6.5" r="0.85" fill="white"/>
              </svg>
            </div>
            <div>
              <p style={{ fontSize: 14, color: '#1E0A3C', fontWeight: 700, fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', marginBottom: 2 }}>
                Tickets missing?
              </p>
              <Link
                to="/search"
                className="hover:underline"
                style={{ fontSize: 16, color: '#3659E3', fontFamily: '"Neue Plak", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', fontWeight: 600 }}
              >
                Find my tickets
              </Link>
            </div>
          </div>
        </section>

        </div>{/* end centered wrapper */}

        <TicketBookingModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          event={{} as any} // Not needed for view mode but required by props
          viewBooking={selectedBooking as any}
        />

      </div>
    </div>
  )
}

export default TicketsPage
