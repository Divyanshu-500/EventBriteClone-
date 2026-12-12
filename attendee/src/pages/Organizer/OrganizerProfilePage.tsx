import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Globe, Twitter, MapPin, Users, Calendar, Share2 } from 'lucide-react'
import EventCard from '../../components/event/EventCard'
import { mockOrganizers, mockEvents } from '../../utils/mockData'
import { useToast } from '../../context/ToastContext'

const OrganizerProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { showToast } = useToast()
  const [isFollowing, setIsFollowing] = useState(false)

  const organizer = mockOrganizers.find(o => o.id === id) || mockOrganizers[0]
  const events = mockEvents.filter(e => e.organizer?.id === organizer.id)
  const allEvents = events.length > 0 ? events : mockEvents.slice(0, 4).map(e => ({ ...e, organizer }))

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
    showToast(isFollowing ? `Unfollowed ${organizer.name}` : `Following ${organizer.name}!`, 'success')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="w-full h-48 bg-gradient-to-r from-[#d1410c] to-[#6c3fc5] relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1440&q=20')] bg-cover bg-center" />
      </div>

      <div className="max-w-5xl mx-auto px-4">
        {/* Profile header */}
        <div className="bg-white rounded-xl border border-gray-200 -mt-10 relative z-10 p-6 mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <img
              src={organizer.avatar || `https://ui-avatars.com/api/?name=${organizer.name}&size=96&background=d1410c&color=fff`}
              alt={organizer.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md -mt-10 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h1 className="text-xl font-black text-gray-900">{organizer.name}</h1>
                  <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {organizer.followersCount?.toLocaleString()} followers</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {organizer.eventsCount} events</span>
                  </div>
                  {organizer.bio && <p className="text-sm text-gray-600 mt-2">{organizer.bio}</p>}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={handleFollow}
                    className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${
                      isFollowing
                        ? 'border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                        : 'bg-[#d1410c] text-white hover:bg-[#b83509]'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                  <button
                    onClick={() => showToast('Link copied!', 'success')}
                    className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    <Share2 className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3">
                {organizer.website && (
                  <a href={organizer.website} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-[#3d5af1] hover:underline font-medium">
                    <Globe className="w-3.5 h-3.5" /> Website
                  </a>
                )}
                <a href="#" className="flex items-center gap-1 text-xs text-[#3d5af1] hover:underline font-medium">
                  <Twitter className="w-3.5 h-3.5" /> Twitter
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Events */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Events by {organizer.name}</h2>
            <span className="text-sm text-gray-500">{allEvents.length} events</span>
          </div>
          {allEvents.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {allEvents.map(ev => <EventCard key={ev.id} event={ev} />)}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 text-sm">No upcoming events</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default OrganizerProfilePage
