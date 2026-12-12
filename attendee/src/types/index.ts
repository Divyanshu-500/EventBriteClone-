export type EventStatus = 'draft' | 'published' | 'cancelled' | 'ended';

export interface TicketType {
  id: string;
  name: string;
  price: number;
  quantity: number;
  salesStartDate?: string;
  salesEndDate?: string;
  sold?: number;
  minPerOrder?: number;
  maxPerOrder?: number;
  saleEnds?: string;
  isVisible?: boolean;
  description?: string;
}

export interface Event {
  id: string;
  title: string;
  category: string;
  description: string;
  shortDescription?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  city: string;
  isOnline: boolean;
  organizerName?: string;
  bannerUrl?: string;
  galleryUrls?: string[];
  videoUrl?: string;
  tickets?: TicketType[];
  ticketsSold?: number;
  revenue?: number;
  status?: EventStatus;
  createdAt?: string;
  image?: string;
  bannerImage?: string;
  date?: string;
  time?: string;
  venue?: string;
  country?: string;
  price?: number;
  priceLabel?: string;
  isFree?: boolean;
  categorySlug?: string;
  organizer?: Organizer;
  tags?: string[];
  isPromoted?: boolean;
  goingFast?: boolean;
  attendees?: number;
  maxAttendees?: number;
  agenda?: AgendaItem[];
}

export interface EventFormData {
  title: string;
  category: string;
  description: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  timezone: string;
  isOnline: boolean;
  venue: string;
  address: string;
  city: string;
  country: string;
  location: string;
  organizerName: string;
  tickets: Omit<TicketType, 'id'>[];
  image?: File;
  tags: string[];
  isPublic: boolean;
  bannerFile?: File | null;
  bannerPreview?: string;
  galleryFiles: File[];
  galleryPreviews: string[];
  videoUrl?: string;
}

export interface FilterOptions {
  category?: string;
  price?: 'free' | 'paid';
  isOnline?: boolean;
  location?: string;
  date?: string;
  dateRange?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface City {
  id: string;
  name: string;
  image: string;
  country?: string;
  eventsCount?: number;
}

export interface Organizer {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  website?: string;
  followersCount?: number;
  eventsCount?: number;
  isFollowing?: boolean;
}

export interface Attendee {
  id: string;
  name: string;
  email: string;
  ticketType: string;
  orderNumber: string;
  purchaseDate: string;
  checkedIn: boolean;
  checkedInAt?: string;
}

export interface DashboardStats {
  totalEvents: number;
  totalAttendees: number;
  totalRevenue: number;
  ticketsSold: number;
  totalTicketsSold: number;
  ticketsByEvent: any[];
  revenueByEvent: any[];
  attendeesByEvent: any[];
  revenueByMonth: any[];
  attendeesByDate?: any[];
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  speaker?: string;
  description?: string;
  duration?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
  phone?: string;
  bio?: string;
  savedEvents?: string[];
}

export interface Review {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate?: string;
  eventTime?: string;
  eventLocation?: string;
  eventVenue?: string;
  eventImage?: string;
  organizerName?: string;
  userId: string;
  tickets: {
    ticketId: string;
    ticketName: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  createdAt: string;
  qrCode?: string;
}

export interface EbNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}
