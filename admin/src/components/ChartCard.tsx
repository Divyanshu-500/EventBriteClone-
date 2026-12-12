import { MoreHorizontal } from 'lucide-react'
import { ReactNode } from 'react'

interface ChartCardProps {
  title: string
  subtitle?: string
  children: ReactNode
  action?: ReactNode
}

export default function ChartCard({ title, subtitle, children, action }: ChartCardProps) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '18px',
      border: '1px solid #EAECF0',
      boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05)',
      overflow: 'hidden',
      transition: 'box-shadow 0.25s ease, transform 0.25s ease',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.09), 0 2px 8px rgba(0,0,0,0.05)'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px 22px 14px',
        borderBottom: '1px solid #F4F5F7',
        background: '#FAFBFC',
      }}>
        <div>
          <h3 style={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#0A0D14',
            letterSpacing: '-0.015em',
            lineHeight: 1.3,
            fontFamily: 'inherit',
          }}>
            {title}
          </h3>
          {subtitle && (
            <p style={{
              fontSize: '12px',
              color: '#9CA3AF',
              marginTop: '2px',
              fontWeight: 500,
              fontFamily: 'inherit',
            }}>
              {subtitle}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {action}
          <button style={{
            width: '30px', height: '30px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: '8px',
            border: '1.5px solid #E8EAED',
            background: '#fff',
            color: '#9CA3AF',
            cursor: 'pointer',
            transition: 'all 0.15s',
            flexShrink: 0,
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#D1D5DB'; e.currentTarget.style.color = '#374151' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8EAED'; e.currentTarget.style.color = '#9CA3AF' }}
          >
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      {/* Chart body */}
      <div style={{ padding: '20px 22px 22px' }}>
        {children}
      </div>
    </div>
  )
}
