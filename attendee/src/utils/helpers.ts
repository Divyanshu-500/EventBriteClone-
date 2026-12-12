import { Event } from '../types'

export function formatPrice(price: number, isFree: boolean): string {
  if (isFree || price === 0) return 'Free'
  return `$${price.toFixed(2)}`
}

export function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + '...'
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function groupEventsByDate(events: Event[]): Record<string, Event[]> {
  return events.reduce<Record<string, Event[]>>((acc, event) => {
    const key = event.date || 'Unknown'
    if (!acc[key]) acc[key] = []
    acc[key].push(event)
    return acc
  }, {})
}

export function getCapacityPercent(sold: number, total: number): number {
  if (total === 0) return 0
  return Math.min(100, Math.round((sold / total) * 100))
}

export function isEventSoldOut(event: Event): boolean {
  if (!event.tickets) return false
  return event.tickets.every(t => (t.sold || 0) >= t.quantity)
}

export function getMinPrice(event: Event): number {
  if (!event.tickets || event.tickets.length === 0) return event.price || 0
  return Math.min(...event.tickets.map(t => t.price))
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
