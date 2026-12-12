# Eventbrite Clone — Full Frontend

A pixel-perfect, production-ready Eventbrite frontend clone built with React 18, TypeScript, Tailwind CSS, and all the required tooling.

---

## 🚀 Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| React Router DOM v6 | Client-side routing |
| TanStack Query v5 | Server state / data fetching |
| Recharts | Dashboard analytics charts |
| Lucide React | Icon system |
| Headless UI | Accessible primitives |
| Vite | Build tool |

---

## 📦 Installation

```bash
# 1. Enter the project folder
cd eventbrite-clone

# 2. Install all dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── App.tsx                      # Root router + lazy-loaded pages
├── main.tsx                     # Entry point, providers
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky header with search, auth menu
│   │   ├── Footer.tsx           # Full Eventbrite-style footer
│   │   └── PageLayout.tsx       # Reusable container wrapper
│   │
│   ├── event/
│   │   ├── EventCard.tsx        # Event card (default + horizontal)
│   │   ├── EventGrid.tsx        # Responsive grid with skeletons
│   │   ├── EventCarousel.tsx    # Horizontal scroll carousel
│   │   ├── CategoryCard.tsx     # Category icon + label
│   │   ├── TicketSelector.tsx   # Ticket qty picker + checkout
│   │   ├── OrganizerCard.tsx    # Organizer follow card
│   │   ├── AgendaList.tsx       # Event agenda timeline
│   │   └── MapSection.tsx       # Map placeholder + directions
│   │
│   ├── search/
│   │   ├── FilterSidebar.tsx    # Date / Price / Category / Format filters
│   │   └── SearchBar.tsx        # Reusable search bar (hero + inline)
│   │
│   └── ui/
│       ├── ToastContainer.tsx   # Toast notification system
│       ├── Modal.tsx            # Accessible modal dialog
│       ├── Dropdown.tsx         # Custom dropdown select
│       ├── Tabs.tsx             # Underline + pill tab variants
│       ├── Pagination.tsx       # Smart page number pagination
│       └── Skeleton.tsx         # Loading skeleton components
│
├── pages/
│   ├── Home/HomePage.tsx        # Hero, categories, events, cities
│   ├── Search/SearchPage.tsx    # Grid/list toggle, filters, sort
│   ├── EventDetails/            # Full event page, ticket sidebar
│   ├── CreateEvent/             # 4-step multi-step form
│   ├── Auth/LoginPage.tsx       # Login with validation
│   ├── Auth/SignupPage.tsx      # Signup with password strength
│   ├── Tickets/TicketsPage.tsx  # My tickets with QR code
│   ├── Saved/SavedEventsPage    # Saved / bookmarked events
│   ├── Organizer/               # Organizer public profile
│   └── NotFoundPage.tsx         # 404 page
│
├── context/
│   ├── AuthContext.tsx          # Login, logout, saved events state
│   └── ToastContext.tsx         # Global toast notifications
│
├── hooks/
│   ├── useEvents.ts             # Filter + search events hook
│   ├── useDebounce.ts           # Input debounce hook
│   └── useLocalStorage.ts       # Persistent local storage hook
│
├── services/
│   └── eventService.ts          # Mock API service layer
│
├── types/
│   └── index.ts                 # All TypeScript interfaces
│
├── utils/
│   ├── mockData.ts              # 12 real events + categories + cities
│   └── helpers.ts               # Utility functions
│
└── styles/
    └── index.css                # Tailwind + custom global styles
```

---

## 🗺️ Pages & Features

### 🏠 Home Page (`/`)
- Hero banner (music event style, matches screenshot)
- Horizontal category icons row (Music, Nightlife, Arts, Holidays, Dating, Hobbies, Business, Food)
- "Browsing events in Pune" with tab filters (All / For you / Today / This weekend)
- Events in Pune — 4-column grid, 8 events
- Top Destinations horizontal scroll carousel with arrows
- Online Events section
- Weekend Events section
- Popular Cities grid with arrow links

### 🔍 Search Page (`/search`)
- Sticky search header
- Left filter sidebar (Date, Price, Category, Format)
- Grid ↔ List view toggle
- Sort by (Relevance, Date, Price)
- Active filter chips with remove buttons
- Mobile filter drawer

### 📋 Event Details (`/events/:id`)
- Full-width banner image
- Date, venue, organizer info
- Sticky ticket sidebar with quantity picker
- Share (Twitter / Facebook / Copy link) + Bookmark
- Collapsible description
- Tags
- Agenda timeline
- Map placeholder + Google Maps link
- Similar events grid

### ✏️ Create Event (`/create-event`)
- Step 1: Title, Category, Description, Tags
- Step 2: Date/Time, In-person vs Online, Venue
- Step 3: Multiple ticket types with price + quantity
- Step 4: Image upload, Public/Private, Live preview card

### 🔐 Auth (`/login`, `/signup`)
- Email + password with validation
- Password strength indicator
- Show/hide password toggle
- Google + Facebook social login buttons
- Forgot password link

### 📊 Dashboard (`/dashboard`)
- Overview: 4 stat cards (Events, Tickets, Revenue, Attendees)
- Revenue by Month bar chart
- Attendees this week line chart
- Tickets by event donut chart
- Events table with progress bars + edit/delete actions
- Attendees table with CSV export + check-in scanner
- Analytics tab with revenue summary table

### 🎟️ My Tickets (`/tickets`)
- Upcoming / Past / All tabs
- Search by event name or order number
- Expandable ticket cards with QR code + order details
- Download PDF button

### ❤️ Saved Events (`/saved`)
- Grid/List toggle
- Search saved events
- Bookmark icon filled for saved events

### 👤 Organizer Profile (`/organizer/:id`)
- Hero banner + avatar
- Follower count + event count
- Follow / Unfollow button
- All events by organizer

---

## 🎨 Design System

| Token | Value |
|---|---|
| Brand orange | `#d1410c` |
| Brand blue (links) | `#3d5af1` |
| Footer background | `#1e0a3c` |
| Font | Inter (Google Fonts) |
| Border radius cards | `rounded-lg` (8px) |
| Border radius buttons | `rounded-full` |

---

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `dist/`. Deploy to Vercel, Netlify, or any static host.

---

## 🌐 Deployment (Vercel)

```bash
npx vercel
```

Or connect your GitHub repo to Vercel and it auto-deploys.

---

## 📝 Notes

- All data is **mock data** — no backend required
- Replace `src/services/eventService.ts` with real Eventbrite API calls
- Replace `AuthContext` with real JWT/OAuth authentication
- All images use Unsplash URLs (no API key needed)
- The project is fully responsive from 320px to 1440px+
