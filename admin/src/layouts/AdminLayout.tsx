import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import ProfileDropdown from '../components/ProfileDropdown'
import NotificationBell from '../components/NotificationBell'

const pageMeta = {
  '/dashboard':  { title: 'Dashboard',   subtitle: 'Platform overview & key metrics' },
  '/analytics':  { title: 'Analytics',   subtitle: 'Trends, revenue & performance data' },
  '/events':     { title: 'Events',      subtitle: 'Manage all platform events' },
  '/moderation': { title: 'Moderation',  subtitle: 'Review & approve submitted events' },
  '/users':      { title: 'Users',       subtitle: 'Manage registered users' },
  '/organizers': { title: 'Organizers',  subtitle: 'Manage event organizers' },
  '/categories': { title: 'Categories',  subtitle: 'Manage event categories' },
  '/payments':   { title: 'Payments',    subtitle: 'Transactions & revenue tracking' },
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const meta = pageMeta[location.pathname as keyof typeof pageMeta] || pageMeta['/dashboard']

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#F4F5F7', position: 'relative', zIndex: 1 }}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Right side */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>

        {/* Top bar */}
        <header style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          height: '58px',
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(232,234,238,0.8)',
          boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
          position: 'relative',
          zIndex: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Mobile menu toggle */}
            <button
              onClick={() => setSidebarOpen(true)}
              style={{
                display: 'none',
                width: '34px',
                height: '34px',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                color: '#6B7280',
                cursor: 'pointer',
              }}
              className="mobile-menu-btn"
            >
              <Menu size={18} />
            </button>

            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '12px', color: '#0F1117', fontWeight: 500 }}>EventAdmin</span>
              <span style={{ fontSize: '12px', color: '#0F1117' }}>/</span>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#0F1117', letterSpacing: '-0.01em' }}>
                {meta.title}
              </span>
            </div>
          </div>

          {/* Right side actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Notification bell */}
            <NotificationBell />

            <ProfileDropdown />
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 32px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
