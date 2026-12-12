import { Search, X } from 'lucide-react'
import { useState } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  const [focused, setFocused] = useState(false)

  return (
    <div style={{
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      width: '280px',
    }}>
      {/* Search icon */}
      <Search
        size={14}
        style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: focused ? '#E85D26' : '#9CA3AF',
          pointerEvents: 'none',
          zIndex: 1,
          transition: 'color 0.15s',
          flexShrink: 0,
        }}
      />

      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          padding: '9px 36px 9px 36px',
          border: `1.5px solid ${focused ? '#E85D26' : '#E4E6EA'}`,
          borderRadius: '10px',
          fontSize: '13px',
          fontFamily: 'inherit',
          color: '#0A0D14',
          background: focused ? '#fff' : '#FAFBFC',
          outline: 'none',
          boxShadow: focused
            ? '0 0 0 3px rgba(232,93,38,0.1), 0 1px 3px rgba(0,0,0,0.05)'
            : '0 1px 2px rgba(0,0,0,0.04)',
          transition: 'border-color 0.15s, box-shadow 0.15s, background 0.15s',
          lineHeight: '1.4',
        }}
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            border: 'none',
            background: '#E5E7EB',
            color: '#6B7280',
            cursor: 'pointer',
            padding: 0,
            transition: 'background 0.12s',
            flexShrink: 0,
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#D1D5DB'}
          onMouseLeave={e => e.currentTarget.style.background = '#E5E7EB'}
        >
          <X size={10} />
        </button>
      )}
    </div>
  )
}
