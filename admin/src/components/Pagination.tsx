import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  const btnBase = {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8px',
    fontSize: '12.5px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    fontFamily: 'inherit',
    border: '1.5px solid #E8EAED',
    background: '#fff',
    color: '#6B7280',
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: '16px',
      marginTop: '4px',
      borderTop: '1px solid #F0F2F5',
    }}>
      <p style={{
        fontSize: '12px',
        fontWeight: 500,
        color: '#9CA3AF',
        fontFamily: 'inherit',
      }}>
        Page <span style={{ color: '#374151', fontWeight: 700 }}>{page}</span> of {totalPages}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {/* Prev */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          style={{
            ...btnBase,
            opacity: page === 1 ? 0.35 : 1,
            cursor: page === 1 ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => { if (page !== 1) { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.color = '#111827' } }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8EAED'; e.currentTarget.style.color = '#6B7280' }}
        >
          <ChevronLeft size={13} strokeWidth={2.5} />
        </button>

        {/* Page numbers */}
        {pages.map(p => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            style={{
              ...btnBase,
              ...(p === page ? {
                background: 'linear-gradient(135deg, #E85D26 0%, #C94D1A 100%)',
                color: '#fff',
                border: 'none',
                boxShadow: '0 2px 8px rgba(232,93,38,0.4)',
              } : {}),
            }}
            onMouseEnter={e => { if (p !== page) { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.color = '#111827' } }}
            onMouseLeave={e => { if (p !== page) { e.currentTarget.style.borderColor = '#E8EAED'; e.currentTarget.style.color = '#6B7280' } }}
          >
            {p}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          style={{
            ...btnBase,
            opacity: page === totalPages ? 0.35 : 1,
            cursor: page === totalPages ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => { if (page !== totalPages) { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.color = '#111827' } }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8EAED'; e.currentTarget.style.color = '#6B7280' }}
        >
          <ChevronRight size={13} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}
