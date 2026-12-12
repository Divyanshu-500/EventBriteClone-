// Mock data service — replace with real Axios calls when backend is ready

export interface Stats {
  totalUsers: number
  totalEvents: number
  ticketsSold: number
  totalRevenue: number
}

export interface Event {
  id: number
  name: string
  organizer: string
  date: string
  location: string
  ticketsSold: number
  status: string
  ticketPrice?: string
  image?: string
  category?: string
}

export interface Payment {
  id: string
  user: string
  event: string
  amount: number
  status: string
}

export interface User {
  id: number
  name: string
  email: string
  role: string
  registered: string
  status: string
}

export interface Category {
  id: number
  name: string
  events: number
  icon: string
  image: string
}

export interface Organizer {
  id: number
  name: string
  email: string
  totalEvents: number
  ticketsSold: number
  revenue: number
}

export interface OrganizerDetail {
  id: number
  name: string
  email: string
  phone: string
  totalEvents: number
  joinedAt: string
  verified: boolean
}

export interface PendingEvent {
  id: number
  name: string
  category: string
  date: string
  location: string
  description: string
  ticketPrice: string
  totalTickets: number
  submittedAt: string
  organizer: OrganizerDetail
  image?: string
}

export interface ChartDataPoint {
  month: string
  sales?: number
  revenue?: number
  events?: number
}

export interface TopEvent {
  name: string
  tickets: number
}

export interface TopOrganizer {
  name: string
  revenue: number
}

export const mockStats: Stats = {
  totalUsers: 31480,
  totalEvents: 1874,
  ticketsSold: 112450,
  totalRevenue: 94850000,
}

