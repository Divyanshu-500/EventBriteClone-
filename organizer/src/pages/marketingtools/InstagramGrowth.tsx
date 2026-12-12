import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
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

const InstagramGrowth: React.FC = () => {
  const [activeTab] = useState('ig');
  const [activeSubTab, setActiveSubTab] = useState('insights');

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="md:ml-[60px] mt-[64px] min-h-screen pt-4 pb-12 px-6 md:px-12">
        <div className="max-w-[1310px] w-full relative md:ml-5">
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

          <div className="flex flex-col md:flex-row gap-8 md:gap-[74px] items-start">
            {/* Inner Sub-sidebar */}
            <div className="w-full md:w-fit flex flex-col md:flex-col gap-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              <button
                onClick={() => setActiveSubTab('insights')}
                className={`px-4 py-2 text-left text-[14px] font-normal rounded-[8px] whitespace-nowrap transition-colors ${activeSubTab === 'insights'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#f8f9fa]'
                  }`}
              >
                Insights
              </button>
              <button
                onClick={() => setActiveSubTab('growth')}
                className={`px-4 py-2 text-left text-[14px] font-normal rounded-[8px] whitespace-nowrap transition-colors ${activeSubTab === 'growth'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-black hover:bg-[#f8f9fa] bg-[#f8f9fa]/50'
                  }`}
              >
                Instagram Growth
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 w-full min-h-[500px] md:min-h-[740px] bg-[#f8f9fa] rounded-lg p-6 md:p-14 relative overflow-hidden flex flex-col -mt-2">
              {/* Insights Header */}
              <div className="flex items-center justify-between mb-10 mt-5">
                <h2 className="text-[#1e0a3c] md:-ml-5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: '32px md:52px', letterSpacing: '-0.5px' }}>Insights</h2>
                {/* Filter Dropdown */}
                <div className="bg-white border border-[#eeeff2] rounded-lg px-6 py-3 min-w-[210px] flex items-center justify-between shadow-sm cursor-pointer hover:border-[#dbdae3] transition-colors">
                  <span className="text-[14px] text-[#39364f] font-medium">All Campaigns</span>
                  <ChevronDown className="text-[#6f7287]" size={20} />
                </div>
              </div>

              {/* Empty State Card */}
              <div className="bg-white rounded-[16px] border border-[#eeeff2] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col items-center justify-center text-center max-w-[1050px] w-full mx-auto pt-[44px] pb-[60px] md:pb-[116px] px-6 md:px-12 -mt-1">
                {/* Illustration - Woman with Magnifying Glass */}
                <div className="mb-3">
                  <img
                    src="/assets/marketing-1.png"
                    alt="No campaigns"
                    className="w-auto h-[190px] object-contain"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                </div>

                <p className="text-[15px] font-semibold text-black mb-10 -mt-2">                  You don't have any growth campaigns created yet
                </p>

                <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[14px] px-9 py-3 rounded transition-colors shadow-sm">
                  Create a campaign
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InstagramGrowth;