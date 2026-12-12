const styles = {
  Active:    { bg: '#F0FDF4', color: '#15803D', dot: '#22C55E', border: '#BBF7D0' },
  Completed: { bg: '#F0FDF4', color: '#15803D', dot: '#22C55E', border: '#BBF7D0' },
  Approved:  { bg: '#F0FDF4', color: '#15803D', dot: '#22C55E', border: '#BBF7D0' },
  Pending:   { bg: '#FFFBEB', color: '#92400E', dot: '#F59E0B', border: '#FDE68A' },
  Suspended: { bg: '#FFF1F2', color: '#BE123C', dot: '#F43F5E', border: '#FECDD3' },
  Rejected:  { bg: '#FFF1F2', color: '#BE123C', dot: '#F43F5E', border: '#FECDD3' },
  Refunded:  { bg: '#F8F9FA', color: '#6B7280', dot: '#9CA3AF', border: '#E5E7EB' },
  Admin:     { bg: '#F5F3FF', color: '#6D28D9', dot: '#8B5CF6', border: '#DDD6FE' },
  Organizer: { bg: '#EFF6FF', color: '#1D4ED8', dot: '#3B82F6', border: '#BFDBFE' },
  Attendee:  { bg: '#F8F9FA', color: '#374151', dot: '#9CA3AF', border: '#E5E7EB' },
}

interface StatusBadgeProps {
  status: string
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const s = styles[status] || { bg: '#F8F9FA', color: '#374151', dot: '#9CA3AF', border: '#E5E7EB' }
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      padding: '3px 9px 3px 7px',
      borderRadius: '6px',
      fontSize: '11.5px',
      fontWeight: 600,
      background: s.bg,
      color: s.color,
      border: `1px solid ${s.border}`,
      letterSpacing: '0.01em',
      fontFamily: 'inherit',
      whiteSpace: 'nowrap',
    }}>
      <span style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: s.dot,
        flexShrink: 0,
        display: 'inline-block',
      }} />
      {status}
    </span>
  )
}
