import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Events from './pages/Events'
import Categories from './pages/Categories'
import Organizers from './pages/Organizers'
import Analytics from './pages/Analytics'
import Payments from './pages/Payments'
import Moderation from './pages/Moderation'
import Profile from './pages/Profile'
import { NotificationProvider } from './contexts/NotificationContext'

export default function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="events" element={<Events />} />
            <Route path="moderation" element={<Moderation />} />
            <Route path="categories" element={<Categories />} />
            <Route path="organizers" element={<Organizers />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="payments" element={<Payments />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </NotificationProvider>
  )
}