export const mockUpcomingEvents: Event[] = [
  { id: 1, name: 'India Tech Summit 2026',    organizer: 'TechBharat',       date: '2026-04-10', location: 'Bengaluru, Karnataka', ticketsSold: 520,  status: 'Active',  ticketPrice: '1,999', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop' },
  { id: 2, name: 'Sunburn Arena – Mumbai',    organizer: 'Percept Live',     date: '2026-04-18', location: 'Mumbai, Maharashtra',  ticketsSold: 3200, status: 'Active',  ticketPrice: '2,999', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=200&fit=crop' },
  { id: 3, name: 'Startup Mahakumbh',         organizer: 'iStart Rajasthan', date: '2026-04-22', location: 'Jaipur, Rajasthan',    ticketsSold: 210,  status: 'Active',  ticketPrice: '499',   image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=200&fit=crop' },
  { id: 4, name: 'Kolkata Literary Festival', organizer: 'Apeejay Lit Fest', date: '2026-05-01', location: 'Kolkata, West Bengal', ticketsSold: 680,  status: 'Pending', ticketPrice: '299',   image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop' },
  { id: 5, name: 'Delhi Startup Pitch Night', organizer: 'VentureIndia',     date: '2026-05-05', location: 'New Delhi',            ticketsSold: 190,  status: 'Active',  ticketPrice: '199',   image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=200&fit=crop' },
  { id: 6, name: 'React India Workshop',      organizer: 'DevSamaj',         date: '2026-05-15', location: 'Pune, Maharashtra',    ticketsSold: 240,  status: 'Active',  ticketPrice: 'Free',  image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=200&fit=crop' },
]

export const mockPayments: Payment[] = [
  { id: 'TXN-001', user: 'Aarav Sharma', event: 'India Tech Summit 2026', amount: 1499, status: 'Completed' },
  { id: 'TXN-002', user: 'Priya Nair', event: 'Sunburn Arena – Mumbai', amount: 2999, status: 'Completed' },
  { id: 'TXN-003', user: 'Rohan Mehta', event: 'Startup Mahakumbh', amount: 499, status: 'Pending' },
  { id: 'TXN-004', user: 'Divyanshu Maurya', event: 'Kolkata Literary Festival', amount: 299, status: 'Refunded' },
  { id: 'TXN-005', user: 'Karan Verma', event: 'Delhi Startup Pitch Night', amount: 199, status: 'Completed' },
]

export const mockUsers: User[] = [
  { id: 1, name: 'Aarav Sharma',    email: 'aarav.sharma@gmail.com',   role: 'Attendee',  registered: '2025-01-15', status: 'Active' },
  { id: 2, name: 'Priya Nair',      email: 'priya.nair@outlook.com',   role: 'Organizer', registered: '2025-02-20', status: 'Active' },
  { id: 3, name: 'Rohan Mehta',     email: 'rohan.mehta@yahoo.com',    role: 'Attendee',  registered: '2025-03-10', status: 'Suspended' },
  { id: 4, name: 'Divyanshu Maurya',  email: 'divyanshu .mahajan@gmail.com',  role: 'Admin',     registered: '2024-11-05', status: 'Active' },
  { id: 5, name: 'Karan Verma',     email: 'karan.verma@gmail.com',    role: 'Organizer', registered: '2025-04-01', status: 'Active' },
  { id: 6, name: 'Ananya Reddy',    email: 'ananya.reddy@gmail.com',   role: 'Attendee',  registered: '2025-05-12', status: 'Active' },
  { id: 7, name: 'Vikram Singh',    email: 'vikram.singh@hotmail.com', role: 'Attendee',  registered: '2025-06-08', status: 'Active' },
  { id: 8, name: 'Divya Krishnan',  email: 'divya.k@gmail.com',        role: 'Organizer', registered: '2025-07-19', status: 'Suspended' },
]

export const mockEvents: Event[] = [
  { id: 1, name: 'India Tech Summit 2026',    organizer: 'TechBharat',       category: 'Technology', location: 'Bengaluru, Karnataka',  date: '2026-04-10', ticketsSold: 520,  status: 'Active' },
  { id: 2, name: 'Sunburn Arena – Mumbai',    organizer: 'Percept Live',     category: 'Music',      location: 'Mumbai, Maharashtra',   date: '2026-04-18', ticketsSold: 3200, status: 'Active' },
  { id: 3, name: 'Startup Mahakumbh',         organizer: 'iStart Rajasthan', category: 'Business',   location: 'Jaipur, Rajasthan',     date: '2026-04-22', ticketsSold: 210,  status: 'Active' },
  { id: 4, name: 'Kolkata Literary Festival', organizer: 'Apeejay Lit Fest', category: 'Festivals',  location: 'Kolkata, West Bengal',  date: '2026-05-01', ticketsSold: 680,  status: 'Pending' },
  { id: 5, name: 'Delhi Startup Pitch Night', organizer: 'VentureIndia',     category: 'Business',   location: 'New Delhi',             date: '2026-05-05', ticketsSold: 190,  status: 'Active' },
  { id: 6, name: 'React India Workshop',      organizer: 'DevSamaj',         category: 'Workshops',  location: 'Pune, Maharashtra',     date: '2026-05-15', ticketsSold: 240,  status: 'Active' },
]

export const mockCategories: Category[] = [
  { id: 1, name: 'Music',       events: 312, icon: '🎵', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=300&fit=crop' },
  { id: 2, name: 'Business',    events: 245, icon: '💼', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=300&fit=crop' },
  { id: 3, name: 'Technology',  events: 418, icon: '💻', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop' },
  { id: 4, name: 'Workshops',   events: 189, icon: '🛠️', image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&h=300&fit=crop' },
  { id: 5, name: 'Festivals',   events: 134, icon: '🎉', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=300&fit=crop' },
  { id: 6, name: 'Sports',      events: 98,  icon: '🏏', image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&h=300&fit=crop' },
]

export const mockOrganizers: Organizer[] = [
  { id: 1, name: 'TechBharat',       email: 'info@techbharat.in',       totalEvents: 28, ticketsSold: 9800,  revenue: 14700000 },
  { id: 2, name: 'Percept Live',     email: 'hello@perceptlive.com',    totalEvents: 22, ticketsSold: 48000, revenue: 14400000 },
  { id: 3, name: 'iStart Rajasthan', email: 'contact@istart.rajasthan', totalEvents: 35, ticketsSold: 6200,  revenue: 3100000  },
  { id: 4, name: 'Apeejay Lit Fest', email: 'info@apeejaylitfest.com',  totalEvents: 14, ticketsSold: 7400,  revenue: 2220000  },
  { id: 5, name: 'VentureIndia',     email: 'team@ventureindia.co',     totalEvents: 11, ticketsSold: 2100,  revenue: 4200000  },
]

export const mockTicketSalesData: ChartDataPoint[] = [
  { month: 'Oct', sales: 5800 },
  { month: 'Nov', sales: 8200 },
  { month: 'Dec', sales: 14500 },
  { month: 'Jan', sales: 9100 },
  { month: 'Feb', sales: 11800 },
  { month: 'Mar', sales: 16400 },
]

export const mockRevenueData: ChartDataPoint[] = [
  { month: 'Oct', revenue: 4200000 },
  { month: 'Nov', revenue: 6150000 },
  { month: 'Dec', revenue: 10875000 },
  { month: 'Jan', revenue: 6825000 },
  { month: 'Feb', revenue: 8850000 },
  { month: 'Mar', revenue: 12300000 },
]

export const mockEventsPerMonth: ChartDataPoint[] = [
  { month: 'Oct', events: 112 },
  { month: 'Nov', events: 158 },
  { month: 'Dec', events: 134 },
  { month: 'Jan', events: 178 },
  { month: 'Feb', events: 214 },
  { month: 'Mar', events: 268 },
]

export const mockTopEvents: TopEvent[] = [
  { name: 'Sunburn Arena – Mumbai',    tickets: 3200 },
  { name: 'Kolkata Literary Festival', tickets: 680  },
  { name: 'India Tech Summit 2026',    tickets: 520  },
  { name: 'React India Workshop',      tickets: 240  },
  { name: 'Delhi Startup Pitch Night', tickets: 190  },
]

export const mockTopOrganizers: TopOrganizer[] = [
  { name: 'TechBharat',       revenue: 14700000 },
  { name: 'Percept Live',     revenue: 14400000 },
  { name: 'VentureIndia',     revenue: 4200000  },
  { name: 'iStart Rajasthan', revenue: 3100000  },
  { name: 'Apeejay Lit Fest', revenue: 2220000  },
]

// Events awaiting moderation
export const mockPendingEvents: PendingEvent[] = [
  {
    id: 101,
    name: 'Bengaluru AI & ML Conference 2026',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop',
    category: 'Technology',
    date: '2026-06-15',
    location: 'Bengaluru, Karnataka',
    description: 'A two-day conference exploring the latest in artificial intelligence, machine learning, and deep tech across Indian industries.',
    ticketPrice: '₹1,999',
    totalTickets: 1000,
    submittedAt: '2026-03-10',
    organizer: {
      id: 2,
      name: 'Priya Nair',
      email: 'priya.nair@outlook.com',
      phone: '+91 98765 43210',
      totalEvents: 18,
      joinedAt: '2025-02-20',
      verified: true,
    },
  },
  {
    id: 102,
    name: 'Bollywood Beats Summer Festival',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=200&fit=crop',
    category: 'Music',
    date: '2026-07-04',
    location: 'Mumbai, Maharashtra',
    description: 'An outdoor Bollywood music festival featuring 25+ artists across 3 stages. Food stalls, art installations, and family activities included.',
    ticketPrice: '₹799',
    totalTickets: 5000,
    submittedAt: '2026-03-12',
    organizer: {
      id: 5,
      name: 'Karan Verma',
      email: 'karan.verma@gmail.com',
      phone: '+91 91234 56789',
      totalEvents: 6,
      joinedAt: '2025-04-01',
      verified: false,
    },
  },
  {
    id: 103,
    name: 'Founders & Funders Conclave – Delhi',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=200&fit=crop',
    category: 'Business',
    date: '2026-06-28',
    location: 'New Delhi',
    description: 'Exclusive networking event connecting early-stage Indian startup founders with angel investors and VCs.',
    ticketPrice: '₹499',
    totalTickets: 300,
    submittedAt: '2026-03-14',
    organizer: {
      id: 8,
      name: 'Divya Krishnan',
      email: 'divya.k@gmail.com',
      phone: '+91 87654 32109',
      totalEvents: 3,
      joinedAt: '2025-07-19',
      verified: false,
    },
  },
  {
    id: 104,
    name: 'Madhubani Art & Craft Workshop',
    image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=200&fit=crop',
    category: 'Workshops',
    date: '2026-05-30',
    location: 'Patna, Bihar',
    description: 'Beginner-friendly hands-on Madhubani painting workshop. All materials provided. Limited to 25 participants per session.',
    ticketPrice: '₹349',
    totalTickets: 25,
    submittedAt: '2026-03-15',
    organizer: {
      id: 4,
      name: 'Apeejay Lit Fest',
      email: 'info@apeejaylitfest.com',
      phone: '+91 33 2282 0000',
      totalEvents: 14,
      joinedAt: '2024-09-10',
      verified: true,
    },
  },
  {
    id: 105,
    name: 'Mumbai Marathon Ultra 2026',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=200&fit=crop',
    category: 'Sports',
    date: '2026-08-10',
    location: 'Mumbai, Maharashtra',
    description: '50 km trail run along the Mumbai coastline. Open to experienced runners only. Medical support and hydration stations provided.',
    ticketPrice: '₹1,199',
    totalTickets: 800,
    submittedAt: '2026-03-16',
    organizer: {
      id: 9,
      name: 'RunIndia Events',
      email: 'run@runindia.co.in',
      phone: '+91 99887 76655',
      totalEvents: 1,
      joinedAt: '2026-02-01',
      verified: false,
    },
  },
]
