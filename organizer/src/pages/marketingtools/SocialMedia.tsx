import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';
import socialMediaImg from '../../assets/socialmedia.png';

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

const SocialMedia: React.FC = () => {
  const [activeTab] = useState('social');
  const [activeSubTab, setActiveSubTab] = useState('share');

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="md:ml-[60px] mt-[64px] min-h-screen pt-4 pb-12 px-6 md:px-12">
        <div className="max-w-[1550px] w-full relative md:ml-5">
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

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Inner Sub-sidebar */}
            <div className="w-full md:w-[140px] flex flex-row md:flex-col gap-2 md:mt-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              <button
                onClick={() => setActiveSubTab('share')}
                className={`px-4 py-2 text-center text-[14px] font-bold rounded-md transition-colors ${activeSubTab === 'share'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#f8f9fa]'
                  }`}
              >
                Share on social
              </button>
              <button
                onClick={() => setActiveSubTab('facebook')}
                className={`px-4 py-2 text-center text-[14px] font-bold rounded-md transition-colors ${activeSubTab === 'facebook'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#f8f9fa] bg-[#f8f9fa]/50'
                  }`}
              >
                Facebook event
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 w-full bg-[#f8f9fa] rounded-lg px-6 md:px-16 pb-12 md:pb-16 pt-10 md:pt-[52px] min-h-[500px] md:min-h-[600px] flex flex-col lg:flex-row gap-12 relative overflow-hidden">
              {/* Left Content Column */}
              <div className="flex-1 z-10">
                <h2 className="text-[32px] md:text-[48px] font-bold text-black mb-3 tracking-tight">Share on social</h2>

                <div className="space-y-6 mb-12">
                  <div className="flex items-start gap-3">
                    <Check className="text-[#3659e3] shrink-0 mt-0.5" size={20} strokeWidth={3} />
                    <p className="text-[14px] text-[#39364f] font-medium leading-[1.4]">
                      Sell more tickets by tapping into your followers on TikTok, LinkedIn and Instagram
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Check className="text-[#3659e3] shrink-0 mt-0.5" size={20} strokeWidth={3} />
                    <p className="text-[14px] text-[#39364f] font-medium leading-[1.4]">
                      Use AI to create compelling content that speaks to your audience
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Check className="text-[#3659e3] shrink-0 mt-0.5" size={20} strokeWidth={3} />
                    <p className="text-[14px] text-[#39364f] font-medium leading-[1.4]">
                      Easily create posts in just a few clicks and share across multiple social platforms at once
                    </p>
                  </div>
                </div>

                <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[14px] px-7 py-3 rounded transition-colors mt-2 mb-[60px] shadow-sm">
                  Start sharing
                </button>

                {/* Bottom Information Cards */}
                <div className="flex flex-col md:flex-row gap-6 max-w-[720px] mt-7">
                  {/* Event Card */}
                  <div className="bg-white w-full md:w-[264px] min-h-[260px] p-6 rounded border border-[#eeeff2] shadow-[0_4px_16px_rgba(0,0,0,0.03)] flex flex-col">
                    <div className="mb-4">
                      <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="text-[#8c8c93]">
                        <g stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
                          {/* Back Ticket */}
                          <g transform="translate(24, 38) rotate(-16)">
                            <path d="M0 0 H44 V24 A5 5 0 0 0 44 34 V64 H0 V34 A5 5 0 0 0 0 24 Z" fill="white" />
                            <circle cx="11" cy="12" r="3.5" fill="currentColor" stroke="none" />
                            <circle cx="22" cy="12" r="3.5" fill="currentColor" stroke="none" />
                            <circle cx="33" cy="12" r="3.5" fill="currentColor" stroke="none" />
                            <path d="M6 52 H14 M22 52 H38" />
                          </g>
                          {/* Front Ticket */}
                          <g transform="translate(46, 22)">
                            <path d="M0 0 H44 V24 A5 5 0 0 0 44 34 V64 H0 V34 A5 5 0 0 0 0 24 Z" fill="white" />
                            <circle cx="11" cy="12" r="3.5" fill="currentColor" stroke="none" />
                            <circle cx="22" cy="12" r="3.5" fill="currentColor" stroke="none" />
                            <circle cx="33" cy="12" r="3.5" fill="currentColor" stroke="none" />
                            <path d="M6 52 H14 M22 52 H38" />
                          </g>
                        </g>
                      </svg>
                    </div>
                    <h3 className="text-[18px] font-normal text-[#1e0a3c] mb-1.5">Share your event</h3>
                    <p className="text-[14px] text-[#6f7287] mb-4 leading-[1.5]">
                      Invite your followers to your next event.
                    </p>
                    <div className="mt-auto pt-4 border-t border-[#eeeff2]">
                      <a href="#" className="text-[14px]">
                        <span className="text-[#3659e3] font-medium hover:underline">Create an Event</span>
                        <span className="text-[#39364f]"> to share on social</span>
                      </a>
                    </div>
                  </div>

                  {/* Collection Card */}
                  <div className="bg-white w-full md:w-[264px] min-h-[260px] p-6 rounded border border-[#eeeff2] shadow-[0_4px_16px_rgba(0,0,0,0.03)] flex flex-col">
                    <div className="mb-4">
                      <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="text-[#8c8c93]">
                        <g stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="white">
                          {/* Back layer */}
                          <path d="M36 36 H80 V90 H36 Z" />
                          {/* Middle layer */}
                          <path d="M26 26 H70 V80 H26 Z" />
                          {/* Front layer */}
                          <path d="M16 16 H60 V70 H16 Z" />

                          {/* Inner content */}
                          <rect x="25" y="25" width="26" height="12" fill="none" />
                          <path d="M25 45 H51" />
                          <path d="M25 53 H51" />
                          <path d="M25 61 H42" />
                        </g>
                      </svg>
                    </div>
                    <h3 className="text-[18px] font-normal text-[#1e0a3c] mb-1.5">Share a collection</h3>
                    <p className="text-[14px] text-[#6f7287] mb-4 leading-[1.5] pr-4">
                      Get more eyes on all the events in your collection.
                    </p>
                    <div className="mt-auto pt-4 border-t border-[#eeeff2]">
                      <a href="#" className="text-[14px]">
                        <span className="text-[#3659e3] font-medium hover:underline">Create a Collection</span>
                        <span className="text-[#39364f]"> to share on social</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Graphic Column - Hidden on smaller screens to prevent overflow */}
              <div className="hidden xl:block w-[500px] relative self-start mt-[-20px] pointer-events-none">
                {/* Image Container */}
                <div className="absolute top-0 right-[-80px] w-[750px] max-w-[none]">
                  <img
                    src={socialMediaImg}
                    alt="Social share preview"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SocialMedia;
