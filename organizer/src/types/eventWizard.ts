export type TicketKind = 'Paid' | 'Free' | 'Donation';

export interface TicketAdvancedData {
  description: string;
  visibility: string;
  minQuantity: string;
  maxQuantity: string;
  salesChannel: string;
  isETicket: boolean;
  isWillCall: boolean;
  showEndDates?: boolean;
}

export interface TicketFormData {
  name: string;
  quantity: string;
  price: string;
  ticketType: TicketKind;
  sectionId: string | null;
  advanced: TicketAdvancedData;
}

export interface TicketData {
  id: string;
  name: string;
  quantity: string;
  price: string;
  type: TicketKind;
  status: string;
  endsAt: string;
  sold: string;
  sectionId?: string | null;
  advanced?: TicketAdvancedData;
}

export interface TicketSection {
  id: string;
  name: string;
  capacity: string;
  tickets: TicketData[];
}

export interface EventLineupItem {
  name: string;
  description: string;
  role?: string;
  image: string | null;
  isHeadliner: boolean;
  socialLinks: { type: string; url: string }[];
}

export interface EventOverviewModule {
  id: string;
  type: 'text' | 'image' | 'video';
  content?: string;
  url?: string;
  previewUrl?: string;
}

export interface EventFaq {
  question: string;
  answer: string;
}

export interface EventHighlights {
  checkInTime: string;
  checkInUnit: 'Minutes' | 'Hours';
  ageRestriction: 'none' | 'restricted' | 'parental';
  specificAge: string;
  parking: 'free' | 'paid' | 'none';
}

export interface EventWizardData {
  eventTitle?: string;
  eventSummary?: string;
  imageSrc?: string | null;
  startDate?: string;
  startTime?: string;
  endTime?: string;
  locationValue?: string;
  locationType?: 'Venue' | 'Online' | 'TBA';
  tickets?: TicketData[];
  sections?: TicketSection[];
  faqs?: EventFaq[];
  highlights?: EventHighlights | null;
  lineupItems?: EventLineupItem[];
  overviewModules?: EventOverviewModule[];
  isAgendaAdded?: boolean;
  isLineupAdded?: boolean;
  isBuildDone?: boolean;
  currentStep?: 'build' | 'tickets' | 'publish';
  eventType?: 'single' | 'recurring';
  publishOrganizerName?: string;
  publishVisibility?: 'Public' | 'Private';
  publishSchedule?: 'Publish now' | 'Schedule for later';
  publishCategoryType?: string;
  publishCategory?: string;
  publishSubcategory?: string;
  publishTags?: string[];
  refundAllow?: boolean;
  refundDays?: string;
  refundMethod?: 'Automate refunds' | 'Manual review';
}
