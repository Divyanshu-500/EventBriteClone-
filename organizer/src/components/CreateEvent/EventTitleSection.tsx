import React, { useState, useRef, useEffect } from 'react';
import { Plus, Zap, Check } from 'lucide-react';

interface EventTitleSectionProps {
  title: string;
  setTitle: (t: string) => void;
  summary: string;
  setSummary: (s: string) => void;
}

export const EventTitleSection: React.FC<EventTitleSectionProps> = ({ title, setTitle, summary, setSummary }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside to collapse
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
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

  const hasData = title.trim().length > 0;

  if (!isExpanded) {
    return (
      <div 
        onClick={() => setIsExpanded(true)}
        className="bg-white border text-left border-[#eeeff2] hover:border-[#d2d6df] transition-all rounded-[12px] mx-auto w-[738px] min-h-[144px] mb-8 cursor-pointer relative group flex justify-between items-center px-10 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      >
        <div className="transition-transform duration-300 group-hover:translate-x-1 pr-12">
          {hasData ? (
            <>
              <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-1 tracking-tight line-clamp-1">{title}</h3>
              <p className="text-[14px] text-[#6f7287] leading-relaxed line-clamp-2">{summary}</p>
            </>
          ) : (
            <>
              <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-1 tracking-tight">Event Title</h3>
              <p className="text-[14px] text-[#6f7287]">A short and sweet sentence about your event.</p>
            </>
          )}
        </div>
        
        {hasData ? (
          <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#18c96f] flex items-center justify-center text-white shadow-md border-2 border-white transition-transform group-hover:scale-110">
             <Check size={20} strokeWidth={4} />
          </div>
        ) : (
          <div className="w-9 h-9 rounded-full hover:bg-[#f8f7fa] flex items-center justify-center text-[#3659e3] shrink-0 border border-transparent hover:border-[#eeeff2]">
             <Plus size={24} strokeWidth={3} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="bg-white border text-left border-[#3659e3] ring-1 ring-[#3659e3] transition-colors rounded-[8px] p-8 mb-8 mx-auto w-[738px]"
    >
      <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-8 tracking-tight">Event Overview</h3>
      
      <div className="mb-8">
        <h4 className="text-[15px] font-bold text-[#1e0a3c] mb-2">Event title</h4>
        <p className="text-[13px] text-[#6f7287] mb-4">
          Be clear and descriptive with a title that tells people what your event is about.
        </p>
        <div className="border border-[#dbdae3] rounded px-3 py-3 focus-within:border-[#3659e3] hover:border-[#6f7287] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all flex flex-col justify-center relative bg-white">
          <label className={`absolute left-2 px-1 bg-white text-[12px] font-medium pointer-events-none transition-all ${title.length > 0 ? '-top-2 text-[#6f7287]' : 'top-3 text-[#6f7287] hidden'}`}>Event title <span className="text-red-500">*</span></label>
          <label className={`absolute left-3 text-[15px] pointer-events-none transition-all ${title.length > 0 ? 'hidden' : 'text-[#6f7287]'}`}>Event title <span className="text-red-500">*</span></label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent placeholder-transparent"
            placeholder="Event title *"
          />
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-[15px] font-bold text-[#1e0a3c] mb-2">Summary</h4>
        <p className="text-[13px] text-[#6f7287] mb-4 leading-relaxed">
          Grab people's attention with a short description about your event. Attendees will see this at the top of your event page. (140 characters max) <a href="#" className="text-[#3659e3] font-bold hover:underline">See examples</a>
        </p>
        <div className="border border-[#dbdae3] rounded px-3 py-3 focus-within:border-[#3659e3] hover:border-[#6f7287] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative bg-white min-h-[100px]">
          <label className={`absolute left-2 px-1 bg-white text-[12px] font-medium pointer-events-none transition-all ${summary.length > 0 ? '-top-2 text-[#6f7287]' : 'top-3 text-[#6f7287] hidden'}`}>Summary <span className="text-red-500">*</span></label>
          <label className={`absolute left-3 text-[15px] pointer-events-none transition-all ${summary.length > 0 ? 'hidden' : 'text-[#6f7287]'}`}>Summary <span className="text-red-500">*</span></label>
          <textarea 
            value={summary}
            onChange={(e) => {
              if (e.target.value.length <= 140) {
                setSummary(e.target.value);
              }
            }}
            className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent resize-none h-[64px]"
          />
        </div>
        <div className="flex justify-end mt-1 text-[12px] text-[#6f7287]">
          {summary.length} / 140
        </div>
      </div>

      <button className="flex items-center gap-2 text-[#3659e3] font-bold text-[14px] hover:underline pt-2">
        <Zap size={16} fill="currentColor" /> Suggest summary
      </button>

    </div>
  );
};
