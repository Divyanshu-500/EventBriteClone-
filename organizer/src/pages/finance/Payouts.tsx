import React from 'react';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const Payouts: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen font-sans text-[#1e0a3c]">
      <DashboardNavbar />
      <div className="flex pt-16">
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 md:ml-[60px] pt-6 px-4 md:px-6 pb-6 overflow-y-auto">
          <div className="max-w-[1200px] md:ml-12">

            {/* Header Title */}
            <h1 className="text-[32px] md:text-[54px] font-[800] text-[#2E1A47] mb-2 tracking-tight px-2 md:px-0" style={{ fontFamily: "'Poppins', sans-serif" }}>Finance</h1>

            {/* Top Navigation Tabs */}
            <nav className="flex space-x-4 md:space-x-8 mb-[37px] overflow-x-auto whitespace-nowrap px-2 md:px-0 scrollbar-hide">
              <a href="#" className="py-4 text-[#3659e3] border-b-[3px] border-[#3659e3] font-semibold text-[15px]">
                Payouts
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/organizations/charges-and-credits'); }} className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors">
                Charges &amp; Credits
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/organizations/invoices'); }} className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors">
                Invoices
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/organizations/finance-settings'); }} className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors">
                Settings
              </a>
            </nav>

            <div className="flex flex-col md:flex-row gap-12">
              {/* Left Sidebar Sub-Navigation */}
              <aside className="w-full md:w-[165px] shrink-0 px-2 md:px-0">
                <nav className="flex flex-col space-y-2">
                  <a href="#" className="block bg-[#3659e3] text-white font-semibold rounded-lg py-4 px-5 text-[14px] text-left w-full md:w-[165px]">
                    Summary
                  </a>
                  <a href="#" className="block bg-[#f8f7fa] text-[#39364f] hover:bg-[#eeedf2] font-medium rounded-lg py-4 px-5 text-[14px] transition-colors text-left w-full md:w-[165px]">
                    Upcoming
                  </a>
                  <a href="#" className="block bg-[#f8f7fa] text-[#39364f] hover:bg-[#eeedf2] font-medium rounded-lg py-4 px-5 text-[14px] transition-colors text-left w-full md:w-[165px]">
                    Exports
                  </a>
                </nav>
              </aside>

              {/* Main Payouts Content View */}
              <div className="flex-1 w-full min-w-0 px-2 md:px-0">

                {/* Date Toggles and Filters */}
                <div className="flex flex-col mb-8">
                  <div className="flex flex-col md:flex-row items-start md:items-center mb-2 gap-2 md:gap-0">
                    <button className="w-full md:w-[190px] h-11 bg-[#3659e3] text-white font-semibold text-[14px] px-8 rounded-md md:rounded-l-md md:rounded-r-none border-0 leading-none">
                      By payout date
                    </button>
                    <button className="w-full md:w-[190px] h-11 bg-[#f2f2f5] hover:bg-[#eeeff2] text-[#39364f] font-semibold text-[14px] px-8 rounded-md md:rounded-r-md md:rounded-l-none border-0 transition-colors leading-none">
                      By event date
                    </button>
                  </div>

                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
                    <div className="w-full md:w-auto">
                      <p className="text-[#6f7287] text-[13px]">
                        View a list of payouts that have been sent to your bank account
                      </p>

                      <button className="mt-4 flex items-center justify-center gap-2 border-[1.5px] border-[#a9aab6] hover:bg-[#f8f9fa] text-[#1e0a3c] font-semibold text-[16px] px-5 py-2.5 rounded transition-colors w-full md:w-auto">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <line x1="3" y1="12" x2="21" y2="12" />
                          <line x1="3" y1="18" x2="21" y2="18" />
                          <line x1="8" y1="3" x2="8" y2="9" />
                          <line x1="16" y1="9" x2="16" y2="15" />
                          <line x1="8" y1="15" x2="8" y2="21" />
                        </svg>
                        Filters
                      </button>
                    </div>

                    <button className="w-full md:w-auto bg-[#f8f7fa] text-[#a9aab6] font-semibold text-[14px] px-6 py-2 rounded cursor-not-allowed">
                      Export
                    </button>
                  </div>
                </div>

                {/* Empty State Card */}
                <div className="w-full border border-[#eeeff2] rounded-lg bg-white p-8 md:p-24 flex flex-col items-center justify-center text-center shadow-sm min-h-[300px] md:min-h-[440px]">
                  <div className="mb-2 relative w-[180px] md:w-[240px] h-[180px] md:h-[240px] flex items-center justify-center md:-translate-y-12 md:translate-x-8">
                    <img
                      src="/src/assets/finance.png"
                      alt="No payouts illustration"
                      className="max-w-full max-h-full object-contain"
                      style={{ mixBlendMode: 'multiply' }}
                    />
                  </div>
                  <h3 className="text-[#39364f] font-bold text-[20px] md:text-[24px] md:-translate-y-24 md:translate-x-8 mt-4 md:mt-0">
                    You don't have any payouts yet
                  </h3>
                </div>

              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Payouts;
