import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin } from 'lucide-react'

interface SearchBarProps {
  defaultQuery?: string
  defaultLocation?: string
  variant?: 'hero' | 'inline'
  className?: string
}

const SearchBar: React.FC<SearchBarProps> = ({
  defaultQuery = '',
  defaultLocation = 'Pune',
  variant = 'inline',
  className = '',
}) => {
  const [query, setQuery] = useState(defaultQuery)
  const [location, setLocation] = useState(defaultLocation)
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query)
    if (location.trim()) params.set('location', location)
    navigate(`/search?${params.toString()}`)
  }

  if (variant === 'hero') {
    return (
      <form
        onSubmit={handleSearch}
        className={`flex items-center bg-white rounded-full shadow-2xl overflow-hidden max-w-2xl mx-auto ${className}`}
      >
        <div className="flex items-center flex-1 px-5 py-3 gap-2">
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search events, artists, venues"
            className="flex-1 text-base outline-none bg-transparent placeholder-gray-400"
          />
        </div>
        <div className="w-px h-8 bg-gray-200 flex-shrink-0" />
        <div className="flex items-center px-4 py-3 gap-2">
          <MapPin className="w-5 h-5 text-[#3d5af1] flex-shrink-0" />
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="Location"
            className="w-28 text-base outline-none bg-transparent text-[#3d5af1] font-medium placeholder-[#3d5af1]/50"
          />
        </div>
        <button
          type="submit"
          className="bg-[#d1410c] text-white font-bold px-7 py-3 text-base hover:bg-[#b83509] transition-colors flex items-center gap-2 m-1 rounded-full"
        >
          <Search className="w-4 h-4" />
          Search
        </button>
      </form>
    )
  }

  return (
    <form
      onSubmit={handleSearch}
      className={`flex items-center border border-gray-300 rounded-full overflow-hidden hover:border-gray-400 focus-within:border-[#d1410c] focus-within:shadow-sm transition-all ${className}`}
    >
      <div className="flex items-center flex-1 pl-4 pr-2 gap-2">
        <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search events"
          className="flex-1 py-2.5 text-sm outline-none bg-transparent"
        />
      </div>
      <div className="flex items-center border-l border-gray-200 pl-3 pr-3 gap-1">
        <MapPin className="w-4 h-4 text-[#3d5af1] flex-shrink-0" />
        <input
          type="text"
          value={location}
          onChange={e => setLocation(e.target.value)}
          placeholder="Location"
          className="w-20 py-2.5 text-sm outline-none bg-transparent text-[#3d5af1] font-medium"
        />
      </div>
      <button type="submit" className="bg-[#d1410c] text-white px-4 py-2.5 hover:bg-[#b83509] transition-colors">
        <Search className="w-4 h-4" />
      </button>
    </form>
  )
}

export default SearchBar
