import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowUpRight, MapPin, ChevronDown } from 'lucide-react'
import CategoryCard from '../../components/event/CategoryCard'
import EventCard from '../../components/event/EventCard'
import { mockEvents, mockCategories, mockCities, popularCities } from '../../utils/mockData'
import bannerImage from '../../assets/banner.png'

const tabs = ['All', 'For you', 'Today', 'This weekend']

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All')
  const [city, setCity] = useState('Pune')
  const [showCityPicker, setShowCityPicker] = useState(false)
  const cityPickerRef = useRef<HTMLDivElement>(null)
  const citiesRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cityPickerRef.current && !cityPickerRef.current.contains(event.target as Node)) {
        setShowCityPicker(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getFilteredEvents = () => {
    let filtered = mockEvents.filter(e => e.city === city || e.city === 'Online');

    if (activeTab === 'Today') {
      const today = new Date().toISOString().split('T')[0];
      filtered = filtered.filter(e => e.date === today);
    } else if (activeTab === 'This weekend') {
      // Logic for this weekend (Fri-Sun)
      filtered = filtered.filter(e => {
        if (!e.date) return false;
        const d = new Date(e.date).getDay();
        return d === 0 || d === 5 || d === 6;
      });
    } else if (activeTab === 'For you') {
      // Mock logic for "For you" - just show first 4
      filtered = filtered.slice(0, 4);
    }

    return filtered;
  };

  const filteredEvents = getFilteredEvents();

  const scrollCities = (dir: 'left' | 'right') => {
    if (citiesRef.current) {
      citiesRef.current.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' })
    }
  }

  const puneEvents = mockEvents.filter(e => e.city === 'Pune' || e.city === 'Online')
  const onlineEvents = mockEvents.filter(e => e.isOnline)
  const weekendEvents = mockEvents.slice(4, 8)

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative w-full overflow-hidden flex justify-center" style={{ height: '400px' }}>
        <img
          src={bannerImage}
          alt="Live Music Event"
          className="h-full object-cover rounded-2xl"
          style={{ width: '90%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r" />
        {/* <div className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-16 max-w-2xl">
          <div className="mb-3">
            <span className="bg-[#f05537] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-widest">
              GET INTO IT
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-none mb-2 uppercase">
            <span className="bg-[#6c3fc5] px-2 py-0.5 mr-1">FROM POP BALLADS</span>
          </h1>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-none mb-6 uppercase">
            <span className="bg-[#d1410c] px-2 py-0.5 mr-1">TO EMO ENCORES</span>
          </h1>
          <button
            onClick={() => navigate('/search?category=music')}
            className="bg-white text-gray-900 font-bold px-6 py-3 rounded-full text-sm hover:bg-gray-100 transition-colors"
          >
            Get Into Live Music
          </button>
        </div> */}
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between overflow-x-auto scrollbar-hide gap-4 pb-2">
            {mockCategories.map(cat => (
              <CategoryCard key={cat.id} name={cat.name} slug={cat.slug} icon={cat.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Browsing events in + tabs */}
      <section className="py-6 max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-4 relative" ref={cityPickerRef}>
          <span className="text-sm text-gray-600 font-medium">Browsing events in</span>
          <button
            onClick={() => setShowCityPicker(!showCityPicker)}
            className="flex items-center gap-1 text-sm font-bold text-[#3d5af1] hover:underline"
          >
            <MapPin className="w-4 h-4" />
            {city}
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {showCityPicker && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-40 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-gray-100 mb-1">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select City</p>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {mockCities.map(c => (
                  <button
                    key={c.id}
                    onClick={() => { setCity(c.name); setShowCityPicker(false); }}
                    className={`flex items-center gap-3 w-full px-4 py-3 text-sm transition-colors hover:bg-gray-50 ${city === c.name ? 'text-[#d1410c] font-bold bg-orange-50/50' : 'text-gray-700'}`}
                  >
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-gray-200 mb-6">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors -mb-px ${activeTab === tab
                ? 'border-[#d1410c] text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Events list */}
        <h2 className="text-2xl font-bold text-gray-900 mb-5">
          {activeTab === 'All' ? `Events in ${city}` : `${activeTab} events in ${city}`}
        </h2>
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {filteredEvents.slice(0, 8).map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-gray-50 rounded-2xl mb-8">
            <p className="text-gray-500 font-medium">No events found for this selection.</p>
            <button
              onClick={() => { setActiveTab('All'); }}
              className="text-[#d1410c] font-bold text-sm mt-2 hover:underline"
            >
              See all events in {city}
            </button>
          </div>
        )}

        <div className="text-center mb-8">
          <Link
            to={`/search?location=${city}`}
            className="inline-block border-2 border-gray-800 text-gray-800 font-bold px-6 py-3 rounded-full hover:bg-gray-800 hover:text-white transition-colors text-sm"
          >
            Show all events in {city}
          </Link>
        </div>
      </section>

      {/* Top destinations */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-gray-900">Top destinations in United States</h2>
            <div className="flex gap-2">
              <button
                onClick={() => scrollCities('left')}
                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => scrollCities('right')}
                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div ref={citiesRef} className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
            {mockCities.map(city => (
              <Link
                key={city.id}
                to={`/search?location=${city.name}`}
                className="flex-shrink-0 relative w-60 h-40 rounded-xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="text-white font-bold text-lg leading-tight">{city.name}</h3>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#d1410c] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Online Events */}
      <section className="py-8 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-gray-900">Online events</h2>
          <Link to="/search?online=true" className="text-sm font-semibold text-gray-700 hover:text-[#d1410c] transition-colors">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {onlineEvents.slice(0, 4).map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Weekend Events */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold text-gray-900">Things to do this weekend</h2>
            <Link to="/search?date=weekend" className="text-sm font-semibold text-gray-700 hover:text-[#d1410c] transition-colors">
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {weekendEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="pt-2 pb-10 max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">Popular cities</h2>

        <div className="flex flex-wrap gap-3">
          {popularCities.map(cityName => (
            <Link
              key={cityName}
              to={`/search?location=${cityName}`}
              className="flex items-center gap-2 bg-white border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-full transition"
            >
              <span className="text-gray-900 font-semibold text-sm">
                Things to do in {cityName}
              </span>
              <ArrowUpRight className="w-4 h-4 text-gray-400" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
