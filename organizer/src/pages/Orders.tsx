import React, { useState } from 'react';
import { Search, ChevronDown, HelpCircle, ExternalLink, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const Orders: React.FC = () => {
    const [buyerFilter, setBuyerFilter] = useState('Buyer');
    const [isBuyerOpen, setIsBuyerOpen] = useState(false);
    
    const [dateFilter, setDateFilter] = useState('Past 3 months');
    const [isDateOpen, setIsDateOpen] = useState(false);

    return (
        <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
            <DashboardNavbar />
            <Sidebar />

            <main 
                className="ml-[72px] mt-[64px] min-h-screen p-12 relative" 
                onClick={() => {
                    // Close dropdowns if clicking outside
                    setIsBuyerOpen(false);
                    setIsDateOpen(false);
                }}
            >
                <div className="max-w-[1200px] mx-auto w-full relative">
                    {/* Header */}
                    <div className="max-w-[800px]">
                        <h1 className="text-[44px] font-extrabold text-[#1e0a3c] mb-6 tracking-tight">Order Management</h1>
                        <p className="text-[15px] text-[#39364f] mb-8 leading-relaxed">
                            Manage all orders, including editing buyer info, resending tickets and processing refunds. To download a list of orders, view the <Link to="#" className="text-[#3659e3] hover:underline">Orders report.</Link>
                        </p>
                    </div>

                    <div className="border-b border-[#eeeff2] mb-10 w-full" />

                    {/* Controls Row */}
                    <div className="flex items-center gap-4 relative">
                        {/* Search Input */}
                        <div className="relative flex-1 max-w-[440px]">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6f7287]" size={18} strokeWidth={2.5} />
                            <input 
                                type="text" 
                                placeholder="Search order number, email, or name" 
                                className="w-full h-[52px] pl-[44px] pr-4 border border-[#eeeff2] hover:border-[#8c8c9b] rounded border-gray-300 outline-none focus:border-[#3659e3] focus:ring-1 focus:ring-[#3659e3] text-[15px] text-[#1e0a3c] font-medium transition-colors placeholder:font-normal placeholder:text-[#6f7287]"
                            />
                        </div>

                        {/* Search By Dropdown */}
                        <div className="relative w-[280px]" onClick={(e) => e.stopPropagation()}>
                            <button 
                                onClick={() => { setIsBuyerOpen(!isBuyerOpen); setIsDateOpen(false); }}
                                className={`w-full h-[52px] border rounded px-4 flex flex-col justify-center text-left bg-white transition-colors relative outline-none ${isBuyerOpen ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#eeeff2] hover:border-[#8c8c9b]'}`}
                            >
                                <span className={`text-[11px] leading-tight ${isBuyerOpen ? 'text-[#3659e3]' : 'text-[#6f7287]'}`}>Search by</span>
                                <span className="text-[15px] text-[#1e0a3c] font-medium leading-tight">{buyerFilter}</span>
                                <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6f7287]" />
                            </button>

                            {/* Dark Popover Dropdown */}
                            {isBuyerOpen && (
                                <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-[#1e0a3c] rounded py-2 z-50 shadow-xl border border-[#39364f]">
                                    <button 
                                        onClick={() => { setBuyerFilter('Buyer'); setIsBuyerOpen(false); }}
                                        className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-white hover:bg-[#39364f] transition-colors text-[15px] font-medium"
                                    >
                                        <div className="w-4 flex items-center justify-center">
                                            {buyerFilter === 'Buyer' && <Check size={16} className="text-white" strokeWidth={3} />}
                                        </div>
                                        Buyer
                                    </button>
                                    <button 
                                        onClick={() => { setBuyerFilter('Attendee'); setIsBuyerOpen(false); }}
                                        className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-white hover:bg-[#39364f] transition-colors text-[15px] font-medium"
                                    >
                                        <div className="w-4 flex items-center justify-center">
                                            {buyerFilter === 'Attendee' && <Check size={16} className="text-white" strokeWidth={3} />}
                                        </div>
                                        Attendee
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Date Range Dropdown */}
                        <div className="relative w-[280px]" onClick={(e) => e.stopPropagation()}>
                            <button 
                                onClick={() => { setIsDateOpen(!isDateOpen); setIsBuyerOpen(false); }}
                                className={`w-full h-[52px] border rounded px-4 flex flex-col justify-center text-left bg-white transition-colors relative outline-none ${isDateOpen ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#eeeff2] hover:border-[#8c8c9b]'}`}
                            >
                                <span className={`text-[11px] leading-tight ${isDateOpen ? 'text-[#3659e3]' : 'text-[#6f7287]'}`}>Date range</span>
                                <span className="text-[15px] text-[#1e0a3c] font-medium leading-tight">{dateFilter}</span>
                                <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6f7287]" />
                            </button>

                            {/* Dark Popover Dropdown */}
                            {isDateOpen && (
                                <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-[#1e0a3c] rounded py-2 z-50 shadow-xl border border-[#39364f]">
                                    {['Past 3 months', 'Past 6 months', 'Past 12 months'].map(option => (
                                        <button 
                                            key={option}
                                            onClick={() => { setDateFilter(option); setIsDateOpen(false); }}
                                            className="w-full px-4 py-2.5 flex items-center gap-3 text-left text-white hover:bg-[#39364f] transition-colors text-[15px] font-medium"
                                        >
                                            <div className="w-4 flex items-center justify-center">
                                                {dateFilter === option && <Check size={16} className="text-white" strokeWidth={3} />}
                                            </div>
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Load Actions */}
                    <div className="flex flex-col items-center mt-20 mb-32">
                        <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[15px] px-10 py-[14px] rounded-[4px] shadow-sm transition-colors text-center whitespace-nowrap w-max">
                            Load all orders
                        </button>
                        <p className="text-[12px] text-[#39364f] mt-8 text-center max-w-[500px] leading-relaxed tracking-tight">
                            For faster results, try applying filters if you have a large number of events. This helps avoid loading delays.
                        </p>
                    </div>

                    {/* Bottom floating chip */}
                    <div className="fixed left-24 bottom-12">
                        <a href="#" className="flex items-center gap-2.5 text-[#39364f] bg-[#f8f7fa] hover:bg-gray-100 transition-colors px-6 py-3 rounded-full border border-[#eeeff2] text-[14px] font-semibold">
                            <HelpCircle size={16} className="text-[#db7f2d] fill-[#fffcf0]" strokeWidth={2.5} />
                            <span>
                                Learn more about <span className="text-[#3659e3] hover:underline inline-flex items-center gap-1 ml-1 leading-none">managing orders <ExternalLink size={14} className="mt-[-2px] text-[#3659e3]" strokeWidth={2.5}/></span>
                            </span>
                        </a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Orders;
