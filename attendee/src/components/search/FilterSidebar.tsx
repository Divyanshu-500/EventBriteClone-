import React, { useState } from 'react'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { FilterOptions } from '../../types'

interface FilterSidebarProps {
  filters: FilterOptions
  onChange: (filters: FilterOptions) => void
  onClose?: () => void
}

const dateOptions = [
  { label: 'Today', value: 'today' },
  { label: 'Tomorrow', value: 'tomorrow' },
  { label: 'This weekend', value: 'weekend' },
  { label: 'This week', value: 'week' },
  { label: 'This month', value: 'month' },
  { label: 'Next month', value: 'next-month' },
]

const categoryOptions = [
  'Music', 'Nightlife', 'Performing & Visual Arts', 'Holidays', 'Dating',
  'Hobbies', 'Business', 'Food & Drink', 'Health & Wellness', 'Sports & Fitness',
  'Education', 'Technology', 'Travel & Outdoor', 'Charity & Causes',
]

const priceOptions = [
  { label: 'Free', value: 'free' },
  { label: 'Paid', value: 'paid' },
]

interface FilterSectionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

const FilterSection: React.FC<FilterSectionProps> = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="text-sm font-bold text-gray-900">{title}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  )
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onChange, onClose }) => {
  const update = (key: keyof FilterOptions, value: string | boolean | undefined) => {
    onChange({ ...filters, [key]: value })
  }

  const clearAll = () => onChange({})

  const hasFilters = Object.values(filters).some(v => v !== undefined && v !== '')

  return (
    <div className="bg-white w-full">
      <div className="flex items-center justify-between py-3 border-b border-gray-200">
        <h2 className="text-base font-bold text-gray-900">Filters</h2>
        <div className="flex items-center gap-3">
          {hasFilters && (
            <button onClick={clearAll} className="text-xs text-[#d1410c] font-semibold hover:underline">
              Clear all
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="md:hidden p-1">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>
      </div>

      {/* Date */}
      <FilterSection title="Date">
        <div className="space-y-1.5">
          {dateOptions.map(opt => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="date"
                value={opt.value}
                checked={filters.dateRange === opt.value}
                onChange={() => update('dateRange', filters.dateRange === opt.value ? undefined : opt.value)}
                className="w-4 h-4 accent-[#d1410c]"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price">
        <div className="space-y-1.5">
          {priceOptions.map(opt => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="price"
                value={opt.value}
                checked={filters.price === opt.value}
                onChange={() => update('price', filters.price === opt.value ? undefined : opt.value)}
                className="w-4 h-4 accent-[#d1410c]"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Category */}
      <FilterSection title="Category">
        <div className="space-y-1.5 max-h-52 overflow-y-auto">
          {categoryOptions.map(cat => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.category === cat}
                onChange={() => update('category', filters.category === cat ? undefined : cat)}
                className="w-4 h-4 accent-[#d1410c] rounded"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{cat}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Format */}
      <FilterSection title="Format">
        <div className="space-y-1.5">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.isOnline === true}
              onChange={() => update('isOnline', filters.isOnline === true ? undefined : true)}
              className="w-4 h-4 accent-[#d1410c] rounded"
            />
            <span className="text-sm text-gray-700 group-hover:text-gray-900">Online</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.isOnline === false}
              onChange={() => update('isOnline', filters.isOnline === false ? undefined : false)}
              className="w-4 h-4 accent-[#d1410c] rounded"
            />
            <span className="text-sm text-gray-700 group-hover:text-gray-900">In-person</span>
          </label>
        </div>
      </FilterSection>
    </div>
  )
}

export default FilterSidebar
