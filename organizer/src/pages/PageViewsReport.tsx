import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Calendar, ExternalLink, ChevronDown, Check, Volume2, Info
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

const PageViewsReport: React.FC = () => {
  const navigate = useNavigate();
  const [data] = useState(() => readSaved());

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
          
          <div className="flex items-center justify-between px-8 py-4 hover:bg-[#eeeff2] transition-colors cursor-pointer mt-2">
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
      <main className="ml-[360px] pl-[64px] pr-[120px] pt-12">
        <button 
          onClick={() => navigate('/manage/events/1/dashboard')}
          className="flex items-center gap-1.5 text-[#3659e3] text-[13px] font-bold hover:underline mb-4"
        >
          <ChevronLeft size={16} /> Event Reports
        </button>
        
        <h1 className="text-[40px] font-extrabold text-[#110a3c] tracking-tight mb-2">Traffic and Conversion</h1>
        <div className="text-[13px] text-[#6f7287] mb-8">
          Last updated 7 minutes ago
        </div>

        {/* Info Banner Row */}
        <div className="bg-[#f8f7fa] rounded-lg p-5 mb-8 flex items-center justify-between border border-[#eeeff2]">
          <div className="flex items-start gap-3 flex-1 px-4">
             <Volume2 size={20} className="text-[#f05537] shrink-0 mt-0.5" />
             <p className="text-[13px] text-[#39364f] leading-snug">
               This report categorizes data for marketing created through Eventbrite.
             </p>
          </div>
          <div className="flex-1 px-6 border-l border-[#d2d6df]">
             <p className="text-[13px] text-[#39364f] leading-snug">
               This report is based on last-touch marketing attribution. <a href="#" className="text-[#3659e3] hover:underline">Learn more.</a>
             </p>
          </div>
          <div className="flex-1 px-6 border-l border-[#d2d6df]">
             <p className="text-[13px] text-[#39364f] leading-snug">
               To accurately represent your marketing efforts, all sales are included and refunds are not reflected.
             </p>
          </div>
        </div>

        {/* Four Cards */}
        <div className="grid grid-cols-4 gap-4 mb-10">
          <div className="bg-[#f8f7fa] border-2 border-[#3659e3] rounded-lg p-5 shadow-[0_0_0_2px_rgba(54,89,227,0.1)] relative">
             <div className="flex items-center gap-1.5 text-[#39364f] font-medium text-[13px] mb-2">
               Page Visits 
               <Info size={14} className="text-[#a9a8b3]" />
             </div>
             <div className="text-[32px] font-extrabold text-[#110a3c] leading-none">10</div>
          </div>
          <div className="bg-white border border-[#eeeff2] rounded-lg p-5 hover:border-[#d2d6df] cursor-pointer transition-colors shadow-sm">
             <div className="flex items-center gap-1.5 text-[#6f7287] font-medium text-[13px] mb-2">
               Orders Sold 
               <Info size={14} className="text-[#a9a8b3]" />
             </div>
             <div className="text-[32px] font-extrabold text-[#110a3c] leading-none">0</div>
          </div>
          <div className="bg-white border border-[#eeeff2] rounded-lg p-5 hover:border-[#d2d6df] cursor-pointer transition-colors shadow-sm">
             <div className="flex items-center gap-1.5 text-[#6f7287] font-medium text-[13px] mb-2">
               Tickets Sold 
               <Info size={14} className="text-[#a9a8b3]" />
             </div>
             <div className="text-[32px] font-extrabold text-[#110a3c] leading-none">0</div>
          </div>
          <div className="bg-[#f8f7fa] border border-[#eeeff2] rounded-lg p-5 opacity-80 shadow-sm">
             <div className="flex items-center gap-1.5 text-[#6f7287] font-medium text-[13px] mb-2">
               Conversion Rate 
               <Info size={14} className="text-[#a9a8b3]" />
             </div>
             <div className="text-[32px] font-extrabold text-[#6f7287] leading-none">0%</div>
          </div>
        </div>

        {/* Dynamic Chart Area */}
        <div className="flex gap-10">
          
          {/* Chart SVG wrapper */}
          <div className="flex-1 relative pt-4 pb-12">
             
             {/* Y-axis labels and horizontal grid lines */}
             <div className="absolute top-0 bottom-12 left-0 right-0 flex flex-col justify-between pt-4 pb-8 z-0">
                {[10, 8, 6, 4, 2, 0].map(val => (
                  <div key={val} className="flex items-center w-full h-0 relative">
                    <span className="absolute left-[-24px] top-[-8px] text-[12px] text-[#6f7287] font-medium">{val}-</span>
                    <div className="w-full h-[1px] bg-[#eeeff2]"></div>
                  </div>
                ))}
             </div>

             {/* Line Chart SVG */}
             <svg className="w-full h-[320px] relative z-10 overflow-visible mt-4" viewBox="0 0 800 300" preserveAspectRatio="none">
                {/* 
                  X scale roughly maps dates. 
                  Let's create the spiked orange line which peaks around x=600.
                */}
                
                {/* Blue baseline (Eventbrite Marketplace, etc) */}
                <path d="M 0 300 L 800 300" stroke="#3659e3" strokeWidth="2" fill="none" />
                
                {/* Blue data points */}
                {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600, 640, 680, 720, 760, 800].map(x => (
                   <circle key={`b-${x}`} cx={x} cy="300" r="3" fill="white" stroke="#3659e3" strokeWidth="2" />
                ))}

                {/* Orange line (Creator event links spike) */}
                <path 
                  d="M 520 300 L 560 300 L 600 90 L 640 300 L 680 300" 
                  stroke="#d1410c" strokeWidth="2" fill="none" 
                />
                <circle cx="600" cy="90" r="3" fill="white" stroke="#d1410c" strokeWidth="2" />
                <circle cx="620" cy="195" r="3" fill="white" stroke="#d1410c" strokeWidth="2" />

             </svg>

             {/* X-axis labels */}
             <div className="absolute bottom-0 left-0 right-0 h-6 flex justify-between px-10 text-[12px] text-[#39364f] font-bold">
                <span>3 March</span>
                <span>6 March</span>
                <span>9 March</span>
                <span>12 March</span>
                <span>15 March</span>
                <span>18 March</span>
                <span>21 March</span>
                <span>25 March</span>
                <span>30 March</span>
             </div>

             {/* Date filter dropdown */}
             <div className="absolute -bottom-16 left-0">
               <div className="relative">
                 <div className="absolute -top-2 left-3 bg-white px-1 text-[11px] text-[#6f7287]">Filter by date</div>
                 <button className="flex items-center gap-3 border border-[#d2d6df] rounded px-4 py-2.5 bg-white text-[13px] font-bold text-[#39364f]">
                   <Calendar size={16} className="text-[#39364f]" />
                   Last 30 Days
                   <ChevronDown size={16} />
                 </button>
               </div>
             </div>
          </div>

          {/* Right sidebar legend */}
          <div className="w-[340px] border border-[#eeeff2] bg-white rounded-xl overflow-hidden shadow-sm flex flex-col shrink-0">
             <div className="px-6 py-5 border-b border-[#eeeff2]">
                <h3 className="text-[16px] font-bold text-[#110a3c] mb-1">Pages visits by channel</h3>
                <p className="text-[12px] text-[#6f7287] leading-relaxed">
                  Channel data only reflects Online Sales. At The Door and Manual Sales are excluded.
                </p>
             </div>
             
             <button className="px-6 py-4 flex items-center gap-3 text-[13px] font-bold text-[#39364f] border-b border-[#eeeff2] hover:bg-[#f8f7fa] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                Hide all lines
             </button>

             <div className="flex flex-col">
                <div className="px-6 py-4 flex items-start gap-3 border-b border-[#eeeff2] hover:bg-[#f8f7fa] transition-colors cursor-pointer group">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#a9a8b3] mt-0.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                   <div className="flex-1">
                      <div className="flex items-center justify-between font-bold text-[13px] text-[#110a3c] mb-1">
                        <div className="flex items-center gap-2">
                           <div className="w-2.5 h-2.5 rounded-full bg-[#d1410c]"></div>
                           Creator Event Links <ChevronDown size={14} className="text-[#6f7287]" />
                        </div>
                        <div className="flex gap-2">
                          <span>10</span>
                          <span className="text-[#6f7287] font-normal w-9 text-right">100%</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#6f7287] ml-4">Sharing your event link</p>
                   </div>
                </div>

                <div className="px-6 py-4 flex items-start gap-3 border-b border-[#eeeff2] hover:bg-[#f8f7fa] transition-colors cursor-pointer group">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#a9a8b3] mt-0.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                   <div className="flex-1">
                      <div className="flex items-center justify-between font-bold text-[13px] text-[#110a3c] mb-1">
                        <div className="flex items-center gap-2">
                           <div className="w-2.5 h-2.5 rounded-full bg-[#1e0a3c]"></div>
                           Direct Traffic <ChevronDown size={14} className="text-[#6f7287]" />
                        </div>
                        <div className="flex gap-2">
                          <span>0</span>
                          <span className="text-[#6f7287] font-normal w-9 text-right">0%</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#6f7287] ml-4">Traffic from outside Eventbrite with no known source</p>
                   </div>
                </div>

                <div className="px-6 py-4 flex items-start gap-3 border-b border-[#eeeff2] hover:bg-[#f8f7fa] transition-colors cursor-pointer group">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#a9a8b3] mt-0.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                   <div className="flex-1">
                      <div className="flex items-center justify-between font-bold text-[13px] text-[#110a3c] mb-1">
                        <div className="flex items-center gap-2">
                           <div className="w-2.5 h-2.5 rounded-full bg-[#f48eb1]"></div>
                           Creator Tools <ChevronDown size={14} className="text-[#6f7287]" />
                        </div>
                        <div className="flex gap-2">
                          <span>0</span>
                          <span className="text-[#6f7287] font-normal w-9 text-right">0%</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#6f7287] ml-4">Tools within Eventbrite to help promote your event</p>
                   </div>
                </div>

                <div className="px-6 py-4 flex items-start gap-3 hover:bg-[#f8f7fa] transition-colors cursor-pointer group">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#a9a8b3] mt-0.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                   <div className="flex-1">
                      <div className="flex items-center justify-between font-bold text-[13px] text-[#110a3c] mb-1">
                        <div className="flex items-center gap-2">
                           <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>
                           Eventbrite Marketplace <ChevronDown size={14} className="text-[#6f7287]" />
                        </div>
                        <div className="flex gap-2">
                          <span>0</span>
                          <span className="text-[#6f7287] font-normal w-9 text-right">0%</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#6f7287] ml-4 pb-2">Eventbrite's site, app, and marketing efforts</p>
                   </div>
                </div>
                
                <div className="px-6 py-4 bg-[#f8f7fa] border-t border-[#eeeff2]">
                   <a href="#" className="flex items-center gap-1.5 text-[12px] font-medium text-[#3659e3] hover:underline">
                      <Info size={14} className="text-[#110a3c]" /> 
                      Learn more <span className="text-[#39364f]">about our traffic channels</span>
                   </a>
                </div>
             </div>
          </div>

        </div>

      </main>
    </div>
  );
};

export default PageViewsReport;
