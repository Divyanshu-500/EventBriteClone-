import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, Calendar } from 'lucide-react'
import { Organizer } from '../../types'
import { useToast } from '../../context/ToastContext'

interface OrganizerCardProps {
  organizer: Organizer
  variant?: 'default' | 'compact'
}

const OrganizerCard: React.FC<OrganizerCardProps> = ({ organizer, variant = 'default' }) => {
  const [following, setFollowing] = useState(organizer.isFollowing || false)
  const { showToast } = useToast()

  const handleFollow = (e: React.MouseEvent) => {
    e.preventDefault()
    setFollowing(!following)
    showToast(following ? `Unfollowed ${organizer.name}` : `Following ${organizer.name}!`, 'success')
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3">
        <Link to={`/organizer/${organizer.id}`}>
          <img
            src={organizer.avatar || `https://ui-avatars.com/api/?name=${organizer.name}&background=d1410c&color=fff`}
            alt={organizer.name}
            className="w-10 h-10 rounded-full object-cover"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/organizer/${organizer.id}`} className="text-sm font-bold text-gray-900 hover:text-[#d1410c] transition-colors truncate block">
            {organizer.name}
          </Link>
          <p className="text-xs text-gray-500">{organizer.followersCount?.toLocaleString()} followers</p>
        </div>
        <button
          onClick={handleFollow}
          className={`text-xs font-bold px-3 py-1.5 rounded-full transition-colors border ${
            following
              ? 'border-gray-300 text-gray-600 hover:border-gray-400'
              : 'border-[#d1410c] text-[#d1410c] hover:bg-[#d1410c] hover:text-white'
          }`}
        >
          {following ? 'Following' : 'Follow'}
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
      <Link to={`/organizer/${organizer.id}`} className="flex flex-col items-center text-center gap-3">
        <img
          src={organizer.avatar || `https://ui-avatars.com/api/?name=${organizer.name}&size=80&background=d1410c&color=fff`}
          alt={organizer.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-sm font-bold text-gray-900 hover:text-[#d1410c] transition-colors">{organizer.name}</h3>
          {organizer.bio && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{organizer.bio}</p>}
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {organizer.followersCount?.toLocaleString()}</span>
          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {organizer.eventsCount} events</span>
        </div>
      </Link>
      <button
        onClick={handleFollow}
        className={`mt-3 w-full py-2 rounded-full text-sm font-bold transition-colors border-2 ${
          following
            ? 'border-gray-300 text-gray-600 hover:border-gray-400'
            : 'border-[#d1410c] text-[#d1410c] hover:bg-[#d1410c] hover:text-white'
        }`}
      >
        {following ? '✓ Following' : '+ Follow'}
      </button>
    </div>
  )
}

export default OrganizerCard
