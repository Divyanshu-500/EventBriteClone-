import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

const Settings: React.FC = () => {
  const [activeTab] = useState('settings');
  const [activeSubTab, setActiveSubTab] = useState('billing');

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="md:ml-[60px] mt-[64px] min-h-screen pt-4 pb-12 px-6 md:px-12">
        <div className="max-w-[1248px] w-full relative md:ml-5">
          {/* Header */}
          <h1 className="text-[32px] md:text-[54px] font-[800] text-[#2E1A47] mb-8 md:mb-12 tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>Marketing Tools</h1>

          {/* Top Tabs */}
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

          <div className="flex flex-col md:flex-row gap-8 md:gap-[60px] items-start w-full">
            {/* Inner Sub-sidebar */}
            <div className="w-full md:w-[136px] flex flex-row md:flex-col gap-3 flex-shrink-0 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              <button
                onClick={() => setActiveSubTab('billing')}
                className={`px-5 py-1.5 text-left text-[14px] font-semibold transition-colors rounded-[12px] ${activeSubTab === 'billing'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#eeeff2] bg-[#f8f9fa]'
                  }`}
              >
                Billing
              </button>
              <button
                onClick={() => setActiveSubTab('integrations')}
                className={`px-5 py-1.5 text-left text-[14px] font-semibold transition-colors rounded-[12px] ${activeSubTab === 'integrations'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#eeeff2] bg-[#f8f9fa]'
                  }`}
              >
                Integrations
              </button>
              <button
                onClick={() => setActiveSubTab('notifications')}
                className={`px-5 py-1.5 text-left text-[14px] font-semibold transition-colors rounded-[12px] ${activeSubTab === 'notifications'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#eeeff2] bg-[#f8f9fa]'
                  }`}
              >
                Notifications
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 w-full min-h-[500px] md:-mt-5 md:ml-24 px-2 md:px-0">
              <h2 className="text-[24px] font-semibold text-[#1e0a3c] mb-6">Billing</h2>

              <div className="bg-white border border-gray-300 rounded-none p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-[40px] shadow-sm w-full lg:w-[1020px] max-w-none">
                {/* Illustration */}
                <div className="flex-shrink-0 -ml-5">
                  <img
                    src="/assets/marketing-1.png"
                    alt="Billing information"
                    className="w-full md:w-auto h-auto md:h-[190px] max-w-[280px] object-contain"
                  />
                </div>

                {/* Content */}
                <div className="max-w-[800px] -mt-1">
                  <h3 className="text-[19px] font-semibold text-[#1e0a3c] mb-3">
                    Looking for your Eventbrite Pro subscription?
                  </h3>
                  <p className="text-[14px] text-black leading-relaxed mb-6">
                    Subscriptions have moved. Visit the Plan management page in Organization Settings to make 
                    changes or view billing details.
                  </p>

                  <div className="flex items-center gap-8 flex-wrap">
                    <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-semibold text-[14px] px-10 py-3 rounded-[4px] transition-colors shadow-sm">
                      Plan management
                    </button>
                    <a href="#" className="text-[#3659e3] hover:underline text-[14px] font-semibold">
                      Compare options
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
