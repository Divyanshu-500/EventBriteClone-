import React from 'react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const Reports: React.FC = () => {
  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="ml-[72px] mt-[64px] min-h-screen flex items-center justify-center p-12">
        <div className="max-w-md mx-auto w-full flex flex-col items-center justify-center text-center -mt-32">
          {/* Ghost Icon */}
          <div className="w-[88px] h-[88px] bg-[#f8f7fa] rounded-full flex items-center justify-center mb-6">
            <svg width="40" height="48" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 24V16C4 9.37258 9.37258 4 16 4H24C30.6274 4 36 9.37258 36 16V24" stroke="#1e0a3c" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 24V34L8 30L12 34L16 30L20 34L24 30L28 34L32 30L36 34V24" stroke="#1e0a3c" strokeWidth="2" strokeLinejoin="round" />
              <line x1="12" y1="18" x2="18" y2="18" stroke="#1e0a3c" strokeWidth="2" strokeLinecap="round" />
              <line x1="22" y1="18" x2="28" y2="18" stroke="#1e0a3c" strokeWidth="2" strokeLinecap="round" />
              <circle cx="12" cy="42" r="1.5" fill="#1e0a3c" />
              <circle cx="20" cy="40" r="1.5" fill="#1e0a3c" />
              <circle cx="28" cy="42" r="1.5" fill="#1e0a3c" />
              <circle cx="16" cy="45" r="1.5" fill="#1e0a3c" />
              <circle cx="24" cy="45" r="1.5" fill="#1e0a3c" />
            </svg>
          </div>
          
          <h2 className="text-[24px] font-extrabold text-[#110a3c] mb-2 tracking-tight">Nothing to report</h2>
          <p className="text-[#6f7287] text-[16px] leading-[24px]">
            Your reports will be available after you sell<br />some tickets.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Reports;
