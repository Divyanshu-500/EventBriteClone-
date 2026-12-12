import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Mail, Facebook, ArrowRight } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const TABS = [
  { id: 'dashboard', label: 'Dashboard', path: '/marketing' },
  { id: 'email', label: 'Email Campaigns', path: '/marketing/email' },
  { id: 'social', label: 'Social Media', path: '/marketing/social' },
  { id: 'paid', label: 'Paid Social Ads', path: '/marketing/paid' },
  { id: 'ig', label: 'Instagram Growth', path: '/marketing/ig' },
  { id: 'promotions', label: 'Promotions', path: '/marketing/promotions' },
  { id: 'settings', label: 'Settings', path: '/marketing/settings' }
];

const Dashboard: React.FC = () => {
  const [activeTab] = useState('dashboard');

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="md:ml-[60px] mt-[64px] min-h-screen pt-4 pb-12 px-6 md:px-12">
        <div className="max-w-[1248px] w-full relative md:ml-5">
          {/* Header */}
          <h1 className="text-[32px] md:text-[54px] font-[800] text-[#2E1A47] mb-8 md:mb-12 tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>Marketing Tools</h1>

          {/* Tabs */}
          <div className="flex gap-4 md:gap-8 mb-12 overflow-x-auto whitespace-nowrap scrollbar-hide pb-2">
            {TABS.map((tab) => (
              <Link
                key={tab.id}
                to={tab.path}
                className={`relative pb-3 text-[16px] font-semibold transition-colors flex items-center gap-1.5 ${activeTab === tab.id
                  ? 'text-[#3659e3] border-b-2 border-[#3659e3]'
                  : 'text-[#6f7287] hover:text-[#1e0a3c]'
                  }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'dashboard' ? (
            <div>
              {/* Popular tools section */}
              <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-6">Popular tools</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Card 1 */}
                <div className="border border-[#eeeff2] rounded shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col items-center text-center cursor-pointer min-h-[220px]">
                  <div className="w-[72px] h-[72px] rounded-full bg-blue-50 flex items-center justify-center mb-6">
                    <Users size={32} strokeWidth={1.5} className="text-[#3659e3]" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6f7287] tracking-wider mb-2">Share on social</span>
                  <h3 className="text-[16px] font-bold text-[#1e0a3c] leading-snug">
                    Share your event with TikTok, LinkedIn and Instagram followers
                  </h3>
                </div>

                {/* Card 2 */}
                <div className="border border-[#eeeff2] rounded shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col items-center text-center cursor-pointer min-h-[220px]">
                  <div className="w-[72px] h-[72px] rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                    <Mail size={32} strokeWidth={1.5} className="text-[#3659e3]" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6f7287] tracking-wider mb-2">Email marketing</span>
                  <h3 className="text-[16px] font-bold text-[#1e0a3c] leading-snug">
                    Engage your audience with email campaigns
                  </h3>
                </div>

                {/* Card 3 */}
                <div className="border border-[#eeeff2] rounded shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col items-center text-center cursor-pointer min-h-[220px]">
                  <div className="w-[72px] h-[72px] rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                    <Facebook size={32} strokeWidth={1.5} className="text-[#3659e3]" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6f7287] tracking-wider mb-2">Ad campaign</span>
                  <h3 className="text-[16px] font-bold text-[#1e0a3c] leading-snug">
                    Build better Facebook and Instagram ads
                  </h3>
                </div>
              </div>

              {/* Promo Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                {/* No Events Promo */}
                <div className="border border-[#eeeff2] rounded shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-8 flex flex-col items-center justify-center text-center bg-white min-h-[360px]">
                  {/* Illustration */}
                  <img src="/assets/marketing-1.png" alt="No events" className="w-auto h-48 mb-8 object-contain" />
                  <h3 className="text-[14px] font-bold text-[#1e0a3c] mb-6">You don't have any events to promote yet</h3>
                  <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[13px] px-6 py-[10px] rounded transition-colors">
                    Create an event
                  </button>
                </div>

                {/* Marketing Pro Promo */}
                <div className="border border-[#eeeff2] rounded shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-8 flex flex-col items-center justify-center text-center bg-white min-h-[360px]">
                  {/* Image Illustration */}
                  <img src="/assets/marketing-2.png" alt="Academy" className="h-48 mb-8 object-contain" />
                  <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-2">Let us help you become a marketing pro!</h3>
                  <a href="#" className="text-[#3659e3] hover:underline font-bold text-[13px]">
                    Visit the Eventbrite Academy
                  </a>
                </div>
              </div>

              {/* Learn from the experts */}
              <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-6">Learn from the experts</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                {/* Expert Card 1 */}
                <div className="border border-[#eeeff2] rounded shadow-sm bg-white overflow-hidden flex flex-col min-h-[380px] group cursor-pointer hover:shadow-md transition-shadow">
                  <div className="h-[220px] relative overflow-hidden flex items-center justify-center bg-[#f8f9fa]">
                    <img src="/assets/marketing-3.png" alt="Ultimate Marketing Guide" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-[16px] font-bold text-[#1e0a3c] mb-auto leading-snug group-hover:text-[#3659e3] transition-colors">
                      The Ultimate Marketing Guide for Events
                    </h3>
                    <a href="#" className="text-[#3659e3] flex items-center gap-1.5 text-[13px] font-bold mt-8">
                      Check it out <ArrowRight size={14} strokeWidth={2.5} />
                    </a>
                  </div>
                </div>

                {/* Expert Card 2 */}
                <div className="border border-[#eeeff2] rounded shadow-sm bg-white overflow-hidden flex flex-col min-h-[380px] group cursor-pointer hover:shadow-md transition-shadow">
                  <div className="h-[220px] relative overflow-hidden flex items-center justify-center bg-[#f8f9fa]">
                    <img src="/assets/marketing-4.png" alt="Social Media Marketing" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-[16px] font-bold text-[#1e0a3c] mb-auto leading-snug group-hover:text-[#3659e3] transition-colors">
                      How Social Media Marketing Can Help You Sell More Event Tickets
                    </h3>
                    <a href="#" className="text-[#3659e3] flex items-center gap-1.5 text-[13px] font-bold mt-8">
                      Read now <ArrowRight size={14} strokeWidth={2.5} />
                    </a>
                  </div>
                </div>

                {/* Expert Card 3 */}
                <div className="border border-[#eeeff2] rounded shadow-sm bg-white overflow-hidden flex flex-col min-h-[380px] group cursor-pointer hover:shadow-md transition-shadow">
                  <div className="h-[220px] relative overflow-hidden flex items-center justify-center bg-[#f8f9fa]">
                    <img src="/assets/marketing-5.png" alt="The Importance of Branding" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-[16px] font-bold text-[#1e0a3c] mb-auto leading-snug group-hover:text-[#3659e3] transition-colors">
                      The Importance of Branding
                    </h3>
                    <a href="#" className="text-[#3659e3] flex items-center gap-1.5 text-[13px] font-bold mt-8">
                      Learn more <ArrowRight size={14} strokeWidth={2.5} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center min-h-[400px] border border-dashed border-[#d2d6df] rounded-lg">
              <div className="text-center text-[#6f7287]">
                <h3 className="text-[18px] font-bold text-[#1e0a3c] mb-2">{TABS.find(t => t.id === activeTab)?.label}</h3>
                <p className="text-[14px]">This section is currently empty.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
