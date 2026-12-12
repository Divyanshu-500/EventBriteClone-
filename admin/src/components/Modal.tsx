import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { ReactNode } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '16px',
        }}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(10,13,20,0.55)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
          />

          {/* Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '460px',
              zIndex: 10,
              borderRadius: '20px',
              background: '#fff',
              boxShadow: '0 32px 80px rgba(0,0,0,0.22), 0 8px 24px rgba(0,0,0,0.1)',
              border: '1px solid rgba(255,255,255,0.9)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 22px',
              borderBottom: '1px solid #F0F2F5',
              background: 'linear-gradient(180deg, #FAFBFC 0%, #fff 100%)',
            }}>
              <h2 style={{
                fontSize: '15px',
                fontWeight: 700,
                color: '#0A0D14',
                letterSpacing: '-0.015em',
                fontFamily: 'inherit',
                margin: 0,
              }}>
                {title}
              </h2>
              <button
                onClick={onClose}
                style={{
                  width: '30px', height: '30px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '8px',
                  border: '1.5px solid #E8EAED',
                  background: '#fff',
                  color: '#9CA3AF',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  fontFamily: 'inherit',
                  flexShrink: 0,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#E85D26'
                  e.currentTarget.style.color = '#E85D26'
                  e.currentTarget.style.background = '#FFF1EC'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#E8EAED'
                  e.currentTarget.style.color = '#9CA3AF'
                  e.currentTarget.style.background = '#fff'
                }}
              >
                <X size={14} strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '22px' }}>
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
