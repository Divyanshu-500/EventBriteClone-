import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Info } from 'lucide-react';
import { Event } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

interface EventCardProps {
  event: Event;
  variant?: 'default' | 'compact' | 'horizontal';
}

const EventCard: React.FC<EventCardProps> = ({ event, variant = 'default' }) => {
  const { savedEvents, toggleSaveEvent, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const isSaved = savedEvents.includes(event.id);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      showToast('Please sign in to liked events', 'info');
      return;
    }
    toggleSaveEvent(event.id);
    showToast(isSaved ? 'Event removed from liked' : 'Event liked!', 'success');
  };

  if (variant === 'horizontal') {
    return (
      <Link to={`/events/${event.id}`} className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors group">
        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 font-medium">{event.date} · {event.time}</p>
          <h3 className="text-sm font-bold text-gray-900 mt-0.5 line-clamp-2 group-hover:text-[#d1410c] transition-colors">{event.title}</h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{event.location}</p>
          <p className="text-xs font-semibold text-gray-700 mt-1">{event.priceLabel}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/events/${event.id}`} className="event-card group block">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-gray-100">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {event.goingFast && (
          <div className="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
            Going fast
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <p className="text-xs font-semibold text-[#d1410c] uppercase tracking-wide">
          {event.date} · {event.time}
        </p>
        <h3 className="text-sm font-bold text-gray-900 mt-1 line-clamp-2 leading-snug group-hover:text-[#d1410c] transition-colors">
          {event.title}
        </h3>
        {event.location && (
          <p className="text-xs text-gray-500 mt-1 truncate">{event.location}</p>
        )}
        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-800">{event.priceLabel}</p>
          </div>
          {event.isPromoted && (
            <span className="flex items-center gap-0.5 text-xs text-gray-400">
              Promoted <Info className="w-3 h-3" />
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-1 truncate">{event.organizer?.name}</p>
      </div>
    </Link>
  );
};

export default EventCard;
