import { useState } from 'react'
import { Menu, Bell, ChevronDown, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import NotificationBell from './NotificationBell'

interface NavbarProps {
  onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-100 px-4 md:px-6 h-16 flex items-center justify-between shrink-0 z-10">
      {/* Left — hamburger + brand name on mobile */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-500"
        >
          <Menu size={20} />
        </button>
        {/* Brand visible on mobile (sidebar is hidden) */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="text-base font-bold text-gray-900">EventAdmin</span>
        </div>
      </div>

      {/* Center — page context label (desktop) */}
      <div className="hidden lg:block">
        <p className="text-sm text-gray-400">Admin Dashboard</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <NotificationBell />

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200 mx-1" />

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-semibold">
              A
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-800 leading-tight">Admin User</p>
              <p className="text-xs text-gray-400 leading-tight">Super Admin</p>
            </div>
            <ChevronDown size={14} className="hidden md:block text-gray-400" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50"
              >
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">Admin User</p>
                  <p className="text-xs text-gray-500">admin@eventadmin.com</p>
                </div>
                {['Profile', 'Settings', 'Sign out'].map((item) => (
                  <button
                    key={item}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      item === 'Sign out' ? 'text-red-500' : 'text-gray-700'
                    }`}
                    onClick={() => setProfileOpen(false)}
                  >
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
