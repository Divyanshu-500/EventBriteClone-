import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import CreateEvent from './pages/CreateEvent';
import EventDashboard from './pages/EventDashboard';
import PageViewsReport from './pages/PageViewsReport';
import AttendeesReport from './pages/AttendeesReport';
import Orders from './pages/Orders';
import MarketingDashboard from './pages/marketingtools/Dashboard';
import EmailCampaigns from './pages/marketingtools/EmailCampaigns';
import SocialMedia from './pages/marketingtools/SocialMedia';
import PaidSocialAds from './pages/marketingtools/PaidSocialAds';
import InstagramGrowth from './pages/marketingtools/InstagramGrowth';
import Promotions from './pages/marketingtools/Promotions';
import MarketingSettings from './pages/marketingtools/Settings';
import Reports from './pages/Reports';
import OrganizationSettings from './pages/OrganizationSettings';
import Payouts from './pages/finance/Payouts';
import ChargesCredit from './pages/finance/ChargesCredit';
import Invoice from './pages/finance/Invoice';
import FinanceSettings from './pages/finance/Settings';
import EventPreviewPage from './pages/EventPreview';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/events" element={<Events />} />
        <Route path="/manage/events/create" element={<CreateEvent />} />
        <Route path="/manage/events/:eventId/dashboard" element={<EventDashboard />} />
        <Route path="/manage/events/:eventId/reports/traffic" element={<PageViewsReport />} />
        <Route path="/manage/events/:eventId/reports/attendees" element={<AttendeesReport />} />
        <Route path="/organizations/orders" element={<Orders />} />
        <Route path="/marketing" element={<MarketingDashboard />} />
        <Route path="/marketing/email" element={<EmailCampaigns />} />
        <Route path="/marketing/social" element={<SocialMedia />} />
        <Route path="/marketing/paid" element={<PaidSocialAds />} />
        <Route path="/marketing/ig" element={<InstagramGrowth />} />
        <Route path="/marketing/promotions" element={<Promotions />} />
        <Route path="/marketing/settings" element={<MarketingSettings />} />
        <Route path="/reporting" element={<Reports />} />
        <Route path="/organizations/payouts" element={<Payouts />} />
        <Route path="/organizations/charges-and-credits" element={<ChargesCredit />} />
        <Route path="/organizations/invoices" element={<Invoice />} />
        <Route path="/organizations/finance-settings" element={<FinanceSettings />} />
        <Route path="/organizations/info" element={<OrganizationSettings />} />
        <Route path="/events/preview" element={<EventPreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
