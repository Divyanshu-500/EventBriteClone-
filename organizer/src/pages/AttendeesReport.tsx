import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Calendar, ExternalLink, ChevronDown, Check, SlidersHorizontal, Clock, Users
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

function readSaved() {
  try {
    const raw = localStorage.getItem('event_creation_wizard');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

const dummyAttendees = [
  { order: '#1985704891', name: 'John Doe', email: 'john.doe@example.com', type: 'General Admission', date: 'Mar 25, 2026', status: 'Completed' },
  { order: '#1985704892', name: 'Jane Smith', email: 'jane.smith@example.com', type: 'VIP Pass', date: 'Mar 26, 2026', status: 'Completed' },
  { order: '#1985704893', name: 'Alice Johnson', email: 'alice.j@example.com', type: 'General Admission', date: 'Mar 28, 2026', status: 'Refunded' },
];

const AttendeesReport: React.FC = () => {
  const navigate = useNavigate();
  const [data] = useState(() => readSaved());
  const [hasData, setHasData] = useState(false);

  const eventTitle = data?.eventTitle || 'Untitled Event';
  const startDate = data?.startDate || '';
  const startTime = data?.startTime || '';
  const dateDisplay = startDate 
    ? `${new Date(startDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}, ${startTime || '10:00 AM'}` 
    : 'Date TBD';
  const eventImage = data?.imageSrc || null;

  return (
    <div className="bg-[#ffffff] min-h-screen pb-32" style={{ fontFamily: FONT }}>
      <DashboardNavbar showEventActions={true} />
      <Sidebar />

      {/* Secondary Sidebar for Event context */}
      <div className="fixed left-[72px] top-[64px] bottom-0 w-[288px] bg-[#ffffff] border-r border-[#eeeff2] flex flex-col pt-6 overflow-y-auto z-[50]">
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
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0f9d58]"></div>
                  <span className="text-[12px] font-bold text-[#110a3c]">On Sale</span>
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
              <div className="flex items-center gap-3 px-2 py-1">
                <div className="w-4 h-4 rounded-full bg-[#3659e3] flex items-center justify-center">
                  <Check size={10} strokeWidth={4} className="text-white" />
                </div>
                <span className="text-[13px] font-bold text-[#1e0a3c]">Build event page</span>
              </div>
              <div className="flex items-center gap-3 px-2 py-1">
                <div className="w-4 h-4 rounded-full bg-[#3659e3] flex items-center justify-center">
                  <Check size={10} strokeWidth={4} className="text-white" />
                </div>
                <span className="text-[13px] font-bold text-[#1e0a3c]">Online event page</span>
              </div>
              <div className="flex items-center gap-3 px-2 py-1">
                <div className="w-4 h-4 rounded-full bg-[#3659e3] flex items-center justify-center">
                  <Check size={10} strokeWidth={4} className="text-white" />
                </div>
                <span className="text-[13px] font-bold text-[#1e0a3c]">Add tickets</span>
              </div>
              <div className="flex items-center gap-3 px-2 py-1">
                <div className="w-4 h-4 rounded-full bg-[#3659e3] flex items-center justify-center">
                  <Check size={10} strokeWidth={4} className="text-white" />
                </div>
                <span className="text-[13px] font-bold text-[#1e0a3c]">Publish</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer mt-2" onClick={() => navigate('/manage/events/1/dashboard')}>
            <span>Dashboard</span>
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
          
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer">
              <span>Reporting</span>
              <ChevronDown size={16} />
            </div>
            {/* Expanded drop down */}
            <div className="flex flex-col bg-[#f8f7fa] py-1">
               <div className="px-12 py-3 font-bold text-[#110a3c] bg-[#eeeff2]">
                 Event Reports
               </div>
               <div className="px-12 py-3 hover:bg-[#eeeff2] transition-colors cursor-pointer">
                 Analytics
               </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Main Content Area */}
      <main className="ml-[360px] pl-[64px] pr-[120px] pt-12 relative">
        {/* Toggle switch for developer review */}
        <div className="absolute top-10 right-[120px]">
          <button 
            onClick={() => setHasData(!hasData)} 
            className="flex items-center gap-2 border-2 border-[#3659e3] text-[#3659e3] font-bold text-[12px] px-3 py-1.5 rounded-full hover:bg-[#f8f7fa] transition-colors"
          >
            Dev Toggle: {hasData ? 'Show Empty State' : 'Inject Dummy Data'}
          </button>
        </div>

        <button 
          onClick={() => navigate('/manage/events/1/reports/traffic')} // Generic route placeholder
          className="flex items-center gap-1.5 text-[#3659e3] text-[13px] font-bold hover:underline mb-4"
        >
          <ChevronLeft size={16} /> Event Reports
        </button>
        
        <h1 className="text-[40px] font-extrabold text-[#110a3c] tracking-tight mb-6">Attendees</h1>
        
        {/* Tabs */}
        <div className="flex items-center gap-8 border-b border-[#eeeff2] mb-8">
           <button className="text-[14px] font-bold text-[#3659e3] border-b-2 border-[#3659e3] pb-3">Preview</button>
           <button className="text-[14px] font-bold text-[#6f7287] hover:text-[#110a3c] transition-colors pb-3">Exports</button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
           <button className="flex items-center gap-2 border border-[#d2d6df] rounded px-4 py-2 hover:bg-[#f8f7fa] transition-colors">
              <SlidersHorizontal size={16} className="text-[#3659e3]" />
              <span className="text-[13px] font-bold text-[#3659e3]">Filters(1)</span>
           </button>
           <button className="flex items-center gap-2 border border-[#d2d6df] rounded px-4 py-2 hover:bg-[#f8f7fa] transition-colors">
              <span className="text-[13px] font-bold text-[#6f7287]">Export</span>
              <ChevronDown size={14} className="text-[#6f7287]" />
           </button>
        </div>

        <div className="flex items-center gap-2 text-[12px] text-[#6f7287] mb-6">
           <Clock size={14} />
           Last Updated 03/30/2026 03:51:26 pm
        </div>

        {/* Report Container */}
        <div className="border border-[#eeeff2] rounded bg-white min-h-[400px] flex items-center justify-center overflow-hidden">
           {!hasData ? (
             <div className="flex flex-col items-center justify-center text-center p-10">
                {/* Custom SVG taking place of the uploaded picture for simplicity without images */}
                <div className="w-[140px] h-[140px] bg-[#f8f7fa] rounded-full flex items-center justify-center mb-6 relative overflow-hidden">
                   <Users size={64} className="text-[#d1410c] relative z-10" strokeWidth={1.5} />
                   <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-[#ffc107] rounded-full mix-blend-multiply opacity-50 filter blur-sm"></div>
                   <div className="absolute bottom-1/4 right-1/4 w-16 h-16 bg-[#e1bee7] rounded-full mix-blend-multiply opacity-50 filter blur-sm"></div>
                </div>
                <p className="text-[14px] text-[#110a3c] font-medium">Data will appear once you sell your first ticket.</p>
             </div>
           ) : (
             <div className="w-full h-full align-top">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="border-b border-[#eeeff2] bg-[#f8f7fa]">
                         <th className="px-6 py-4 text-[13px] font-bold text-[#6f7287]">Order #</th>
                         <th className="px-6 py-4 text-[13px] font-bold text-[#6f7287]">Name</th>
                         <th className="px-6 py-4 text-[13px] font-bold text-[#6f7287]">Email</th>
                         <th className="px-6 py-4 text-[13px] font-bold text-[#6f7287]">Ticket Type</th>
                         <th className="px-6 py-4 text-[13px] font-bold text-[#6f7287]">Date</th>
                         <th className="px-6 py-4 text-[13px] font-bold text-[#6f7287]">Status</th>
                      </tr>
                   </thead>
                   <tbody>
                      {dummyAttendees.map((att, i) => (
                        <tr key={i} className="border-b border-[#eeeff2] hover:bg-[#f8f7fa] transition-colors">
                           <td className="px-6 py-4 text-[13px] text-[#3659e3] hover:underline cursor-pointer">{att.order}</td>
                           <td className="px-6 py-4 text-[13px] text-[#39364f] font-medium">{att.name}</td>
                           <td className="px-6 py-4 text-[13px] text-[#6f7287]">{att.email}</td>
                           <td className="px-6 py-4 text-[13px] text-[#39364f]">{att.type}</td>
                           <td className="px-6 py-4 text-[13px] text-[#6f7287]">{att.date}</td>
                           <td className="px-6 py-4 text-[13px]">
                             <span className={`inline-flex items-center gap-1.5 ${att.status === 'Completed' ? 'text-[#110a3c]' : 'text-[#6f7287]'}`}>
                               {att.status === 'Completed' && <div className="w-2 h-2 rounded-full bg-[#0f9d58]"></div>}
                               {att.status}
                             </span>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
           )}
        </div>

      </main>
    </div>
  );
};

export default AttendeesReport;
