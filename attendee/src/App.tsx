import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ToastContainer from './components/ui/ToastContainer'

const HomePage = lazy(() => import('./pages/Home/HomePage'))
const SearchPage = lazy(() => import('./pages/Search/SearchPage'))
const EventDetailsPage = lazy(() => import('./pages/EventDetails/EventDetailsPage'))
const CreateEventPage = lazy(() => import('./pages/CreateEvent/CreateEventPage'))
const LoginPage = lazy(() => import('./pages/Auth/LoginPage'))
const SignupPage = lazy(() => import('./pages/Auth/SignupPage'))
const TicketsPage = lazy(() => import('./pages/Tickets/TicketsPage'))
const SavedEventsPage = lazy(() => import('./pages/Saved/SavedEventsPage'))
const OrganizerProfilePage = lazy(() => import('./pages/Organizer/OrganizerProfilePage'))
const ProfilePage = lazy(() => import('./pages/Profile/ProfilePage'))
const AccountSettingsLayout = lazy(() => import('./pages/AccountSettings/AccountSettingsLayout'))
const ContactInfoPage = lazy(() => import('./pages/AccountSettings/ContactInfoPage'))
const ChangeEmailPage = lazy(() => import('./pages/AccountSettings/ChangeEmailPage'))
const PasswordPage = lazy(() => import('./pages/AccountSettings/PasswordPage'))
const CreditCardsPage = lazy(() => import('./pages/AccountSettings/CreditCardsPage'))
const LinkedAccountsPage = lazy(() => import('./pages/AccountSettings/LinkedAccountsPage'))
const CommPrefsPage = lazy(() => import('./pages/AccountSettings/CommPrefsPage'))
const CloseAccountPage = lazy(() => import('./pages/AccountSettings/CloseAccountPage'))
const PersonalDataPage = lazy(() => import('./pages/AccountSettings/PersonalDataPage'))
const APIKeysPage = lazy(() => import('./pages/AccountSettings/APIKeysPage'))
const WebhooksPage = lazy(() => import('./pages/AccountSettings/WebhooksPage'))
const CheckoutPage = lazy(() => import('./pages/Checkout/CheckoutPage'))
const BookingConfirmationPage = lazy(() => import('./pages/Checkout/BookingConfirmationPage'))
const HelpCenterPage = lazy(() => import('./pages/HelpCenter/HelpCenterPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const InterestsPage = lazy(() => import('./pages/Interests/InterestsPage'))

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-[#d1410c] border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-gray-500">Loading...</p>
    </div>
  </div>
)

function App() {
  const location = useLocation()
  const hideLayout = location.pathname === '/interests'

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!hideLayout && <Navbar />}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/events/:id" element={<EventDetailsPage />} />
            <Route path="/create-event" element={<CreateEventPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/tickets" element={<TicketsPage />} />
            <Route path="/saved" element={<SavedEventsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            
            {/* Nested Account Settings Routes */}
            <Route path="/account-settings" element={<AccountSettingsLayout />}>
              <Route index element={<Navigate to="contact-info" replace />} />
              <Route path="contact-info" element={<ContactInfoPage />} />
              <Route path="change-email" element={<ChangeEmailPage />} />
              <Route path="password" element={<PasswordPage />} />
              <Route path="credit-cards" element={<CreditCardsPage />} />
              <Route path="linked-accounts" element={<LinkedAccountsPage />} />
              <Route path="communication-preferences" element={<CommPrefsPage />} />
              <Route path="close-account" element={<CloseAccountPage />} />
              <Route path="personal-data" element={<PersonalDataPage />} />
              <Route path="api-keys" element={<APIKeysPage />} />
              <Route path="webhooks" element={<WebhooksPage />} />
            </Route>

            <Route path="/checkout/:eventId" element={<CheckoutPage />} />
            <Route path="/booking-confirmation/:orderId" element={<BookingConfirmationPage />} />
            <Route path="/organizer/:id" element={<OrganizerProfilePage />} />
            <Route path="/help" element={<HelpCenterPage />} />
            <Route path="/interests" element={<InterestsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      {!hideLayout && <Footer />}
      {!hideLayout && <ToastContainer />}
    </div>
  )
}

export default App
