import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Calendar, ExternalLink, Copy, Share,
  Users, FileText, ChevronDown
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import type { EventWizardData } from '../types/eventWizard';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

function readSaved(): EventWizardData | null {
  try {
    const raw = localStorage.getItem('event_creation_wizard');
    return raw ? JSON.parse(raw) as EventWizardData : null;
  } catch (error) {
    console.error('Failed to load saved event data', error);
    return null;
  }
}

const EventDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [data] = useState(() => readSaved());

  const eventTitle = data?.eventTitle || 'Untitled Event';
  const startDate = data?.startDate || '';
  const startTime = data?.startTime || '';
  const dateDisplay = startDate 
    ? `${new Date(startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}, ${startTime || '10:00 AM'}` 
    : 'Date TBD';
  const eventImage = data?.imageSrc || null;

  // Calculate ticket statistics based on saved tickets data
  const tickets = data?.tickets ?? [];
  const sections = data?.sections ?? [];
  const allTickets = [
    ...tickets,
    ...sections.flatMap((section) => section.tickets)
  ];
  const totalCapacity = allTickets.reduce((sum, ticket) => sum + (parseInt(ticket.quantity || '0', 10) || 0), 0) || 150;
  
  const paidTicketsCount = allTickets.filter((ticket) => ticket.type === 'Paid').length;
  const freeTicketsCount = allTickets.filter((ticket) => ticket.type === 'Free').length;

  const eventUrl = `https://www.eventbrite.com/e/${eventTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-tickets-19857048924`;
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(eventUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: eventTitle,
        url: eventUrl,
      }).catch(console.error);
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="bg-[#f8f7fa] min-h-screen pb-32" style={{ fontFamily: FONT }}>
      <DashboardNavbar showEventActions={true} />
      <Sidebar />

      {/* Secondary Sidebar for Event context */}
      <div className="fixed left-[72px] top-[64px] bottom-0 w-[288px] bg-[#f8f7fa] border-r border-[#eeeff2] flex flex-col pt-6 overflow-y-auto z-[50]">
        <button 
          onClick={() => navigate('/events')} 
          className="flex items-center gap-2 text-[#3659e3] font-bold text-[13px] hover:underline mb-6 px-6 relative z-10 cursor-pointer"
        >
          <ChevronLeft size={16} strokeWidth={2.5} /> Back to events
        </button>

        <div className="px-6 mb-8 relative z-10">
          <div className="border border-[#eeeff2] rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] bg-white overflow-hidden">
            <div className="h-[40px] w-full bg-[#fca58f] relative overflow-hidden">
              {eventImage ? (
                <img src={eventImage} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <>
                  <div className="absolute top-0 right-[-10%] w-[100px] h-[60px] bg-[#d1410c] rounded-full filter blur-[2px] opacity-90 transform -rotate-12"></div>
                  <div className="absolute top-[-20%] left-[-10%] w-[80px] h-[60px] bg-white rounded-full opacity-30"></div>
                </>
              )}
            </div>
            <div className="px-5 py-4 text-left">
              <h2 className="text-[16px] font-extrabold text-[#110a3c] mb-1 leading-tight truncate">
                {eventTitle}
              </h2>
              <div className="flex items-center gap-2 text-[#39364f] mb-4">
                <Calendar size={12} className="text-[#6f7287]" />
                <span className="text-[11px] font-bold truncate">
                  {dateDisplay}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 border border-[#d2d6df] rounded-[4px] px-3 py-1.5 hover:bg-[#f8f7fa] transition-colors bg-white">
                  <span className="text-[12px] font-bold text-[#110a3c]">Draft</span>
                  <ChevronDown size={14} className="text-[#110a3c]" />
                </button>
                <button onClick={() => window.open('/events/preview', '_blank')} className="text-[#3659e3] text-[12px] font-bold hover:underline flex items-center gap-1">
                  View <ExternalLink size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="flex flex-col text-[14px] text-[#39364f] font-medium">
          <div className="px-6 py-2 pb-4 border-b border-[#eeeff2]">
            <div className="text-[11px] font-bold text-[#6f7287] mb-2 px-2">Steps</div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3 px-2 py-1 opacity-50">
                <div className="w-4 h-4 rounded-full border-2 border-[#d2d6df] flex items-center justify-center"></div>
                <span className="text-[13px]">Build event page</span>
              </div>
              <div className="flex items-center gap-3 px-2 py-1 opacity-50">
                <div className="w-4 h-4 rounded-full border-2 border-[#d2d6df] flex items-center justify-center"></div>
                <span className="text-[13px]">Online event page</span>
              </div>
              <div className="flex items-center gap-3 px-2 py-1 opacity-50">
                <div className="w-4 h-4 rounded-full border-2 border-[#d2d6df] flex items-center justify-center"></div>
                <span className="text-[13px]">Add tickets</span>
              </div>
              <div className="flex items-center gap-3 px-2 py-1 opacity-50">
                <div className="w-4 h-4 rounded-full border-2 border-[#d2d6df] flex items-center justify-center"></div>
                <span className="text-[13px]">Publish</span>
              </div>
            </div>
          </div>
          
          <div className="bg-[#eeeff2] font-bold text-[#110a3c] px-8 py-4 mt-2">
            Dashboard
          </div>
          
          <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer">
            <span>Order Options</span>
            <ChevronDown size={16} className="-rotate-90" />
          </div>
          <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer">
            <span>Marketing</span>
            <ChevronDown size={16} className="-rotate-90" />
          </div>
          <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer">
            <span>Manage Attendees</span>
            <ChevronDown size={16} className="-rotate-90" />
          </div>
          <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer">
            <span>Reporting</span>
            <ChevronDown size={16} className="-rotate-90" />
          </div>
        </nav>
      </div>

      {/* Main Dashboard Content */}
      <main className="ml-[360px] pl-[64px] pr-[200px] pt-12">
        <h1 className="text-[40px] font-extrabold text-[#110a3c] tracking-tight mb-2">Event dashboard</h1>
        
        <div className="flex items-center gap-2 text-[#39364f] mb-8 font-medium">
          <Calendar size={16} />
          {dateDisplay}
        </div>

        {/* Event Link Bar */}
        <div className="flex items-center justify-between bg-white border border-[#eeeff2] rounded-[4px] px-4 py-2 mb-8 shadow-sm">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="text-[12px] font-bold text-[#6f7287] shrink-0">Event link <span className="opacity-50 cursor-pointer">ⓘ</span></span>
            <div className="flex items-center gap-2 bg-[#f8f7fa] px-3 py-1.5 rounded text-[13px] text-[#39364f] truncate max-w-[400px]">
              {eventUrl}
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={handleCopyLink}
              className="flex items-center gap-2 border border-[#d2d6df] bg-white text-[#110a3c] font-bold text-[13px] px-4 py-1.5 rounded-[4px] hover:bg-[#f8f7fa] transition-colors"
            >
              <Copy size={14} /> {isCopied ? 'Copied!' : 'Copy link'}
            </button>
            <button 
               onClick={handleShare}
               className="flex items-center gap-2 border border-[#d2d6df] bg-white text-[#110a3c] font-bold text-[13px] px-4 py-1.5 rounded-[4px] hover:bg-[#f8f7fa] transition-colors"
            >
              <Share size={14} /> Share
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-[#eeeff2] rounded-lg p-6 flex flex-col justify-between shadow-sm min-h-[140px]">
            <h3 className="text-[14px] font-bold text-[#110a3c] mb-2">Tickets Sold</h3>
            <div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-[32px] font-extrabold text-[#110a3c] leading-none">0</span>
                <span className="text-[16px] font-bold text-[#6f7287]">/{totalCapacity}</span>
              </div>
              <div className="text-[12px] text-[#6f7287]">
                {paidTicketsCount} paid • {freeTicketsCount} free
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#eeeff2] rounded-lg p-6 flex flex-col justify-between shadow-sm min-h-[140px]">
            <h3 className="text-[14px] font-bold text-[#110a3c] mb-2">Page Views</h3>
            <div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-[32px] font-extrabold text-[#110a3c] leading-none">10</span>
              </div>
              <div 
                className="text-[12px] text-[#3659e3] hover:underline cursor-pointer"
                onClick={() => navigate('/manage/events/1/reports/traffic')}
              >
                Open page views report
              </div>
            </div>
          </div>
        </div>



        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-[16px] font-extrabold text-[#110a3c] mb-4">Quick actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/manage/events/1/reports/attendees')}
              className="flex items-center justify-center gap-2 bg-[#f8f7fa] border border-[#eeeff2] rounded-lg py-4 text-[#3659e3] font-bold text-[13px] hover:bg-opacity-80 transition-colors"
            >
              <Users size={16} /> Attendees report
            </button>
            <button className="flex items-center justify-center gap-2 bg-[#f8f7fa] border border-[#eeeff2] rounded-lg py-4 text-[#3659e3] font-bold text-[13px] hover:bg-opacity-80 transition-colors">
              <FileText size={16} /> Order form responses
            </button>
          </div>
        </div>

        {/* Sales by ticket type */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-extrabold text-[#110a3c]">Sales by ticket type</h3>
            <button className="text-[12px] font-medium text-[#3659e3] hover:underline">Ticket type report</button>
          </div>
          <div className="border border-[#eeeff2] rounded-lg bg-white overflow-hidden text-[13px] text-[#39364f]">
            <div className="grid grid-cols-4 bg-[#f8f7fa] border-b border-[#eeeff2] px-6 py-3 font-medium text-[#6f7287]">
              <div>Ticket type</div>
              <div>Tickets sold</div>
              <div>Price</div>
              <div>Status</div>
            </div>
            {allTickets.length > 0 ? allTickets.map((ticket, idx) => (
              <div key={idx} className="grid grid-cols-4 px-6 py-4 border-b border-[#eeeff2] last:border-b-0 items-center">
                <div className="text-[#3659e3] hover:underline cursor-pointer">{ticket.name || 'General Admission'}</div>
                <div className="flex items-center gap-4">
                  <div className="w-[100px] h-1.5 bg-[#eeeff2] rounded-full overflow-hidden">
                    <div className="h-full bg-[#110a3c] w-0"></div>
                  </div>
                  <span className="text-[12px]">0/{ticket.quantity || 150}</span>
                </div>
                <div>{ticket.price || 'Free'}</div>
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#0f9d58]"></div>
                    <span className="font-bold text-[#110a3c]">On sale</span>
                  </div>
                  <div className="text-[11px] text-[#6f7287]">Ends: 5/2/2026 at 10:00 AM</div>
                </div>
              </div>
            )) : (
              <div className="px-6 py-8 text-center text-[#6f7287] text-[13px]">
                No tickets have been created for this event yet.
              </div>
            )}
          </div>
        </div>

        {/* Recent orders */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-extrabold text-[#110a3c]">Recent orders</h3>
            <button className="text-[12px] font-medium text-[#3659e3] hover:underline">Go to all orders</button>
          </div>
          <div className="border border-[#eeeff2] rounded-lg bg-white overflow-hidden text-[13px] text-[#39364f]">
            <div className="grid grid-cols-5 bg-[#f8f7fa] px-6 py-3 font-medium text-[#6f7287]">
              <div>Order #</div>
              <div>Name</div>
              <div>Quantity</div>
              <div>Ticket type</div>
              <div>Date</div>
            </div>
            
            <div className="flex flex-col items-center justify-center py-16 text-[#6f7287]">
               {/* Empty Receipt Icon */}
               <svg className="mb-4 text-[#a9a8b3]" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                 <path d="M4 4v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6H6c-1.1 0-2 .9-2 2z"></path>
                 <path d="M14 2v6h6"></path>
                 <path d="M16 13H8"></path>
                 <path d="M16 17H8"></path>
                 <path d="M10 9H8"></path>
               </svg>
               <span className="text-[13px]">No orders for this event yet</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default EventDashboard;
