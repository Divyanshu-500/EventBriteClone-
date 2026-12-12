import React from 'react';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const ChargesCredit: React.FC = () => {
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
            <nav className="flex space-x-4 md:space-x-8 mb-8 overflow-x-auto whitespace-nowrap px-2 md:px-0 scrollbar-hide">
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/organizations/payouts'); }} className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors">
                Payouts
              </a>
              <a href="#" className="py-4 text-[#3659e3] border-b-[3px] border-[#3659e3] font-semibold text-[15px]">
                Charges &amp; Credits
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/organizations/invoices'); }} className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors">
                Invoices
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/organizations/finance-settings'); }} className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors">
                Settings
              </a>
            </nav>

            {/* Info Banner */}
            <div className="flex items-center gap-4 bg-[#eeedf2] rounded-[4px] px-6 py-3 text-[#39364f] text-[14px] md:translate-x-6 mx-2 md:mx-0">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <circle cx="10" cy="10" r="9" stroke="#6f7287" strokeWidth="1.5" />
                <rect x="9.25" y="8.5" width="1.5" height="6" rx="0.75" fill="#6f7287" />
                <rect x="9.25" y="5.5" width="1.5" height="1.5" rx="0.75" fill="#6f7287" />
              </svg>
              You have no charges or credits to your account.
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default ChargesCredit;
