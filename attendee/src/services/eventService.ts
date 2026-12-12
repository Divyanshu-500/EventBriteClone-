import axios from 'axios'
import { Event, FilterOptions } from '../types'
import { mockEvents, mockCategories, mockCities } from '../utils/mockData'

// In a real app this would be the Eventbrite API base URL
const API_BASE = 'https://api.eventbrite.com/v3'

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Mock API service that simulates real API calls
export const eventService = {
  async getEvents(filters?: FilterOptions, query?: string): Promise<Event[]> {
    await delay(300)
    let results = [...mockEvents]
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
      )
    }
    if (filters?.category) results = results.filter(e => e.category === filters.category)
    if (filters?.price === 'free') results = results.filter(e => e.isFree)
    if (filters?.price === 'paid') results = results.filter(e => !e.isFree)
    if (filters?.isOnline === true) results = results.filter(e => e.isOnline)
    if (filters?.isOnline === false) results = results.filter(e => !e.isOnline)
    return results
  },

  async getEvent(id: string): Promise<Event | undefined> {
    await delay(200)
    return mockEvents.find(e => e.id === id)
  },

  async getFeaturedEvents(): Promise<Event[]> {
    await delay(250)
    return mockEvents.filter(e => e.isPromoted || e.goingFast).slice(0, 8)
  },

  async getEventsByCity(city: string): Promise<Event[]> {
    await delay(200)
    return mockEvents.filter(e => e.city.toLowerCase() === city.toLowerCase())
  },

  async getCategories() {
    await delay(100)
    return mockCategories
  },

  async getCities() {
    await delay(100)
    return mockCities
  },

  async searchEvents(query: string, location?: string): Promise<Event[]> {
    await delay(350)
    const q = query.toLowerCase()
    let results = mockEvents.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      (e.tags && e.tags.some(t => t.toLowerCase().includes(q)))
    )
    if (location) {
      results = results.filter(e => e.city.toLowerCase().includes(location.toLowerCase()))
    }
    return results
  },
}
