import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, MapPin, ChevronDown, Menu, X, Ticket, Plus, HelpCircle, User, LogOut, LayoutDashboard, Heart, Settings, Bell, Info, MessageSquare, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { EbNotification } from '../../types';
import ContactModal from '../common/ContactModal';

const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Pune');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [helpMenuOpen, setHelpMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const { user, isAuthenticated, logout, notifications, markNotificationAsRead, clearNotifications } = useAuth();
  const navigate = useNavigate();
  const currentLocation = useLocation();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const helpMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
      if (helpMenuRef.current && !helpMenuRef.current.contains(event.target as Node)) {
        setHelpMenuOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sync search inputs with URL params
  useEffect(() => {
    const params = new URLSearchParams(currentLocation.search);
    const q = params.get('q') || '';
    const loc = params.get('location') || 'Pune';
    setSearchQuery(q);
    setLocation(loc);
  }, [currentLocation.search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (location.trim()) params.set('location', location.trim());
    
    navigate(`/search?${params.toString()}`);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-14 gap-3">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-1">
            <span className="text-[#f05537] font-bold text-xl hidden sm:block">eventbrite</span>
          </Link>

          {/* Search bar - desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl items-center border border-gray-300 rounded-full overflow-hidden hover:border-gray-400 focus-within:border-gray-400 focus-within:shadow-sm">
            <div className="flex items-center pl-3 pr-2 flex-1">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search events"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 pl-2 py-2 text-sm outline-none bg-transparent"
              />
            </div>
            <div className="flex items-center border-l border-gray-200 pl-2 pr-2 gap-1">
              <MapPin className="w-4 h-4 text-[#3d5af1] flex-shrink-0" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-20 py-2 text-sm outline-none bg-transparent text-[#3d5af1] font-medium"
              />
            </div>
            <button type="submit" className="bg-[#d1410c] text-white px-4 py-2 h-full hover:bg-[#b83509] p-2.5 m-0.5 rounded-full transition-colors">
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1 ml-2 flex-shrink-0">
            <Link to="/search" className="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 whitespace-nowrap">
              Find Events
            </Link>
            <Link to="/create-event" className="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 whitespace-nowrap">
              Create Events
            </Link>

            {/* Help Center dropdown */}
            <div className="relative" ref={helpMenuRef}>
              <button
                className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 whitespace-nowrap"
                onClick={() => setHelpMenuOpen(!helpMenuOpen)}
              >
                Help Center <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {helpMenuOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-none shadow-lg border border-gray-100 py-2 z-50">
                  <Link to="/help" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setHelpMenuOpen(false)}>
                    <HelpCircle className="w-4 h-4" /> Help Center
                  </Link>
                  <button 
                    onClick={() => { setHelpMenuOpen(false); setIsContactModalOpen(true); }}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors w-full text-left whitespace-nowrap"
                  >
                    <Settings className="w-4 h-4" /> Contact the event organizer
                  </button>
                </div>
              )}
            </div>

            <Link to="/tickets" className="text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 whitespace-nowrap">
              Find my tickets
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                {/* Notifications */}
                <div className="relative" ref={notificationsRef}>
                  <button
                    onClick={() => setNotificationsOpen(!notificationsOpen)}
                    className="p-2 text-gray-500 hover:text-gray-900 relative transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                    {notifications.some(n => !n.read) && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                    )}
                  </button>
                  {notificationsOpen && (
                    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                        <h3 className="text-sm font-bold text-gray-900">Notifications</h3>
                        {notifications.length > 0 && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); clearNotifications(); }}
                            className="text-[10px] text-[#d1410c] font-bold hover:underline uppercase"
                          >
                            Clear all
                          </button>
                        )}
                      </div>
                      <div className="max-h-[320px] overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map((n: EbNotification) => (
                            <div
                              key={n.id}
                              className={`px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0 ${!n.read ? 'bg-orange-50/30' : ''}`}
                              onClick={() => { markNotificationAsRead(n.id); setNotificationsOpen(false); }}
                            >
                              <div className="flex gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                  n.type === 'success' ? 'bg-green-100 text-green-600' :
                                  n.type === 'warning' ? 'bg-orange-100 text-[#d1410c]' : 'bg-blue-100 text-blue-600'
                                }`}>
                                  {n.type === 'success' ? <Plus className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-gray-900 leading-tight">{n.title}</p>
                                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                                  <p className="text-[10px] text-gray-400 mt-1">{n.timestamp}</p>
                                </div>
                                {!n.read && <div className="w-2 h-2 bg-[#d1410c] rounded-full mt-1.5" />}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="px-4 py-8 text-center text-gray-500 text-sm">No notifications</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 ml-1 p-1 hover:bg-gray-50 rounded-full transition-colors"
                  >
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#d1410c] flex items-center justify-center text-white text-xs font-bold ring-2 ring-white shadow-sm">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-none shadow-xl border border-gray-100 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100 mb-1">
                        <p className="text-sm font-bold text-gray-900 truncate">{user?.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>
                      <Link to="/tickets" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <Ticket className="w-4 h-4 text-gray-400" /> My Tickets
                      </Link>
                      <Link to="/search" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <Search className="w-4 h-4 text-gray-400" /> Browse Events
                      </Link>
                      <Link to="/saved" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <Heart className="w-4 h-4 text-gray-400" /> Liked
                      </Link>
                      <Link to="/interests" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <Sparkles className="w-4 h-4 text-gray-400" /> Interests
                      </Link>
                      <Link to="/account-settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <Settings className="w-4 h-4 text-gray-400" /> Account Settings
                      </Link>
                      <Link to="/help" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <HelpCircle className="w-4 h-4 text-gray-400" /> Get Help
                      </Link>
                      <div className="border-t border-gray-100 mt-2 pt-1">
                        <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-gray-700 hover:text-gray-900 px-3 py-2"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-semibold text-white bg-[#d1410c] hover:bg-[#b83509] px-4 py-2 rounded-full transition-colors"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden ml-auto p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="flex items-center border border-gray-300 rounded-full overflow-hidden">
            <Search className="w-4 h-4 text-gray-400 ml-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search events"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 px-2 py-2.5 text-sm outline-none"
            />
            <button type="submit" className="bg-[#d1410c] text-white px-4 py-2.5 text-sm font-medium">
              Search
            </button>
          </form>
          <div className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-2">
            <MapPin className="w-4 h-4 text-[#3d5af1]" />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="flex-1 text-sm outline-none text-[#3d5af1] font-medium"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Link to="/search" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>Find Events</Link>
            <Link to="/create-event" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>Create Events</Link>
            <Link to="/tickets" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>Find my tickets</Link>
            {isAuthenticated ? (
              <>
                <Link to="/tickets" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>My Tickets</Link>
                <Link to="/saved" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>Liked</Link>
                <Link to="/profile" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>My Profile</Link>
                <Link to="/account-settings" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>Account Settings</Link>
                <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="py-2.5 text-sm font-medium text-red-600 text-left">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="py-2.5 text-sm font-medium text-gray-700 border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>Sign in</Link>
                <Link to="/signup" className="py-2.5 text-sm font-medium text-[#d1410c]" onClick={() => setMobileMenuOpen(false)}>Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
        organizerName="Event Organizer"
      />
    </nav>
  );
};

export default Navbar;
