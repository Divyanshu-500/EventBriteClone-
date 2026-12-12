import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Share2 } from 'lucide-react'
import { mockEvents } from '../../utils/mockData'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import ShareModal from '../../components/common/ShareModal'

const SavedEventsPage: React.FC = () => {
  const { savedEvents, toggleSaveEvent, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const [selectedEvent, setSelectedEvent] = useState<{ title: string; id: string } | null>(null)

  const liked = savedEvents
    .map(id => mockEvents.find(ev => ev.id === id))
    .filter(Boolean) as typeof mockEvents

  const handleShare = (event: { title: string; id: string }) => {
    setSelectedEvent(event)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 pt-20">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-[#d1410c]" />
          </div>
          <h2 className="text-2xl font-black text-[#1e0a3c] mb-3">Sign in to see liked events</h2>
          <p className="text-gray-500 mb-8">Save events you're interested in and access them anytime</p>
          <Link to="/login" className="bg-[#d1410c] text-white font-bold px-10 py-3 rounded-[4px] inline-block hover:bg-[#b83509] transition-colors text-sm uppercase tracking-wide">
            Sign in
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-7xl lg:ml-24 px-4 pt-24 pb-12">
        <h1 className="text-[48px] font-black text-[#1e0a3c] mb-12">Likes</h1>

        {liked.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No liked events yet</h3>
            <p className="text-gray-500 mb-8">Tap the heart icon on any event details page to save it here</p>
            <Link to="/" className="text-[#3d5af1] font-bold uppercase tracking-wide text-sm hover:underline">
              Browse events
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {liked.map(event => (
              <div key={event.id} className="group bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow max-w-[760px]">
                <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
                  {/* Left: Info */}
                  <div className="flex-1 min-w-0 pr-4">
                    <Link to={`/events/${event.id}`}>
                      <h2 className="text-[18px] font-bold text-[#1e0a3c] leading-tight hover:text-[#d1410c] transition-colors mb-2">
                        {event.title}
                      </h2>
                    </Link>
                    <p className="text-[14px] font-bold text-[#d1410c] mb-1">
                      {event.date} {event.time}
                    </p>
                    <p className="text-[14px] text-gray-500">
                      {event.priceLabel === 'Free' ? 'Free' : `Starts at ${event.priceLabel}`}
                    </p>
                  </div>

                  {/* Right: Image and Actions */}
                  <div className="flex flex-col items-end gap-3 flex-shrink-0">
                    <Link to={`/events/${event.id}`} className="w-[210px] h-[115px] rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                      <img 
                        src={event.image} 
                        alt={event.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="flex items-center gap-3 pr-1">
                      <button 
                        onClick={() => toggleSaveEvent(event.id)}
                        className="p-2.5 rounded-full hover:bg-gray-50 transition-colors border border-gray-100 shadow-sm bg-white"
                        title="Remove from liked"
                      >
                        <Heart className="w-5 h-5 text-[#d1410c] fill-[#d1410c]" />
                      </button>
                      <button 
                        onClick={() => handleShare(event)}
                        className="p-2.5 rounded-full hover:bg-gray-50 transition-colors border border-gray-100 shadow-sm bg-white"
                        title="Share event"
                      >
                        <Share2 className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ShareModal 
        isOpen={!!selectedEvent} 
        onClose={() => setSelectedEvent(null)}
        eventTitle={selectedEvent?.title || ''}
        eventUrl={`https://www.eventbrite.com/e/${selectedEvent?.id || ''}`}
      />
    </div>
  )
}

export default SavedEventsPage
