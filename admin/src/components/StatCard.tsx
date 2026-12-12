import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
  color: string
  change?: string
}

const colorMap = {
  'bg-blue-500': {
    accent: '#2563EB',
    accentSoft: '#3B82F6',
    bg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)',
    glow: 'rgba(37,99,235,0.22)',
    tint: 'rgba(37,99,235,0.06)',
    bars: ['#BFDBFE', '#93C5FD', '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', '#1E40AF'],
  },
  'bg-violet-500': {
    accent: '#7C3AED',
    accentSoft: '#8B5CF6',
    bg: 'linear-gradient(135deg, #6D28D9 0%, #7C3AED 100%)',
    glow: 'rgba(124,58,237,0.22)',
    tint: 'rgba(124,58,237,0.06)',
    bars: ['#DDD6FE', '#C4B5FD', '#A78BFA', '#8B5CF6', '#7C3AED', '#6D28D9', '#5B21B6'],
  },
  'bg-orange-500': {
    accent: '#EA580C',
    accentSoft: '#F97316',
    bg: 'linear-gradient(135deg, #C2410C 0%, #EA580C 100%)',
    glow: 'rgba(234,88,12,0.22)',
    tint: 'rgba(234,88,12,0.06)',
    bars: ['#FED7AA', '#FDBA74', '#FB923C', '#F97316', '#EA580C', '#C2410C', '#9A3412'],
  },
  'bg-emerald-500': {
    accent: '#059669',
    accentSoft: '#10B981',
    bg: 'linear-gradient(135deg, #047857 0%, #059669 100%)',
    glow: 'rgba(5,150,105,0.22)',
    tint: 'rgba(5,150,105,0.06)',
    bars: ['#A7F3D0', '#6EE7B7', '#34D399', '#10B981', '#059669', '#047857', '#065F46'],
  },
  'bg-primary': {
    accent: '#C94D1A',
    accentSoft: '#E85D26',
    bg: 'linear-gradient(135deg, #C94D1A 0%, #E85D26 100%)',
    glow: 'rgba(232,93,38,0.22)',
    tint: 'rgba(232,93,38,0.06)',
    bars: ['#FED7AA', '#FDBA74', '#FB923C', '#F97316', '#EA580C', '#E85D26', '#C94D1A'],
  },
}

// Fake sparkline bar heights — gives a "trending up" feel
const sparkHeights = [30, 45, 35, 55, 48, 65, 80]

export default function StatCard({ title, value, icon: Icon, color, change }: StatCardProps) {
  const isPositive = !change?.startsWith('-')
  const c = colorMap[color as keyof typeof colorMap] || colorMap['bg-blue-500']

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'relative',
        background: '#fff',
        borderRadius: '18px',
        border: '1px solid #EAECF0',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
      }}
      whileHover={{
        y: -3,
        boxShadow: `0 8px 32px ${c.glow}, 0 2px 8px rgba(0,0,0,0.06)`,
        transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
      }}
    >
      {/* Top section */}
      <div style={{ padding: '20px 20px 16px' }}>

        {/* Icon + Title row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '18px' }}>

          {/* Icon box — gradient with glow */}
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '13px',
            background: c.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: `0 4px 16px ${c.glow}`,
          }}>
            <Icon size={20} color="#fff" strokeWidth={2} />
          </div>

          {/* Trend badge — top right */}
          {change && (
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              fontSize: '11px',
              fontWeight: 700,
              padding: '4px 8px',
              borderRadius: '8px',
              background: isPositive ? '#DCFCE7' : '#FEE2E2',
              color: isPositive ? '#16A34A' : '#DC2626',
              letterSpacing: '0.01em',
            }}>
              {isPositive
                ? <TrendingUp size={10} strokeWidth={2.5} />
                : <TrendingDown size={10} strokeWidth={2.5} />
              }
              {change}
            </span>
          )}
        </div>

        {/* Value */}
        <p style={{
          fontSize: '32px',
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1,
          color: '#0A0D14',
          marginBottom: '6px',
          fontVariantNumeric: 'tabular-nums',
          fontFamily: 'inherit',
        }}>
          {value}
        </p>

        {/* Label */}
        <p style={{
          fontSize: '12px',
          fontWeight: 600,
          color: '#6B7280',
          letterSpacing: '0.01em',
          fontFamily: 'inherit',
        }}>
          {title}
        </p>
      </div>

      {/* Sparkline bar chart footer */}
      <div style={{
        padding: '10px 20px 14px',
        background: c.tint,
        borderTop: '1px solid rgba(0,0,0,0.04)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '4px',
      }}>
        {/* Bar chart — fixed 32px tall container */}
        <div style={{
          flex: 1,
          height: '32px',
          display: 'flex',
          alignItems: 'flex-end',
          gap: '3px',
        }}>
          {sparkHeights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              style={{
                flex: 1,
                height: `${h}%`,
                borderRadius: '3px 3px 2px 2px',
                background: c.bars[i],
                transformOrigin: 'bottom',
                minHeight: '4px',
              }}
            />
          ))}
        </div>

        {/* "vs last month" label */}
        <span style={{
          fontSize: '10px',
          fontWeight: 600,
          color: '#9CA3AF',
          whiteSpace: 'nowrap',
          marginLeft: '6px',
          paddingBottom: '2px',
          letterSpacing: '0.01em',
        }}>
          vs last mo.
        </span>
      </div>
    </motion.div>
  )
}
