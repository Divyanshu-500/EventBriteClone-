import { useState, useRef, useEffect } from 'react'
import { ChevronDown, User, Settings, LogOut } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function ProfileDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '5px 10px 5px 6px',
          borderRadius: '10px',
          border: '1.5px solid #E8EAED',
          background: '#fff',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          fontFamily: 'inherit',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8EAED'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)'; }}
      >
        <div style={{
          width: '28px', height: '28px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #E85D26, #FF8C5A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', fontWeight: 800, color: '#fff',
          letterSpacing: '0.02em',
          flexShrink: 0,
          boxShadow: '0 2px 6px rgba(232,93,38,0.35)',
        }}>
          VM
        </div>
        <div style={{ textAlign: 'left' }}>
          <p style={{ fontSize: '12.5px', fontWeight: 700, color: '#0F1117', lineHeight: 1.2, letterSpacing: '-0.01em' }}>
            Divyanshu Maurya
          </p>
          <p style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 500 }}>Super Admin</p>
        </div>
        <ChevronDown
          size={12}
          style={{
            color: '#9CA3AF',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
            marginLeft: '2px',
          }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', right: 0, top: 'calc(100% + 8px)',
              width: '220px',
              background: '#fff',
              borderRadius: '14px',
              border: '1.5px solid #E8EAED',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)',
              zIndex: 50,
              overflow: 'hidden',
            }}
          >
            {/* Profile header */}
            <div style={{
              padding: '14px 16px',
              borderBottom: '1px solid #F0F2F5',
              background: 'linear-gradient(135deg, #FFF7F4 0%, #FFF1EC 100%)',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <div style={{
                width: '36px', height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #E85D26, #FF8C5A)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: 800, color: '#fff',
                boxShadow: '0 2px 8px rgba(232,93,38,0.35)',
                flexShrink: 0,
              }}>
                VM
              </div>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#0F1117', letterSpacing: '-0.01em' }}>
                  Divyanshu Maurya
                </p>
                <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '1px' }}>
                  divyanshu @eventadmin.in
                </p>
              </div>
            </div>

            {/* Menu items */}
            <div style={{ padding: '6px' }}>
              {[
                { icon: User, label: 'Profile', onClick: () => { setOpen(false); navigate('/profile') } },
                { icon: Settings, label: 'Settings', onClick: () => setOpen(false) },
              ].map(({ icon: Icon, label, onClick }) => (
                <button
                  key={label}
                  onClick={onClick}
                  style={{
                    width: '100%',
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'transparent',
                    color: '#374151',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'background 0.1s',
                    fontFamily: 'inherit',
                    textAlign: 'left',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <Icon size={14} style={{ color: '#9CA3AF' }} />
                  {label}
                </button>
              ))}
            </div>

            <div style={{ padding: '6px', borderTop: '1px solid #F0F2F5' }}>
              <button
                onClick={() => setOpen(false)}
                style={{
                  width: '100%',
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '9px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'transparent',
                  color: '#DC2626',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background 0.1s',
                  fontFamily: 'inherit',
                  textAlign: 'left',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#FEF2F2'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
