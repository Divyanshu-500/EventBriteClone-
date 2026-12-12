import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle, XCircle, ChevronDown, ChevronUp,
  ShieldCheck, ShieldOff, Calendar, MapPin, Tag, Ticket, Clock, ShieldAlert
} from 'lucide-react'
import { mockPendingEvents, PendingEvent } from '../services/api'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import { useNotification } from '../contexts/NotificationContext'

interface ModerationEvent extends PendingEvent {
  _status: string
  _reason?: string
}

interface ActionModal {
  eventId: number
  type: 'approve' | 'reject'
}

const FILTERS = ['Pending', 'Approved', 'Rejected', 'All']

export default function Moderation() {
  const [events, setEvents]       = useState<ModerationEvent[]>(mockPendingEvents.map((e) => ({ ...e, _status: 'Pending' })))
  const [expanded, setExpanded]   = useState<number | null>(null)
  const [actionModal, setActionModal] = useState<ActionModal | null>(null)
  const [reason, setReason]       = useState('')
  const [filter, setFilter]       = useState('Pending')
  const { addNotification }       = useNotification()

  const pending  = events.filter((e: ModerationEvent) => e._status === 'Pending').length
  const filtered = filter === 'All' ? events : events.filter((e: ModerationEvent) => e._status === filter)

  const openAction = (eventId: number, type: 'approve' | 'reject') => { setReason(''); setActionModal({ eventId, type }) }
  const confirmAction = () => {
    if (!actionModal) return
    const { eventId, type } = actionModal
    const event = events.find((e: any) => e.id === eventId)

    setEvents((prev: ModerationEvent[]) => prev.map((e: ModerationEvent) =>
      e.id === eventId ? { ...e, _status: type === 'approve' ? 'Approved' : 'Rejected', _reason: reason } : e
    ))

    if (event) {
      const statusText = type === 'approve' ? 'approved' : 'rejected'
      addNotification(`Event ${statusText}: ${event.name}`, 'moderation', `/moderation`)
    }

    setActionModal(null)
    setExpanded(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
        <div>
          <p className="page-header-label">Review</p>
          <h1 className="page-title">Event Moderation</h1>
          <p className="page-subtitle">{pending} event{pending !== 1 ? 's' : ''} awaiting review</p>
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {FILTERS.map((f: string) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`filter-pill ${filter === f ? 'active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              {f}
              {f === 'Pending' && pending > 0 && (
                <span style={{
                  background: filter === f ? 'rgba(255,255,255,0.25)' : '#E85D26',
                  color: '#fff',
                  fontSize: '10px',
                  fontWeight: 700,
                  borderRadius: '99px',
                  padding: '1px 6px',
                  lineHeight: '1.4',
                }}>
                  {pending}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
        {[
          { label: 'Pending',  count: events.filter((e: ModerationEvent) => e._status === 'Pending').length,  color: '#F97316', bg: '#FFF7ED' },
          { label: 'Approved', count: events.filter((e: ModerationEvent) => e._status === 'Approved').length, color: '#10B981', bg: '#F0FDF4' },
          { label: 'Rejected', count: events.filter((e: ModerationEvent) => e._status === 'Rejected').length, color: '#EF4444', bg: '#FEF2F2' },
          { label: 'Total',    count: events.length,                                                          color: '#6B7280', bg: '#F9FAFB' },
        ].map((s: { label: string, count: number, color: string, bg: string }) => (
          <div key={s.label} style={{
            background: '#fff',
            border: '1px solid #E8EAED',
            borderRadius: '12px',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ShieldAlert size={16} style={{ color: s.color }} />
            </div>
            <div>
              <p style={{ fontSize: 20, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{s.count}</p>
              <p style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600, marginTop: 2 }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Event cards */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '64px 24px' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <ShieldCheck size={22} style={{ color: '#9CA3AF' }} />
          </div>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>No events in this category</p>
          <p style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>All caught up!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((event: ModerationEvent) => (
            <EventCard
              key={event.id}
              event={event}
              isExpanded={expanded === event.id}
              onToggle={() => setExpanded(expanded === event.id ? null : event.id)}
              onApprove={() => openAction(event.id, 'approve')}
              onReject={() => openAction(event.id, 'reject')}
            />
          ))}
        </div>
      )}

      {/* Action modal */}
      <Modal
        isOpen={!!actionModal}
        onClose={() => setActionModal(null)}
        title={actionModal?.type === 'approve' ? '✅ Approve Event' : '❌ Reject Event'}
      >
        {actionModal && (
          <div className="space-y-4">
            <p style={{ fontSize: 13, color: '#6B7280' }}>
              {actionModal.type === 'approve'
                ? 'This event will be published and visible to all attendees on the platform.'
                : 'This event will be rejected. The organizer will be notified.'}
            </p>
            <div>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#374151', marginBottom: 6 }}>
                Reason <span style={{ textTransform: 'none', fontWeight: 500, color: '#9CA3AF' }}>(optional)</span>
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setReason(e.target.value)}
                placeholder={actionModal.type === 'approve' ? 'e.g. Meets all platform guidelines...' : 'e.g. Incomplete event details...'}
                className="eb-input"
                style={{ resize: 'none' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
              <button onClick={() => setActionModal(null)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                Cancel
              </button>
              <button
                onClick={confirmAction}
                style={{
                  flex: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: '9px 18px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: 'inherit',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#fff',
                  background: actionModal.type === 'approve'
                    ? 'linear-gradient(135deg, #10B981, #059669)'
                    : 'linear-gradient(135deg, #EF4444, #DC2626)',
                  boxShadow: actionModal.type === 'approve'
                    ? '0 2px 8px rgba(16,185,129,0.35)'
                    : '0 2px 8px rgba(239,68,68,0.35)',
                }}
              >
                {actionModal.type === 'approve' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                {actionModal.type === 'approve' ? 'Approve Event' : 'Reject Event'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

interface EventCardProps {
  event: ModerationEvent
  isExpanded: boolean
  onToggle: () => void
  onApprove: () => void
  onReject: () => void
}

function EventCard({ event, isExpanded, onToggle, onApprove, onReject }: EventCardProps) {
  const isPending = event._status === 'Pending'

  return (
    <motion.div layout className="moderation-card">
      {/* Card header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '16px 20px' }}>
        {/* Category icon */}
        <div style={{
          width: 42, height: 42, borderRadius: 10, flexShrink: 0,
          background: 'linear-gradient(135deg, #FFF1EC, #FFE4D6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
          overflow: 'hidden',
        }}>
          {event.image ? (
            <img src={event.image} alt={event.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            categoryIcon(event.category)
          )}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#111827', margin: 0 }}>{event.name}</h3>
            <StatusBadge status={event._status} />
            {event.organizer.verified && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: '#2563EB', background: '#DBEAFE', padding: '2px 8px', borderRadius: 6 }}>
                <ShieldCheck size={11} /> Verified
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px' }}>
            {[
              { Icon: Calendar, text: event.date },
              { Icon: MapPin, text: event.location },
              { Icon: Tag, text: event.category },
              { Icon: Ticket, text: `${event.totalTickets} tickets · ${event.ticketPrice}` },
              { Icon: Clock, text: `Submitted ${event.submittedAt}` },
            ].map((item: any, i: number) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#6B7280', fontWeight: 500 }}>
                <item.Icon size={11} style={{ color: '#9CA3AF' }} /> {item.text}
              </span>
            ))}
          </div>
          {event._reason && (
            <p style={{ marginTop: 6, fontSize: 12, color: '#9CA3AF', fontStyle: 'italic' }}>
              Reason: {event._reason}
            </p>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {isPending && (
            <>
              <button onClick={onApprove} style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                fontFamily: 'inherit', border: 'none', cursor: 'pointer',
                background: '#DCFCE7', color: '#15803D', transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = '#BBF7D0'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#DCFCE7'; e.currentTarget.style.transform = 'none' }}
              >
                <CheckCircle size={13} /> Approve
              </button>
              <button onClick={onReject} style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                fontFamily: 'inherit', border: 'none', cursor: 'pointer',
                background: '#FEE2E2', color: '#B91C1C', transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = '#FECACA'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#FEE2E2'; e.currentTarget.style.transform = 'none' }}
              >
                <XCircle size={13} /> Reject
              </button>
            </>
          )}
          <button onClick={onToggle} style={{
            width: 32, height: 32, borderRadius: 8, border: '1.5px solid #E4E6EA',
            background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#6B7280', transition: 'all 0.15s',
          }}>
            {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              padding: '20px',
              borderTop: '1px solid #F0F2F5',
              background: '#FAFBFC',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}>
              {/* Description */}
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9CA3AF', marginBottom: 8 }}>
                  Event Description
                </p>
                <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{event.description}</p>
              </div>

              {/* Organizer */}
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9CA3AF', marginBottom: 8 }}>
                  Organizer Details
                </p>
                <div style={{ background: '#fff', border: '1px solid #E8EAED', borderRadius: 12, padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                      background: 'linear-gradient(135deg, #E85D26, #FF8C5A)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontSize: 13, fontWeight: 700,
                    }}>
                      {event.organizer.name[0]}
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#111827', display: 'flex', alignItems: 'center', gap: 4 }}>
                        {event.organizer.name}
                        {event.organizer.verified
                          ? <ShieldCheck size={13} style={{ color: '#2563EB' }} />
                          : <ShieldOff size={13} style={{ color: '#9CA3AF' }} />
                        }
                      </p>
                      <p style={{ fontSize: 12, color: '#9CA3AF' }}>{event.organizer.email}</p>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {[
                      { val: event.organizer.totalEvents, lbl: 'Events' },
                      { val: event.organizer.phone, lbl: 'Phone' },
                      { val: event.organizer.joinedAt, lbl: 'Joined' },
                    ].map((item: any) => (
                      <div key={item.lbl} style={{ textAlign: 'center', padding: '8px 4px', background: '#F8F9FB', borderRadius: 8 }}>
                        <p style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>{item.val}</p>
                        <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{item.lbl}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function categoryIcon(cat: string) {
  const icons: Record<string, string> = { Music: '🎵', Business: '💼', Technology: '💻', Workshops: '🛠️', Festivals: '🎉', Sports: '⚽' }
  return icons[cat] || '📅'
}
