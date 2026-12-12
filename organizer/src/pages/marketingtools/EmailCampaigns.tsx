import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, MoreVertical } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

interface TabItem {
  id: string;
  label: string;
  path: string;
  hasDot?: boolean;
}

const TABS: TabItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/marketing' },
  { id: 'email', label: 'Email Campaigns', path: '/marketing/email' },
  { id: 'social', label: 'Social Media', path: '/marketing/social' },
  { id: 'paid', label: 'Paid Social Ads', path: '/marketing/paid' },
  { id: 'ig', label: 'Instagram Growth', path: '/marketing/ig' },
  { id: 'promotions', label: 'Promotions', path: '/marketing/promotions' },
  { id: 'settings', label: 'Settings', path: '/marketing/settings' }
];

const EmailCampaigns: React.FC = () => {
  const [activeTab] = useState('email');
  const [subTab, setSubTab] = useState('campaigns');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="md:ml-[60px] mt-[64px] min-h-screen pt-4 pb-12 px-6 md:px-12">
        <div className="max-w-[1248px] w-full relative md:ml-5">
          {/* Header */}
          <h1 className="text-[32px] md:text-[54px] font-[800] text-[#2E1A47] mb-8 md:mb-12 tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>Marketing Tools</h1>

          {/* Tabs */}
          <div className="flex gap-4 md:gap-8 mb-4 overflow-x-auto whitespace-nowrap scrollbar-hide pb-2">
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

          {/* Intro Section */}
          <div className="mb-10">
            <h2 className="text-[20px] md:text-[24px] font-bold text-[#1e0a3c] mb-2 mt-5">
              Connect with your audience through custom newsletters and event announcements
            </h2>
            <p className="text-[14px] text-black leading-relaxed max-w-[900px]">
              Deliver newsletters to your entire audience, send event invites to past attendees, and re-engage subscribers with customizable email campaigns.
            </p>
          </div>

          {/* Pro Banner */}
          <div className="bg-[#f8f9fa] border border-[#eeeff2] rounded-none p-6 md:p-8 flex items-center mb-8 md:mb-[64px]">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 w-full">
              {/* Daily Limit Circular Progress */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke="#eeeff2"
                      strokeWidth="3"
                      fill="transparent"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke="#d2d6df"
                      strokeWidth="3"
                      fill="transparent"
                      strokeDasharray="125.6"
                      strokeDashoffset="125.6"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-transparent">
                  </div>
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#1e0a3c]">Daily limit</p>
                  <p className="text-[14px] font-bold text-[#6f7287]">0/250</p>
                </div>
              </div>

              {/* Vertical Divider - Hidden on Mobile */}
              <div className="hidden md:block h-12 w-[1px] bg-[#dbdae3]"></div>

              {/* Main Text */}
              <div className="flex-1">
                <p className="text-[14px] font-medium text-[#1e0a3c]">
                  Send emails to more people when you <span className="font-bold">subscribe to Eventbrite Pro.</span>
                </p>
              </div>

              {/* CTA Button */}
              <button className="w-full md:w-auto border border-[#dbdae3] hover:bg-[#f8f7fa] text-[#1e0a3c] font-bold text-[14px] px-6 py-[10px] rounded transition-colors">
                Subscribe now
              </button>
            </div>
          </div>

          {/* Table Toolbar Section */}
          <div className="mb-1">
            {/* Sub-tabs */}
            <div className="flex gap-6 mb-6">
              <button
                onClick={() => setSubTab('campaigns')}
                className={`text-[16px] font-bold pb-1 transition-colors ${subTab === 'campaigns' ? 'text-[#3659e3] border-b-2 border-[#3659e3]' : 'text-[#6f7287]'}`}
              >
                Campaigns
              </button>
              <button
                onClick={() => setSubTab('subscribers')}
                className={`text-[16px] font-bold pb-1 transition-colors ${subTab === 'subscribers' ? 'text-[#3659e3] border-b-2 border-[#3659e3]' : 'text-[#6f7287]'}`}
              >
                Subscriber lists
              </button>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
              <div className="flex flex-col md:flex-row gap-4 md:gap-[140px] flex-1 w-full max-w-[950px]">
                {/* Search Bar */}
                <div className="relative flex-1 w-full">
                  <Search className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${isSearchFocused ? 'text-[#1e0a3c]' : 'text-[#6f7287]'}`} size={16} />
                  <div className={`relative w-full bg-white border ${isSearchFocused ? 'border-[#1e0a3c]' : 'border-[#dbdae3]'} rounded-md transition-all`}>
                    {(isSearchFocused || searchQuery) && (
                      <span className="absolute -top-2 left-10 bg-white px-1 text-[12px] font-medium text-[#1e0a3c] z-10">Search by name</span>
                    )}
                    <input
                      type="text"
                      placeholder={isSearchFocused ? "" : "Search by name"}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setIsSearchFocused(false)}
                      className="w-full bg-transparent py-4 px-10 text-[14px] placeholder:text-[#6f7287] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Filter Dropdown */}
                <div className="relative w-full md:min-w-[280px]">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-full bg-white border ${isDropdownOpen ? 'border-[#1e0a3c]' : 'border-[#dbdae3]'} rounded-md py-4 px-4 flex items-center justify-between text-[14px] text-[#6f7287] transition-all relative`}
                  >
                    {isDropdownOpen ? (
                      <>
                        <span className="absolute -top-2 left-3 bg-white px-1 text-[12px] font-medium text-[#1e0a3c]">Filter by status</span>
                        <span className="text-transparent">Filter by status</span>
                      </>
                    ) : (
                      <span>Filter by status</span>
                    )}
                    <ChevronDown className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} size={16} />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 w-full bg-white border border-[#dbdae3] shadow-lg mt-2 rounded-md overflow-hidden z-20 py-2">
                      {['All', 'Draft', 'Scheduled', 'Sent', 'Incomplete'].map((option) => (
                        <button
                          key={option}
                          onClick={() => { setSelectedFilter(option); setIsDropdownOpen(false); }}
                          className={`w-full text-left px-4 py-3 hover:bg-[#f8f9fa] text-[14px] transition-colors ${selectedFilter === option ? 'text-[#3659e3] font-bold' : 'text-[#1e0a3c]'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* New Campaign Button */}
              <button className="w-full md:w-auto bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[14px] px-12 py-3 rounded-md transition-colors">
                New campaign
              </button>
            </div>
          </div>

          {/* Campaigns Table */}
          <div className="border border-[#eeeff2] rounded bg-white overflow-x-auto mb-16 scrollbar-hide">
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-[#f8f9fa] border-b border-[#eeeff2]">
                <tr>
                  <th className="px-6 py-4 text-[14px] font-normal text-black w-[50%]">Campaigns</th>
                  <th className="px-6 py-4 text-[14px] font-normal text-black">Opened</th>
                  <th className="px-6 py-4 text-[14px] font-normal text-black">Clicks</th>
                  <th className="px-6 py-4 text-[14px] font-normal text-black">Status</th>
                  <th className="px-6 py-4 text-right"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="group border-b border-[#eeeff2]">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-[64px] h-[48px] bg-[#f8f9fa] border border-[#eeeff2] rounded overflow-hidden flex items-center justify-center">
                        <img
                          src="/assets/campaign_dancing.png"
                          alt="Campaign"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[15px] text-black">dancing</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-[14px] text-[#6f7287]">--</td>
                  <td className="px-6 py-6 text-[14px] text-[#6f7287]">--</td>
                  <td className="px-6 py-6">
                    <span className="bg-[#eeeff2] text-[#6f7287] text-[12px] font-bold px-3 py-1 rounded">Draft</span>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button className="text-[#6f7287] hover:text-[#1e0a3c] p-1">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Help Articles Section */}
          <div className="mb-20">
            <h2 className="text-[24px] font-bold text-[#110a3c] mb-8">Help Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[720px]">
              {/* Help Card 1 */}
              <div className="border border-[#eeeff2] rounded shadow-sm bg-white overflow-hidden flex flex-col min-h-[220px] group cursor-pointer hover:shadow-md transition-shadow">
                <div className="h-[140px] bg-[#f8f9fa] flex items-center justify-center">
                </div>
                <div className="p-2">
                  <p className="text-[#3659e3] text-[12px] font-semibold uppercase tracking-wider mb-2">Help Article</p>
                  <h3 className="text-[16px] font-medium text-[#1e0a3c] leading-snug">
                    Turn More Email Addresses into "Yeses"
                  </h3>
                </div>
              </div>

              {/* Help Card 2 */}
              <div className="border border-[#eeeff2] rounded shadow-sm bg-white overflow-hidden flex flex-col min-h-[220px] group cursor-pointer hover:shadow-md transition-shadow">
                <div className="h-[140px] bg-[#f8f9fa] flex items-center justify-center">
                </div>
                <div className="p-2">
                  <p className="text-[#3659e3] text-[12px] font-semibold uppercase tracking-wider mb-2">Help Article</p>
                  <h3 className="text-[16px] font-medium text-[#1e0a3c] leading-snug">
                    How to Write The Perfect Event Invitation Email
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmailCampaigns;
