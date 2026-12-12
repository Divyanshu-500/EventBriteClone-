import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, CalendarDays, Tag, Building2,
  BarChart3, CreditCard, X, ShieldAlert, Settings, LogOut,
  ChevronUp, Zap, ChevronRight
} from 'lucide-react'
import { mockPendingEvents } from '../services/api'

const pendingCount = mockPendingEvents.length

const navGroups = [
  {
    label: 'Main',
    items: [
      { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/analytics',  icon: BarChart3,       label: 'Analytics' },
    ],
  },
  {
    label: 'Manage',
    items: [
      { to: '/events',     icon: CalendarDays, label: 'Events' },
      { to: '/moderation', icon: ShieldAlert,  label: 'Moderation', badge: pendingCount },
      { to: '/users',      icon: Users,        label: 'Users' },
      { to: '/organizers', icon: Building2,    label: 'Organizers' },
      { to: '/categories', icon: Tag,          label: 'Categories' },
    ],
  },
  {
    label: 'Finance',
    items: [
      { to: '/payments', icon: CreditCard, label: 'Payments' },
    ],
  },
]

const sidebarStyle = {
  background: '#1d469fff',
  borderRight: '1px solid rgba(255,255,255,0.15)',
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Desktop */}
      <aside style={{
        ...sidebarStyle,
        width: '240px',
        flexShrink: 0,
        height: '100vh',
        position: 'sticky',
        top: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
        className="hidden lg:flex"
      >
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                position: 'fixed', inset: 0, zIndex: 20,
                background: 'rgba(0,0,0,0.65)',
                backdropFilter: 'blur(4px)',
              }}
              className="lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                ...sidebarStyle,
                position: 'fixed',
                left: 0, top: 0,
                height: '100%',
                width: '240px',
                zIndex: 30,
                display: 'flex',
                flexDirection: 'column',
              }}
              className="lg:hidden"
            >
              <button
                onClick={onClose}
                style={{
                  position: 'absolute', top: '16px', right: '16px',
                  padding: '6px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                }}
              >
                <X size={15} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function SidebarContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>

      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '36px', height: '36px',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          background: 'linear-gradient(135deg, #E85D26 0%, #FF8C5A 100%)',
          boxShadow: '0 4px 14px rgba(232,93,38,0.45)',
        }}>
          <Zap size={16} color="#fff" fill="#fff" />
        </div>
        <div>
          <p style={{ color: '#fff', fontWeight: 800, fontSize: '14px', lineHeight: 1, letterSpacing: '-0.02em' }}>
            EventAdmin
          </p>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '11px', marginTop: '3px', fontWeight: 500 }}>
            Platform Console
          </p>
        </div>
      </div>

      {/* Divider */}
      <div style={{ margin: '0 20px 16px', height: '1px', background: 'rgba(255,255,255,0.06)' }} />

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 12px', overflowY: 'auto', paddingBottom: '12px' }}>
        {navGroups.map((group, gi) => (
          <div key={group.label} style={{ marginBottom: gi < navGroups.length - 1 ? '20px' : 0 }}>
            <p style={{
              padding: '0 12px',
              marginBottom: '6px',
              fontSize: '10px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.18)',
            }}>
              {group.label}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {group.items.map(({ to, icon: Icon, label, badge }) => (
                <NavLink key={to} to={to}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: isActive ? 600 : 500,
                    textDecoration: 'none',
                    transition: 'all 0.15s ease',
                    color: isActive ? '#FF8C5A' : '#ffffff',
                    background: isActive ? 'rgba(232,93,38,0.14)' : 'transparent',
                    boxShadow: isActive ? 'inset 0 0 0 1px rgba(232,93,38,0.18)' : 'none',
                    borderLeft: isActive ? '2px solid #E85D26' : '2px solid transparent',
                  })}
                >
                  {({ isActive }) => (
                    <>
                      <span style={{
                        width: '28px', height: '28px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        borderRadius: '8px',
                        background: isActive ? 'rgba(232,93,38,0.22)' : 'transparent',
                        flexShrink: 0,
                        transition: 'background 0.15s',
                      }}>
                        <Icon size={14} strokeWidth={isActive ? 2.5 : 2} />
                      </span>
                      <span style={{ flex: 1 }}>{label}</span>
                      {badge > 0 && (
                        <span style={{
                          background: '#E85D26',
                          color: '#fff',
                          fontSize: '10px',
                          fontWeight: 800,
                          borderRadius: '99px',
                          minWidth: '18px',
                          height: '18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '0 5px',
                          boxShadow: '0 2px 6px rgba(232,93,38,0.5)',
                        }}>
                          {badge}
                        </span>
                      )}
                      {isActive && (
                        <ChevronRight size={11} style={{ color: 'rgba(255,140,90,0.5)', flexShrink: 0 }} />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile */}
      <SidebarProfile />
    </div>
  )
}

function SidebarProfile() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 12px',
          borderRadius: '10px',
          border: 'none',
          background: 'rgba(255,255,255,0.04)',
          cursor: 'pointer',
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
      >
        <div style={{
          width: '32px', height: '32px',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          background: 'linear-gradient(135deg, #E85D26, #FF8C5A)',
          boxShadow: '0 2px 8px rgba(232,93,38,0.4)',
          fontSize: '11px',
          fontWeight: 800,
          color: '#fff',
          letterSpacing: '0.02em',
        }}>
          VM
        </div>
        <div style={{ flex: 1, textAlign: 'left', minWidth: 0 }}>
          <p style={{ color: '#fff', fontSize: '13px', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
            Divyanshu Maurya
          </p>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '11px', marginTop: '2px', fontWeight: 500 }}>
            Super Admin
          </p>
        </div>
        <ChevronUp
          size={12}
          style={{
            color: 'rgba(255,255,255,0.22)',
            transform: open ? 'rotate(0deg)' : 'rotate(180deg)',
            transition: 'transform 0.2s ease',
            flexShrink: 0,
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ paddingTop: '6px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <button style={{
                width: '100%',
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                color: 'rgba(255,255,255,0.45)',
                fontSize: '12.5px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.15s',
                fontFamily: 'inherit',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
                onClick={() => navigate('/profile')}
              >
                <Settings size={13} /> View Profile
              </button>
              <button style={{
                width: '100%',
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '8px 12px',
                borderRadius: '8px',
                border: 'none',
                background: 'transparent',
                color: '#F87171',
                fontSize: '12.5px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.15s',
                fontFamily: 'inherit',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <LogOut size={13} /> Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
