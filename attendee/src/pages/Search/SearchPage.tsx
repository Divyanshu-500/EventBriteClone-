import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal, Grid3X3, List, X, MapPin } from 'lucide-react'
import FilterSidebar from '../../components/search/FilterSidebar'
import EventCard from '../../components/event/EventCard'
import { Event, FilterOptions } from '../../types'
import { mockEvents } from '../../utils/mockData'

const sortOptions = ['Relevance', 'Date', 'Price: Low to High', 'Price: High to Low']

const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('Relevance')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({})
  const [qValue, setQValue] = useState(searchParams.get('q') || '')
  const [locValue, setLocValue] = useState(searchParams.get('location') || '')

  const q = searchParams.get('q') || ''
  const location = searchParams.get('location') || ''
  const category = searchParams.get('category') || ''
  const online = searchParams.get('online') === 'true'

  useEffect(() => {
    setQValue(q)
    setLocValue(location)
  }, [q, location])

  useEffect(() => {
    const init: FilterOptions = {}
    if (category) init.category = category
    if (online) init.isOnline = true
    setFilters(init)
  }, [category, online])

  const isDateInRange = (eventDate: string | undefined, range: string) => {
    if (!eventDate) return false;
    const todayStr = "Mar 20"; // Reference date for mock data
    const tomorrowStr = "Mar 21";
    const weekendStrs = ["Mar 21", "Mar 22"];

    const rangeLower = range.toLowerCase();
    
    if (rangeLower === 'today') return eventDate.includes(todayStr);
    if (rangeLower === 'tomorrow') return eventDate.includes(tomorrowStr);
    if (rangeLower === 'weekend') return weekendStrs.some(s => eventDate.includes(s));
    
    // Fallback for "This week" or "This month" - for mock, show all future events
    return true;
  };

  const filtered = mockEvents.filter(ev => {
    // Keyword search
    if (q) {
      const searchTerms = q.toLowerCase();
      const matchTitle = ev.title.toLowerCase().includes(searchTerms);
      const matchDesc = ev.description.toLowerCase().includes(searchTerms);
      const matchTags = ev.tags?.some(t => t.toLowerCase().includes(searchTerms));
      const matchOrg = ev.organizer?.name.toLowerCase().includes(searchTerms);
      const matchCat = ev.category.toLowerCase().includes(searchTerms);
      if (!matchTitle && !matchDesc && !matchTags && !matchOrg && !matchCat) return false;
    }

    // Location search
    if (location && location !== 'All') {
      const locLower = location.toLowerCase();
      const matchCity = ev.city.toLowerCase().includes(locLower);
      const matchLoc = ev.location?.toLowerCase().includes(locLower);
      const matchOnline = locLower === 'online' && ev.isOnline;
      
      if (!matchCity && !matchLoc && !matchOnline && !ev.isOnline) return false;
    }

    // Category filter
    if (filters.category && filters.category !== 'All' && ev.category !== filters.category) return false;

    // Price filter
    if (filters.price === 'free' && !ev.isFree) return false;
    if (filters.price === 'paid' && ev.isFree) return false;

    // Online/Offline filter
    if (filters.isOnline === true && !ev.isOnline) return false;
    if (filters.isOnline === false && ev.isOnline) return false;

    // Date range filter (mock logic)
    if (filters.dateRange) {
      if (!isDateInRange(ev.date, filters.dateRange)) return false;
    }

    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    const priceA = a.price || 0;
    const priceB = b.price || 0;
    if (sortBy === 'Price: Low to High') return priceA - priceB;
    if (sortBy === 'Price: High to Low') return priceB - priceA;
    return 0
  })

  const activeFilterCount = Object.values(filters).filter(Boolean).length

  return (
    <div className="min-h-screen bg-white">
      {/* Search header */}
      <div className="bg-white border-b border-gray-200 sticky top-14 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center border border-gray-300 rounded-full px-4 py-2 gap-2 focus-within:border-gray-500">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={qValue}
                onChange={e => setQValue(e.target.value)}
                placeholder="Search events"
                className="flex-1 text-sm outline-none bg-transparent"
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    setSearchParams(p => { p.set('q', qValue); return p })
                  }
                }}
              />
            </div>
            <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 gap-2 min-w-[140px] md:min-w-[160px] focus-within:border-gray-500">
              <MapPin className="w-4 h-4 text-[#3d5af1] flex-shrink-0" />
              <input
                type="text"
                value={locValue}
                onChange={e => setLocValue(e.target.value)}
                placeholder="Location"
                className="flex-1 text-sm outline-none bg-transparent text-[#3d5af1] font-medium"
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    setSearchParams(p => { p.set('location', locValue); return p })
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar desktop */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <FilterSidebar filters={filters} onChange={setFilters} />
          </aside>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {/* Results header */}
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {q ? `Results for "${q}"` : location ? `Events in ${location}` : category ? `${category} Events` : 'All Events'}
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">{sorted.length} events found</p>
              </div>
              <div className="flex items-center gap-3">
                {/* Mobile filter button */}
                <button
                  onClick={() => setShowFilters(true)}
                  className="md:hidden flex items-center gap-2 border border-gray-300 rounded-full px-3 py-1.5 text-sm font-medium hover:bg-gray-50"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-[#d1410c] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-full px-3 py-1.5 text-sm font-medium outline-none bg-white cursor-pointer hover:border-gray-400"
                >
                  {sortOptions.map(s => <option key={s}>{s}</option>)}
                </select>

                {/* View toggle */}
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                    title="Grid view"
                  >
                    <Grid3X3 className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 border-l border-gray-200 ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                    title="List view"
                  >
                    <List className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filters */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {filters.dateRange && (
                  <FilterChip label={filters.dateRange} onRemove={() => setFilters(f => ({ ...f, dateRange: undefined }))} />
                )}
                {filters.category && (
                  <FilterChip label={filters.category} onRemove={() => setFilters(f => ({ ...f, category: undefined }))} />
                )}
                {filters.price && (
                  <FilterChip label={filters.price === 'free' ? 'Free' : 'Paid'} onRemove={() => setFilters(f => ({ ...f, price: undefined }))} />
                )}
                {filters.isOnline !== undefined && (
                  <FilterChip label={filters.isOnline ? 'Online' : 'In-person'} onRemove={() => setFilters(f => ({ ...f, isOnline: undefined }))} />
                )}
              </div>
            )}

            {/* Results */}
            {sorted.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No events found</h3>
                <p className="text-gray-500 mb-6 text-sm">Try adjusting your filters or search in a different location</p>
                <button 
                  onClick={() => {
                    setFilters({});
                    setSearchParams({});
                  }} 
                  className="bg-[#d1410c] text-white font-bold px-8 py-3 rounded-full hover:bg-[#b83509] transition-colors text-sm"
                >
                  Clear all filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sorted.map(ev => <EventCard key={ev.id} event={ev} />)}
              </div>
            ) : (
              <div className="space-y-3">
                {sorted.map(ev => <EventListRow key={ev.id} event={ev} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white overflow-y-auto p-4 shadow-xl">
            <FilterSidebar filters={filters} onChange={setFilters} onClose={() => setShowFilters(false)} />
            <button
              onClick={() => setShowFilters(false)}
              className="w-full mt-4 btn-primary py-3"
            >
              Show {sorted.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const FilterChip: React.FC<{ label: string; onRemove: () => void }> = ({ label, onRemove }) => (
  <span className="flex items-center gap-1.5 bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">
    {label}
    <button onClick={onRemove} className="hover:text-gray-900">
      <X className="w-3.5 h-3.5" />
    </button>
  </span>
)

const EventListRow: React.FC<{ event: Event }> = ({ event }) => (
  <Link to={`/events/${event.id}`} className="flex gap-4 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow group">
    <div className="w-40 h-28 flex-shrink-0 rounded-lg overflow-hidden">
      <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold text-[#d1410c]">{event.date} · {event.time}</p>
      <h3 className="text-base font-bold text-gray-900 mt-1 group-hover:text-[#d1410c] transition-colors line-clamp-2">{event.title}</h3>
      <p className="text-sm text-gray-500 mt-1 truncate">{event.location}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-bold text-gray-800">{event.priceLabel}</span>
        <span className="text-xs text-gray-400">{event.organizer?.name || 'Organizer'}</span>
      </div>
    </div>
  </Link>
)

export default SearchPage
