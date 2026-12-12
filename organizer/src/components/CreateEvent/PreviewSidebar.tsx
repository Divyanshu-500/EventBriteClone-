import React, { useState } from 'react';
import { ChevronRight, Smartphone, MonitorIcon, Share, Heart, User, CalendarDays, MapPin, Search, Plus, Ticket, Clock, X } from 'lucide-react';

interface PreviewSidebarProps {
  onClose: () => void;
  imageSrc?: string | null;
  title?: string;
  summary?: string;
}

export const PreviewSidebar: React.FC<PreviewSidebarProps> = ({ onClose, imageSrc, title, summary }) => {
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');
  const dTitle = title?.trim() ? title : 'Event title';
  const dSummary = summary?.trim() ? summary : 'A short and sweet sentence about your event.';

  return (
    <div className={`fixed top-[64px] bg-white z-[65] flex flex-col shadow-[-4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-300 ease-in-out ${device === 'mobile' ? 'right-0 w-[400px] bottom-[72px] border-l border-[#eeeff2] translate-x-0' : 'inset-0 left-[72px] bottom-0 translate-x-0'}`}>
      
      {/* Header */}
      <div className="h-16 border-b border-[#eeeff2] flex items-center justify-between px-6 shrink-0 bg-white z-10">
        <button onClick={onClose} className="flex items-center gap-2 text-[#1e0a3c] font-bold text-[16px] hover:bg-[#f8f7fa] px-2 py-1 -ml-2 rounded transition-colors">
          <ChevronRight size={20} className="rotate-180" strokeWidth={2.5} /> Preview
        </button>
        <div className="flex items-center gap-2">
           <button 
             onClick={() => setDevice('mobile')}
             className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${device === 'mobile' ? 'bg-[#eeeff2] text-[#3659e3]' : 'text-[#6f7287] hover:bg-[#f8f7fa]'}`}
           >
             <Smartphone size={18} strokeWidth={2} />
           </button>
           <button 
             onClick={() => setDevice('desktop')}
             className={`w-8 h-8 rounded flex items-center justify-center transition-colors ${device === 'desktop' ? 'bg-[#eeeff2] text-[#3659e3]' : 'text-[#6f7287] hover:bg-[#f8f7fa]'}`}
           >
             <MonitorIcon size={18} strokeWidth={2} />
           </button>
           <div className="w-px h-6 bg-[#eeeff2] mx-2"></div>
           <button 
             onClick={onClose}
             className="w-8 h-8 rounded flex items-center justify-center text-[#6f7287] hover:bg-[#f8f7fa] transition-colors"
           >
             <X size={20} strokeWidth={2.5} />
           </button>
        </div>
      </div>

      {/* Content Area */}
      <div className={`flex-1 overflow-y-auto overflow-x-hidden flex justify-center transition-colors ${device === 'mobile' ? 'bg-[#f8f7fa] py-8 pb-32' : 'bg-[#dbdae3] p-0 items-center overflow-hidden'}`}>
        
        {device === 'mobile' ? (
          /* Mobile Device Frame */
          <div className="w-[340px] bg-white rounded-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col relative border-4 border-[#eeeff2] h-fit">
             
             {/* Image */}
             <div className="relative w-full h-[220px] bg-[#f8f7fa] flex items-center justify-center overflow-hidden">
               {imageSrc ? (
                 <img key={imageSrc} src={imageSrc} alt="Event" className="w-full h-full object-cover" />
               ) : (
                 <img src="/assets/upload-1.jpeg" alt="Event Placeholder" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1542314831-c6a4d14effb0?auto=format&fit=crop&q=80&w=800'; }} />
               )}
             </div>

             {/* Content */}
             <div className="px-5 py-4 pb-24 flex-1">
               
               {/* Action icons */}
               <div className="flex justify-end gap-3 mb-2">
                  <button className="w-8 h-8 rounded-full bg-white shadow-sm border border-[#eeeff2] flex items-center justify-center text-[#39364f]">
                    <Share size={14} />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white shadow-sm border border-[#eeeff2] flex items-center justify-center text-[#3659e3]">
                    <Heart size={14} />
                  </button>
               </div>

               <h2 className="text-[24px] font-extrabold text-[#110a3c] tracking-tight mb-4 leading-tight">
                 {dTitle}
               </h2>
               
               {/* Organizer */}
               <div className="flex items-center justify-between mb-6 bg-[#f8f7fa] px-3 py-2.5 rounded-lg border border-[#eeeff2]">
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-[#1e0a3c] flex items-center justify-center text-white text-[12px] font-bold">
                        <User size={16} />
                     </div>
                     <div className="text-[12px]">
                        <span className="text-[#6f7287]">By</span> <span className="font-bold text-[#1e0a3c]">Organizer name</span>
                     </div>
                  </div>
                  <button className="bg-[#eeeff2] hover:bg-[#e4e6ea] text-[#1e0a3c] text-[11px] font-bold px-3 py-1.5 rounded-md transition-colors">
                    Follow
                  </button>
               </div>

               {/* Details */}
               <div className="flex flex-col gap-4 mb-6 text-[13px] text-[#39364f]">
                  <div className="flex items-start gap-3">
                     <CalendarDays size={18} className="shrink-0 text-[#6f7287]" />
                     <div>
                       <div className="font-bold text-[#1e0a3c] mb-0.5">May 1 at 10am to 12pm IST</div>
                     </div>
                  </div>
                  <div className="flex items-start gap-3">
                     <MapPin size={18} className="shrink-0 text-[#6f7287]" />
                     <div>
                       <div className="font-bold text-[#1e0a3c] mb-0.5">Venue</div>
                       <span className="text-[#3659e3] hover:underline cursor-pointer">Show map</span>
                     </div>
                  </div>
               </div>

               {/* Overview */}
               <div className="border-t border-[#eeeff2] pt-6 mb-6">
                  <h3 className="text-[18px] font-extrabold text-[#1e0a3c] mb-3">Overview</h3>
                  <p className="text-[14px] text-[#39364f] mb-4">
                    {dSummary}
                  </p>
                  <div className="text-[13px] text-[#6f7287]">
                    Category: Category, Subcategory
                  </div>
               </div>
               
             </div>

             {/* Mobile Bottom Bar Sticky inside Frame */}
             <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#eeeff2] p-4 flex items-center justify-between shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
                <div>
                   <div className="text-[14px] font-bold text-[#1e0a3c]">From $-</div>
                </div>
                <button className="bg-[#f8f7fa] text-[#a9a8b3] font-bold text-[14px] px-6 py-2 rounded pointer-events-none">
                   Get tickets
                </button>
             </div>
          </div>
        ) : (
          /* Desktop Simulated Frame */
          <div className="w-[1156px] h-[600px] bg-white rounded-[16px] shadow-[0_12px_48px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col shrink-0 relative transition-all">
             {/* Fake Nav Bar */}
             <div className="h-[56px] border-b border-[#eeeff2] px-6 md:px-10 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 text-[#f05537] font-extrabold text-[18px] tracking-tight">
                   eventbrite
                </div>
                <div className="flex items-center flex-1 max-w-[420px] mx-6 h-[36px] bg-[#f8f7fa] rounded-full px-4 border border-[#eeeff2] hidden md:flex">
                   <Search size={16} className="text-[#1e0a3c] mr-2" />
                   <div className="text-[13px] text-[#6f7287] flex-1">Search events</div>
                   <div className="w-px h-5 bg-[#d2d6df] mx-3"></div>
                   <MapPin size={16} className="text-[#1e0a3c] mr-2" />
                   <div className="text-[13px] text-[#6f7287]">City</div>
                   <div className="w-8 h-8 rounded-full bg-[#f05537] text-white flex items-center justify-center -mr-2 ml-3">
                     <Search size={14} />
                   </div>
                </div>
                <div className="flex items-center gap-6 text-[12px] text-[#39364f] font-medium hidden lg:flex">
                   <div className="flex flex-col items-center gap-0.5 cursor-default"><Plus size={16} className="text-[#6f7287]"/> <span className="text-[#1e0a3c]">Create an event</span></div>
                   <div className="flex flex-col items-center gap-0.5 cursor-default"><Heart size={16} className="text-[#6f7287]"/> <span className="text-[#1e0a3c]">Likes</span></div>
                   <div className="flex flex-col items-center gap-0.5 cursor-default"><Ticket size={16} className="text-[#6f7287]"/> <span className="text-[#1e0a3c]">Tickets</span></div>
                   <div className="flex items-center justify-center cursor-default"><User size={20} className="rounded-full bg-[#f8f7fa] p-1.5 text-[#1e0a3c]" /></div>
                </div>
             </div>
             
             {/* Desktop Content Grid */}
             <div className="p-0 flex flex-col w-full h-full overflow-y-auto">
               
               {/* Edge-to-edge Image Header inside modal */}
               <div className="w-full h-[460px] bg-[#f8f7fa] flex items-center justify-center overflow-hidden shrink-0">
                 {imageSrc ? (
                   <img key={imageSrc} src={imageSrc} alt="Event" className="w-full h-full object-cover" />
                 ) : (
                   <img src="/assets/upload-1.jpeg" alt="Event Placeholder" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1542314831-c6a4d14effb0?auto=format&fit=crop&q=80&w=800'; }} />
                 )}
               </div>

               <div className="w-full px-6 md:px-10 lg:px-14 pt-8 pb-16 flex justify-center gap-10 relative">
                 {/* Left Column */}
                 <div className="w-[738px] min-w-0 pr-0 lg:pr-4 shrink-0">
                    <div className="mb-8">
                      <div className="font-bold text-[#1e0a3c] text-[15px] mb-2">May 1</div>
                      <h1 className="text-[32px] font-extrabold text-[#110a3c] leading-tight tracking-tight mb-6">
                        {dTitle}
                      </h1>
                      
                      {/* Organizer Follow Card */}
                      <div className="flex items-center gap-4 bg-[#f8f7fa] p-4 rounded-xl border border-[#eeeff2] mb-10 w-fit pr-6">
                        <div className="w-[44px] h-[44px] rounded-full bg-[#1e0a3c] flex items-center justify-center text-white text-[20px] font-bold">
                           <User size={24} />
                        </div>
                        <div>
                           <div className="text-[13px] text-[#6f7287]">By <span className="font-bold text-[#1e0a3c] text-[15px]">Organizer name</span></div>
                           <div className="text-[13px] text-[#6f7287] mt-0.5">-- followers</div>
                        </div>
                        <button className="ml-8 bg-[#eeeff2] hover:bg-[#e4e6ea] text-[#1e0a3c] text-[13px] font-bold px-4 py-2 rounded transition-colors shadow-sm">
                          Follow
                        </button>
                      </div>

                      <div className="flex flex-col gap-6 text-[16px] text-[#39364f]">
                         <div className="flex items-start gap-5">
                            <CalendarDays size={24} className="shrink-0 text-[#1e0a3c] mt-0.5" />
                            <div>
                               <div className="font-bold text-[#1e0a3c] mb-1">Date and time</div>
                               <div>May 1 at 10am to 12pm IST</div>
                            </div>
                         </div>
                         <div className="flex items-start gap-5">
                            <MapPin size={24} className="shrink-0 text-[#1e0a3c] mt-0.5" />
                            <div>
                               <div className="font-bold text-[#1e0a3c] mb-1">Location</div>
                               <div className="mb-1">Gera's Imperium Rise • Pimpri-Chinchwad, MH</div>
                               <span className="text-[#3659e3] font-medium hover:underline cursor-pointer block mt-1">Show map</span>
                            </div>
                         </div>
                      </div>
                    </div>

                    <div className="mb-8 pt-8 border-t border-[#eeeff2]">
                       <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-4 tracking-tight">Overview</h2>
                       <p className="text-[16px] text-[#39364f] mb-8 leading-[1.6]">
                         {dSummary}
                       </p>
                       <div className="text-[14px] text-[#6f7287]">
                         Tags: <span className="inline-block bg-[#f8f7fa] px-4 py-1.5 rounded-full text-[#39364f] mr-2">Category</span> <span className="inline-block bg-[#f8f7fa] px-4 py-1.5 rounded-full text-[#39364f]">Subcategory</span>
                       </div>
                    </div>

                    <div className="mb-8 pt-8 border-t border-[#eeeff2]">
                       <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-4 tracking-tight">Good to Know</h2>
                       {/* Grid highlights & refund */}
                       <div className="grid grid-cols-2 gap-4">
                          <div className="border border-[#eeeff2] rounded-xl p-6 bg-white shadow-sm hover:border-[#d2d6df] transition-colors cursor-default">
                            <h3 className="font-bold text-[#1e0a3c] mb-4 text-[16px]">Highlights</h3>
                            <div className="flex items-center gap-3 text-[15px] text-[#39364f] mb-3"><Clock size={18} className="text-[#6f7287]"/> 2 hours</div>
                            <div className="flex items-center gap-3 text-[15px] text-[#39364f]"><User size={18} className="text-[#6f7287]"/> In person</div>
                          </div>
                          <div className="border border-[#eeeff2] rounded-xl p-6 bg-white shadow-sm hover:border-[#d2d6df] transition-colors cursor-default">
                            <h3 className="font-bold text-[#1e0a3c] mb-4 text-[16px]">Refund Policy</h3>
                            <div className="text-[15px] text-[#39364f] leading-relaxed">
                              This refund policy card could appear here based on your ticket settings.
                            </div>
                          </div>
                       </div>
                    </div>

                    <div className="mb-8 pt-8 border-t border-[#eeeff2]">
                       <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-4 tracking-tight">Location</h2>
                       <h3 className="font-bold text-[#1e0a3c] text-[18px] mb-1">Gera's Imperium Rise</h3>
                       <div className="text-[15px] text-[#39364f] mb-6">Hinjawadi Phase 2 Road, Pimpri-Chinchwad, MH 411057</div>
                       <div className="w-full h-[300px] bg-[#f8f7fa] rounded-2xl overflow-hidden border border-[#eeeff2]">
                         <img src="https://maps.googleapis.com/maps/api/staticmap?center=Pimpri-Chinchwad,MH&zoom=14&size=960x400&maptype=roadmap&markers=color:blue%7C18.59,73.73&key=YOUR_API_KEY" alt="Map" className="w-full h-full object-cover grayscale opacity-[0.85] mix-blend-multiply" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                       </div>
                    </div>

                    <div className="pt-8 border-t border-[#eeeff2]">
                       <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-4 tracking-tight">Organized by</h2>
                       <div className="bg-[#f8f7fa] border border-[#eeeff2] rounded-2xl p-8 flex items-center justify-between">
                         <div className="flex items-center gap-6">
                           <div className="w-[88px] h-[88px] rounded-full bg-[#1e0a3c] flex items-center justify-center text-white text-[32px] font-bold shadow-sm">
                              <User size={40} />
                           </div>
                           <div>
                             <h3 className="font-extrabold text-[#1e0a3c] text-[20px] mb-3">Organizer name</h3>
                             <div className="flex items-center gap-8 text-[14px] text-[#6f7287]">
                               <div>Followers<br/><span className="text-[#1e0a3c] font-bold text-[16px]">--</span></div>
                               <div>Events<br/><span className="text-[#1e0a3c] font-bold text-[16px]">--</span></div>
                               <div>Hosting<br/><span className="text-[#1e0a3c] font-bold text-[16px]">--</span></div>
                             </div>
                           </div>
                         </div>
                         <div className="flex flex-col lg:flex-row items-center gap-3">
                           <button className="w-full lg:w-auto bg-white border border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c] font-bold text-[15px] px-6 py-2.5 rounded transition-colors shadow-sm">Contact</button>
                           <button className="w-full lg:w-auto bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[15px] px-6 py-2.5 rounded transition-colors shadow-sm">Follow</button>
                         </div>
                       </div>
                    </div>

                 </div>

                 {/* Right Column Sticky Panel (35%) */}
                 <div className="w-[340px] relative shrink-0">
                    <div className="sticky top-6">
                       <div className="flex justify-end gap-3 mb-6">
                          <button className="w-[44px] h-[44px] rounded-full bg-white shadow-sm border border-[#eeeff2] flex items-center justify-center text-[#3659e3] hover:bg-[#f8f7fa] transition-colors">
                            <Share size={20} />
                          </button>
                          <button className="w-[44px] h-[44px] rounded-full bg-white shadow-sm border border-[#eeeff2] flex items-center justify-center text-[#3659e3] hover:bg-[#f8f7fa] transition-colors">
                            <Heart size={20} />
                          </button>
                       </div>
                       
                       <div className="bg-white border border-[#d2d6df] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-6 flex flex-col items-center">
                          <h3 className="text-[18px] font-extrabold text-[#1e0a3c] mb-1 w-full text-left">From $-</h3>
                          <p className="text-[14px] text-[#6f7287] mb-8 w-full text-left leading-relaxed">May 1 • 10am to 12pm IST</p>
                           <button className="w-full bg-[#f8f7fa] text-[#a9a8b3] font-bold text-[14px] py-3 rounded pointer-events-none border border-[#eeeff2]">
                             Get tickets
                           </button>
                       </div>
                    </div>
                 </div>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
