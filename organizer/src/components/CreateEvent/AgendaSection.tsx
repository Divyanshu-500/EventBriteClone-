import React from 'react';
import { Trash2, Clock, UserIcon, Edit2 } from 'lucide-react';

export const AgendaSection: React.FC = () => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const sectionRef = React.useRef<HTMLDivElement>(null);

  // Click outside to collapse
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sectionRef.current && !sectionRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };
    if (isExpanded) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isExpanded]);

  if (!isExpanded) {
    return (
      <div 
        onClick={() => setIsExpanded(true)}
        className="bg-white border text-left border-[#eeeff2] hover:border-[#d2d6df] transition-all duration-300 rounded-[12px] mx-auto w-[738px] min-h-[144px] mb-8 cursor-pointer relative group flex items-center px-10 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      >
        <div className="transition-transform duration-300 group-hover:translate-x-1 pr-12">
          <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-1 tracking-tight">Agenda</h3>
          <p className="text-[14px] text-[#6f7287]">Add an itinerary, schedule, or lineup to your event.</p>
        </div>
        
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-[#eeeff2] flex items-center justify-center text-[#3659e3] shadow-md transition-transform group-hover:scale-110">
           <PlusIcon size={24} strokeWidth={3} />
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={sectionRef}
      className="bg-white border text-left border-[#3659e3] ring-1 ring-[#3659e3] transition-colors rounded-xl p-8 mb-8 relative mx-auto w-[738px]"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-[26px] font-extrabold text-[#110a3c] tracking-tight">Agenda</h3>
        <button className="text-[#d1410c] text-[14px] hover:underline">Delete section</button>
      </div>
      <p className="text-[14px] text-[#6f7287] mb-6 leading-relaxed max-w-[95%]">
        Add an itinerary, schedule, or lineup to your event. You can include a time, a description of what will happen, and who will host or perform during the event. (Ex. Speaker, performer, artist, guide, etc.) If your event has multiple dates, you can add a second agenda.
      </p>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#eeeff2] mb-8">
        <button className="text-[#3659e3] border-b-2 border-[#3659e3] pb-3 text-[14px] font-bold flex items-center gap-2">
          Agenda <MoreVerticalIcon size={14} className="text-[#3659e3] mb-0.5" />
        </button>
        <button className="text-[#6f7287] hover:text-[#1e0a3c] pb-3 text-[14px] font-bold">
          + Add new agenda
        </button>
      </div>

      {/* Form Area */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative mb-6">
            <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">Title <span className="text-red-500">*</span></label>
            <input type="text" className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" />
          </div>

          <div className="flex gap-4 mb-4">
            <div className="flex-1 border border-[#dbdae3] rounded px-3 py-3 hover:border-gray-400 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all flex items-center gap-2 relative">
              <Clock size={16} className="text-[#6f7287]" />
              <input type="text" placeholder="Start time" className="w-full text-[14px] outline-none text-[#1e0a3c]" />
            </div>
            <div className="flex-1 border border-[#dbdae3] rounded px-3 py-3 hover:border-gray-400 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all flex items-center gap-2 relative">
              <Clock size={16} className="text-[#6f7287]" />
              <input type="text" placeholder="End time" className="w-full text-[14px] outline-none text-[#1e0a3c]" />
            </div>
          </div>

          <div className="flex gap-6 mb-8 mt-4">
            <button className="flex items-center gap-2 text-[#39364f] text-[14px] font-medium hover:text-[#1e0a3c]">
               <UserIcon size={16} className="text-[#39364f]" /> Host or Artist
            </button>
            <button className="flex items-center gap-2 text-[#39364f] text-[14px] font-medium hover:text-[#1e0a3c]">
               <Edit2 size={16} className="text-[#39364f]" /> Add description
            </button>
          </div>
        </div>
        
        {/* Delete button column */}
        <div className="pt-2">
          <button className="text-[#6f7287] hover:bg-[#f8f7fa] p-2 rounded transition-colors hidden sm:block">
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <button className="w-full bg-[#f8f7fa] hover:bg-[#eeeff2] text-[#3659e3] font-bold py-3 rounded-[4px] text-[14px] transition-colors mt-2">
        + Add slot
      </button>
    </div>
  );
};

const PlusIcon = ({ size, strokeWidth = 2 }: { size: number; strokeWidth?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
);

const MoreVerticalIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
);
