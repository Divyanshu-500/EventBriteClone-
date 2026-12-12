import React, { useState, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Calendar, MapPin, Share2, Heart, ChevronDown, ChevronUp,
  ExternalLink, Users, Clock, Globe, Twitter, Facebook, Link2, Tag, Star, Send
} from 'lucide-react'
import TicketSelector from '../../components/event/TicketSelector'
import EventCard from '../../components/event/EventCard'
import ContactModal from '../../components/common/ContactModal'
import { mockEvents, mockReviews } from '../../utils/mockData'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { Review } from '../../types'

const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { savedEvents, toggleSaveEvent, isAuthenticated, user } = useAuth()
  const { showToast } = useToast()
  const [showFullDesc, setShowFullDesc] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [isFollowing, setIsFollowing] = useState(false)
  const [reviews, setReviews] = useState<Review[]>(mockReviews.filter(r => r.eventId === id))
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const shareRef = useRef<HTMLDivElement>(null)

  const event = mockEvents.find(e => e.id === id)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShareOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!event) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <Calendar className="w-10 h-10 text-gray-400" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Event not found</h1>
        <p className="text-gray-500 mb-8 text-center max-w-md">The event you're looking for might have been removed or the link is incorrect.</p>
        <Link to="/" className="bg-[#d1410c] text-white font-bold px-8 py-3 rounded-full hover:bg-[#b83509] transition-colors">
          Browse more events
        </Link>
      </div>
    )
  }

  const isSaved = savedEvents.includes(event.id)
  const similar = mockEvents.filter(e => e.id !== event.id && e.category === event.category).slice(0, 4)
  const avgRating = reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : '0.0'
  const freeTickets = event.tickets || [
    { id: 'free', name: 'Free Registration', price: 0, quantity: 500, sold: 100, minPerOrder: 1, maxPerOrder: 5, isVisible: true }
  ]

  const handleSave = () => {
    if (!isAuthenticated) { showToast('Please sign in to liked events', 'info'); return }
    toggleSaveEvent(event.id)
    showToast(isSaved ? 'Event removed from liked' : 'Event liked!', 'success')
  }

  const handleShare = (platform: string) => {
    showToast(`Shared on ${platform}!`, 'success')
    setShareOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero banner */}
      <div className="w-full bg-gray-900 relative overflow-hidden" style={{ height: '360px' }}>
        <img
          src={event.bannerImage || event.image}
          alt={event.title}
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <nav className="text-xs text-gray-500 flex items-center gap-1">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span>›</span>
          <Link to={`/search?category=${encodeURIComponent(event.categorySlug || '')}`} className="hover:text-gray-700">{event.category}</Link>
          <span>›</span>
          <span className="text-gray-700 truncate max-w-xs">{event.title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Title section */}
            <div className="mb-6">
              <span className="text-xs font-semibold text-[#d1410c] uppercase tracking-wide bg-orange-50 px-2 py-1 rounded mb-3 inline-block">
                {event.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 leading-tight mb-4">{event.title}</h1>

              {/* Quick info */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-[#d1410c]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{event.date}</p>
                    <p className="text-sm text-gray-500">{event.time}{event.endDate && event.endDate !== event.date ? ` – ${event.endDate}` : ''}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    {event.isOnline ? <Globe className="w-5 h-5 text-[#d1410c]" /> : <MapPin className="w-5 h-5 text-[#d1410c]" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{event.isOnline ? 'Online Event' : event.venue}</p>
                    <p className="text-sm text-gray-500">{event.location}</p>
                    {!event.isOnline && (
                      <a href="#map" className="text-xs text-[#3d5af1] font-medium hover:underline mt-0.5 flex items-center gap-1">
                        Show map <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                {event.attendees && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-[#d1410c]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{event.attendees.toLocaleString()} attendees</p>
                      {event.maxAttendees && (
                        <p className="text-sm text-gray-500">{event.maxAttendees - event.attendees} spots left</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Organizer */}
            <div className="flex items-center gap-3 py-4 border-y border-gray-100 mb-6">
              <img
                src={event.organizer?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(event.organizer?.name || 'O')}&background=d1410c&color=fff`}
                alt={event.organizer?.name || 'Organizer'}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500">Organized by</p>
                <Link to={`/organizer/${event.organizer?.id || ''}`} className="text-sm font-bold text-gray-900 hover:text-[#d1410c] transition-colors">
                  {event.organizer?.name || 'Organizer'}
                </Link>
              </div>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => {
                    setIsFollowing(!isFollowing);
                    showToast(isFollowing ? 'Unfollowed organizer' : 'Following organizer!', 'success');
                  }}
                  className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-colors ${isFollowing ? 'bg-gray-900 text-white' : 'border border-gray-300 hover:border-gray-500'}`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button 
                  onClick={() => setIsContactModalOpen(true)}
                  className="text-xs text-[#3d5af1] hover:underline font-medium text-center"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* About */}
            <div className="mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">About this event</h2>
              <div className={`text-sm text-gray-700 leading-relaxed overflow-hidden transition-all duration-300 ${showFullDesc ? '' : 'max-h-32'}`}>
                <p className="mb-3">{event.description}</p>
                <p className="mb-3">This event is open to all professionals looking to expand their knowledge and network. Whether you're a seasoned expert or just starting out, you'll find valuable insights and connections here.</p>
                <p>Refreshments will be provided. Please arrive 15 minutes early to register and get your badge. We look forward to seeing you there!</p>
              </div>
              <button
                onClick={() => setShowFullDesc(!showFullDesc)}
                className="text-sm text-[#3d5af1] font-semibold mt-2 flex items-center gap-1 hover:underline"
              >
                {showFullDesc ? <>Show less <ChevronUp className="w-4 h-4" /></> : <>Read more <ChevronDown className="w-4 h-4" /></>}
              </button>
            </div>

            {/* Tags */}
            {event.tags && event.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {event.tags.map(tag => (
                  <Link
                    key={tag}
                    to={`/search?q=${tag}`}
                    className="flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-colors"
                  >
                    <Tag className="w-3 h-3" /> {tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Agenda */}
            {event.agenda && event.agenda.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Agenda</h2>
                <div className="space-y-3">
                  {event.agenda.map((item, i) => (
                    <div key={item.id} className="flex gap-4 relative">
                      {i < event.agenda!.length - 1 && (
                        <div className="absolute left-[19px] top-8 bottom-0 w-0.5 bg-gray-200" />
                      )}
                      <div className="w-10 h-10 rounded-full bg-[#d1410c] flex items-center justify-center flex-shrink-0 z-10">
                        <Clock className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-xs text-gray-500 font-medium">{item.time}</p>
                            <h4 className="text-sm font-bold text-gray-900 mt-0.5">{item.title}</h4>
                            {item.speaker && <p className="text-xs text-gray-500 mt-0.5">Speaker: {item.speaker}</p>}
                            {item.description && <p className="text-xs text-gray-600 mt-1">{item.description}</p>}
                          </div>
                          {item.duration && (
                            <span className="text-xs text-gray-400 flex-shrink-0 ml-3">{item.duration} min</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Map */}
            {!event.isOnline && (
              <div id="map" className="mb-8">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Location</h2>
                <div className="w-full h-56 bg-gray-200 rounded-xl overflow-hidden relative">
                  <img
                    src={`https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(event.location || '')}&zoom=14&size=800x300&markers=color:red|${encodeURIComponent(event.location || '')}&key=DEMO`}
                    alt="Map"
                    className="w-full h-full object-cover"
                    onError={e => {
                      const t = e.target as HTMLImageElement
                      t.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-200">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-[#d1410c] mx-auto mb-2" />
                      <p className="text-sm font-bold text-gray-900">{event.venue}</p>
                      <p className="text-xs text-gray-600">{event.location}</p>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(event.location || '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs text-[#3d5af1] font-semibold hover:underline"
                      >
                        Open in Google Maps <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Reviews Section */}
            <div className="mb-12 pt-8 border-t border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Reviews</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star key={star} className={`w-4 h-4 ${star <= Math.round(Number(avgRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm font-bold text-gray-900">{avgRating}</span>
                    <span className="text-sm text-gray-500">({reviews.length} reviews)</span>
                  </div>
                </div>
                {isAuthenticated && (
                  <a href="#write-review" className="text-sm font-bold text-[#3d5af1] hover:underline">Write a review</a>
                )}
              </div>

              {/* Review list */}
              <div className="space-y-6 mb-8">
                {reviews.length > 0 ? reviews.map(review => (
                  <div key={review.id} className="border-b border-gray-50 pb-6 last:border-0">
                    <div className="flex items-center gap-3 mb-2">
                      <img src={review.userAvatar} alt={review.userName} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">{review.userName}</p>
                        <p className="text-xs text-gray-500">{review.date}</p>
                      </div>
                      <div className="ml-auto flex">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className={`w-3 h-3 ${star <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                  </div>
                )) : (
                  <p className="text-sm text-gray-500 italic">No reviews yet. Be the first to share your thoughts!</p>
                )}
              </div>

              {/* Write review form */}
              {isAuthenticated ? (
                <div id="write-review" className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Write a review</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-gray-600">Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button 
                          key={star} 
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="hover:scale-110 transition-transform"
                        >
                          <Star className={`w-6 h-6 ${star <= newReview.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <textarea 
                      placeholder="Share your experience..."
                      className="w-full rounded-xl border border-gray-300 p-4 text-sm focus:border-[#d1410c] outline-none transition-colors min-h-[100px]"
                      value={newReview.comment}
                      onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                    />
                    <button 
                      onClick={() => {
                        if (!newReview.comment.trim()) return;
                        const review: Review = {
                          id: `r-${Date.now()}`,
                          eventId: event.id,
                          userId: user?.id || 'anon',
                          userName: user?.name || 'Anonymous',
                          userAvatar: user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'A')}`,
                          rating: newReview.rating,
                          comment: newReview.comment,
                          date: new Date().toISOString().split('T')[0]
                        };
                        setReviews([review, ...reviews]);
                        setNewReview({ rating: 5, comment: '' });
                        showToast('Review submitted!', 'success');
                      }}
                      className="absolute bottom-3 right-3 bg-[#d1410c] text-white p-2 rounded-lg hover:bg-[#b83509] transition-colors shadow-lg"
                      title="Submit Review"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                  <p className="text-sm text-gray-500 mb-3">Please sign in to write a review</p>
                  <Link to="/login" className="text-sm font-bold text-[#d1410c] hover:underline">Sign In</Link>
                </div>
              )}
            </div>

            {/* Similar events */}
            {similar.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">More events like this</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {similar.map(ev => <EventCard key={ev.id} event={ev} />)}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="lg:sticky lg:top-24 space-y-4">
              {/* Ticket selector */}
              <TicketSelector event={event} />

              {/* Share & Save */}
              <div className="flex gap-3">
                <div className="relative flex-1" ref={shareRef}>
                  <button
                    onClick={() => setShareOpen(!shareOpen)}
                    className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-xl py-3 text-sm font-semibold hover:bg-gray-50 transition-colors"
                  >
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                  {shareOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-10">
                      <button onClick={() => handleShare('Twitter')} className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Twitter className="w-4 h-4 text-sky-400" /> Twitter
                      </button>
                      <button onClick={() => handleShare('Facebook')} className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Facebook className="w-4 h-4 text-blue-600" /> Facebook
                      </button>
                      <button onClick={() => { navigator.clipboard.writeText(window.location.href); handleShare('clipboard') }} className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Link2 className="w-4 h-4 text-gray-500" /> Copy link
                      </button>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleSave}
                  className="flex items-center justify-center gap-2 border border-gray-300 rounded-xl px-5 py-3 text-sm font-semibold hover:bg-gray-50 transition-colors"
                  title={isSaved ? 'Remove from liked' : 'Like event'}
                >
                  {isSaved ? <Heart className="w-4 h-4 text-[#d1410c] fill-[#d1410c]" /> : <Heart className="w-4 h-4" />}
                </button>
              </div>

              {/* Event details card */}
              <div className="border border-gray-200 rounded-xl p-4 space-y-3">
                <h3 className="text-sm font-bold text-gray-900">Event details</h3>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>{event.date} · {event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  {event.isOnline ? <Globe className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                  <span className="truncate">{event.isOnline ? 'Online' : event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Tag className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>{event.priceLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
        organizerName={event.organizer?.name || 'Organizer'}
        eventTitle={event.title}
      />
    </div>
  )
}

export default EventDetailsPage
