import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const FinanceSettings: React.FC = () => {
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
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/organizations/payouts'); }}
                className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors"
              >
                Payouts
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/organizations/charges-and-credits'); }}
                className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors"
              >
                Charges &amp; Credits
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/organizations/invoices'); }}
                className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors"
              >
                Invoices
              </a>
              <a
                href="#"
                className="py-4 text-[#3659e3] border-b-[3px] border-[#3659e3] font-semibold text-[15px]"
              >
                Settings
              </a>
            </nav>

            <div className="flex flex-col md:flex-row gap-8 items-start justify-between mb-8 px-2 md:px-0">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <aside className="w-full md:w-[160px] shrink-0">
                  <nav className="flex flex-col space-y-2">
                    <a href="#" className="block bg-[#3659e3] text-white font-semibold rounded-md py-3.5 px-4 text-[14px] text-left w-full md:w-[160px]">
                      Bank accounts
                    </a>
                    <a href="#" className="block text-[#39364f] hover:bg-[#f2f2f5] font-medium rounded-md py-3.5 px-4 text-[14px] transition-colors text-left w-full md:w-[160px]">
                      Taxpayer info
                    </a>
                  </nav>
                </aside>

                <div className="max-w-[500px] mt-0">
                  <p className="text-black text-[14px] leading-relaxed whitespace-nowrap">
                    Manage the bank accounts you use to receive payouts of your events. <a href="#" className="text-[#3659e3] hover:underline">Learn more.</a>
                  </p>
                </div>
              </div>

              <button className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold text-[14px] px-8 py-3 rounded-md transition-colors shadow-sm md:-mt-2 w-full md:w-auto mt-4">
                Add bank account
              </button>
            </div>

            {/* Empty State Section */}
            <div className="flex flex-col items-center justify-center text-center -mt-11 md:ml-40 px-4">
              <div className="mb-6 w-[120px] h-[120px] bg-[#f8f7fa] rounded-full flex items-center justify-center">
                <img
                  src="/src/assets/payment.png"
                  alt="Bank account illustration"
                  className="max-w-[170px] max-h-[170px] object-contain"
                  style={{ mixBlendMode: 'multiply' }}
                />
              </div>
              <h3 className="text-[#1e0a3c] font-bold text-[24px] mb-2">
                You haven't added a bank account yet
              </h3>
              <p className="text-[#6f7287] text-[18px] max-w-[400px]">
                To receive funds from your event, add a <br />
                bank account.
              </p>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default FinanceSettings;
