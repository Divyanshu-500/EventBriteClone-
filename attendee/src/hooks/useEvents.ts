import { useState, useMemo } from 'react'
import { Event, FilterOptions } from '../types'
import { mockEvents } from '../utils/mockData'

export function useEvents(initialFilters: FilterOptions = {}) {
  const [filters, setFilters] = useState<FilterOptions>(initialFilters)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('Relevance')

  const filteredEvents = useMemo(() => {
    let results = [...mockEvents]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      results = results.filter(
        ev =>
          ev.title.toLowerCase().includes(q) ||
          ev.description.toLowerCase().includes(q) ||
          (ev.tags ?? []).some(t => t.toLowerCase().includes(q)) ||
          ev.city.toLowerCase().includes(q)
      )
    }

    if (filters.category) {
      results = results.filter(ev => ev.category === filters.category)
    }

    if (filters.price === 'free') {
      results = results.filter(ev => ev.isFree)
    } else if (filters.price === 'paid') {
      results = results.filter(ev => !ev.isFree)
    }

    if (filters.isOnline === true) {
      results = results.filter(ev => ev.isOnline)
    } else if (filters.isOnline === false) {
      results = results.filter(ev => !ev.isOnline)
    }

    if (filters.location) {
      const loc = filters.location.toLowerCase()
      results = results.filter(ev => ev.city.toLowerCase().includes(loc))
    }

    switch (sortBy) {
      case 'Price: Low to High':
        results.sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
        break
      case 'Price: High to Low':
        results.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
        break
      case 'Date':
        results.sort((a, b) => (a.date ?? a.startDate ?? '').localeCompare(b.date ?? b.startDate ?? ''))
        break
    }

    return results
  }, [filters, searchQuery, sortBy])

  return {
    events: filteredEvents,
    filters,
    setFilters,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    totalCount: filteredEvents.length,
  }
}

export function useEvent(id: string): Event | undefined {
  return useMemo(() => mockEvents.find(ev => ev.id === id), [id])
}
