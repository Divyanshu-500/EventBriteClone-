import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Monitor, CalendarCheck, Search, Home, AlertCircle, Plus, Check, ChevronDown } from 'lucide-react';

interface DateLocationProps {
  eventType: 'single' | 'recurring';
  setEventType: (type: 'single' | 'recurring') => void;
  locationType: 'Venue' | 'Online' | 'TBA';
  setLocationType: (type: 'Venue' | 'Online' | 'TBA') => void;
  locationValue: string;
  setLocationValue: (value: string) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  startTime: string;
  setStartTime: (value: string) => void;
  endTime: string;
  setEndTime: (value: string) => void;
}

export const DateLocationSection: React.FC<DateLocationProps> = ({
  eventType, setEventType,
  locationType, setLocationType,
  locationValue, setLocationValue,
  startDate, setStartDate,
  startTime, setStartTime,
  endTime, setEndTime
}) => {
  const [hasError, setHasError] = useState(false);

  const handleLocationBlur = () => {
    if (locationValue.trim() === '') {
      setHasError(true);
    } else {
      setHasError(false);
    }
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Click outside to collapse
  React.useEffect(() => {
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

  const hasData = locationValue.trim().length > 0;

  if (!isExpanded) {
    return (
      <div 
        onClick={() => setIsExpanded(true)}
        className="bg-white border text-left border-[#eeeff2] hover:border-[#d2d6df] transition-all rounded-[12px] mx-auto w-[738px] min-h-[144px] mb-8 cursor-pointer relative group flex justify-between items-start px-10 pt-8 pb-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      >
        <div className="flex gap-12 w-full pr-12">
          {/* Date and Time Column */}
          <div className="flex-1">
             <h4 className="text-[16px] font-bold text-[#1e0a3c] mb-3">Date and time</h4>
             <div className="flex items-center gap-3 text-[#39364f]">
                <Calendar size={18} className="text-[#6f7287] shrink-0" />
                <span className="text-[13px] font-medium leading-relaxed">
                  {hasData ? `${new Date(startDate || '2026-05-01').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} • ${startTime} - ${endTime} IST` : "Add when your event happens"}
                </span>
             </div>
          </div>

          {/* Location Column */}
          <div className="flex-1">
             <h4 className="text-[16px] font-bold text-[#1e0a3c] mb-3">Location</h4>
             <div className="flex items-start gap-3 text-[#39364f]">
                <MapPin size={18} className="text-[#6f7287] shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-[13px] font-bold mb-0.5">{hasData ? locationValue : "Select a location"}</span>
                  {hasData && (
                    <>
                      <span className="text-[12px] text-[#6f7287] leading-tight mb-2">Hinjawadi Phase 2 Road, Pimpri-Chinchwad, MH 411057</span>
                      <button className="flex items-center gap-1 text-[#3659e3] text-[12px] font-bold hover:underline">
                        Show map <ChevronDown size={14} className="mt-0.5" />
                      </button>
                    </>
                  )}
                </div>
             </div>
          </div>
        </div>
        
        {hasData ? (
          <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#18c96f] flex items-center justify-center text-white shadow-md border-2 border-white transition-transform group-hover:scale-110">
             <Check size={20} strokeWidth={4} />
          </div>
        ) : (
          <div className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#f8f7fa] flex items-center justify-center text-[#3659e3] shrink-0 border border-transparent hover:border-[#eeeff2]">
             <Plus size={24} strokeWidth={3} />
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <div 
        ref={containerRef}
        className="bg-white border text-left border-[#3659e3] ring-1 ring-[#3659e3] transition-colors rounded-xl p-8 mb-8 mx-auto w-[738px]"
      >
        <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-8 tracking-tight">Date and location</h3>
        
        <h4 className="text-[15px] font-bold text-[#1e0a3c] mb-4">Type of event</h4>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
           <button 
             onClick={() => setEventType('single')}
             className={`flex-1 border p-4 rounded-lg flex items-start gap-3 transition-colors ${eventType === 'single' ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c]'}`}
           >
              <Calendar size={20} className={eventType === 'single' ? 'text-[#3659e3]' : 'text-[#6f7287]'} />
              <div className="text-left flex-1">
                 <div className="text-[15px] font-bold text-[#1e0a3c]">Single event</div>
                 <div className="text-[13px] text-[#6f7287]">For events that happen once</div>
              </div>
              <div className={`w-5 h-5 rounded-full border-[6px] shrink-0 ${eventType === 'single' ? 'border-[#3659e3] bg-white' : 'border-[#d2d6df] bg-white'}`}></div>
           </button>

           <button 
             onClick={() => setEventType('recurring')}
             className={`flex-1 border p-4 rounded-lg flex items-start gap-3 transition-colors ${eventType === 'recurring' ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c]'}`}
           >
              <CalendarCheck size={20} className={eventType === 'recurring' ? 'text-[#3659e3]' : 'text-[#6f7287]'} />
              <div className="text-left flex-1">
                 <div className="flex items-center gap-2">
                    <div className="text-[15px] font-bold text-[#1e0a3c]">Recurring event</div>
                    <span className="bg-[#e8ecfa] text-[#3659e3] text-[11px] font-bold px-2 py-0.5 rounded-full">New</span>
                 </div>
                 <div className="text-[13px] text-[#6f7287]">For timed entry and multiple days</div>
              </div>
              <div className={`w-5 h-5 rounded-full border ${eventType === 'recurring' ? 'border-[#3659e3] bg-white border-[6px]' : 'border-[#d2d6df] bg-white'}`}></div>
           </button>
        </div>

        {eventType === 'single' ? (
          <>
            <h4 className="text-[15px] font-bold text-[#1e0a3c] mb-4">Date and time</h4>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex-1 border border-[#dbdae3] rounded px-3 py-3 focus-within:border-[#3659e3] hover:border-[#6f7287] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all flex items-center gap-2 relative">
                <label className="absolute -top-2 left-2 px-1 bg-white text-[#6f7287] text-[12px] font-medium pointer-events-none">Date <span className="text-red-500">*</span></label>
                <Calendar size={18} className="text-[#39364f]" />
                <input 
                  type="text" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" 
                />
              </div>
              
              <div className="flex-1 border border-[#dbdae3] rounded px-3 py-3 focus-within:border-[#3659e3] hover:border-[#6f7287] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all flex items-center gap-2 relative">
                <label className="absolute -top-2 left-2 px-1 bg-white text-[#6f7287] text-[12px] font-medium pointer-events-none">Start time</label>
                <Clock size={18} className="text-[#39364f]" />
                <input 
                  type="text" 
                  value={startTime} 
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" 
                />
              </div>
              
              <div className="flex-1 border border-[#dbdae3] rounded px-3 py-3 focus-within:border-[#3659e3] hover:border-[#6f7287] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all flex items-center gap-2 relative">
                <label className="absolute -top-2 left-2 px-1 bg-white text-[#6f7287] text-[12px] font-medium pointer-events-none">End time</label>
                <Clock size={18} className="text-[#39364f]" />
                <input 
                  type="text" 
                  value={endTime} 
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" 
                />
              </div>
            </div>
          </>
        ) : (
          <div className="bg-[#f8f7fa] px-4 py-3 rounded-md flex items-center gap-2 mb-6">
            <Clock size={16} className="text-[#6f7287] shrink-0" />
            <span className="text-[13px] font-bold text-[#39364f]">You'll be able to add dates and times in the next step.</span>
          </div>
        )}

        <button className="text-[#3659e3] font-bold text-[14px] hover:underline mb-1">
          More options
        </button>
        <p className="text-[#6f7287] text-[13px] mb-8">
          GMT+5:30, Display start and end time, English (US)
        </p>

        <h4 className="text-[15px] font-bold text-[#1e0a3c] mb-4">Location</h4>

        <div className="flex gap-2 mb-6 border-b border-[#eeeff2] pb-6">
          <button 
            onClick={() => setLocationType('Venue')}
            className={`px-5 py-2.5 rounded-[4px] text-[14px] font-bold flex items-center gap-2 transition-colors ${locationType === 'Venue' ? 'bg-[#3659e3] text-white' : 'bg-[#f8f7fa] text-[#1e0a3c] hover:bg-[#eeeff2]'}`}
          >
            <MapPin size={18} /> Venue
          </button>
          <button 
            onClick={() => setLocationType('Online')}
            className={`px-5 py-2.5 rounded-[4px] text-[14px] font-bold flex items-center gap-2 transition-colors ${locationType === 'Online' ? 'bg-[#3659e3] text-white' : 'bg-[#f8f7fa] text-[#1e0a3c] hover:bg-[#eeeff2]'}`}
          >
            <Monitor size={18} /> Online event
          </button>
          {eventType === 'single' && (
            <button 
              onClick={() => setLocationType('TBA')}
              className={`px-5 py-2.5 rounded-[4px] text-[14px] font-bold flex items-center gap-2 transition-colors ${locationType === 'TBA' ? 'bg-[#3659e3] text-white' : 'bg-[#f8f7fa] text-[#1e0a3c] hover:bg-[#eeeff2]'}`}
            >
              <CalendarCheck size={18} /> To be announced
            </button>
          )}
        </div>

        {locationType === 'Venue' && (
          <div className="animate-in fade-in duration-200">
            <div className={`border rounded px-3 py-3 focus-within:ring-[1px] transition-all flex items-center gap-3 relative mb-2 ${hasError ? 'border-[#c5162b] focus-within:border-[#c5162b] focus-within:ring-[#c5162b]' : 'border-[#dbdae3] hover:border-[#6f7287] focus-within:border-[#3659e3] focus-within:ring-[#3659e3]'}`}>
              <label className={`absolute -top-2 left-2 px-1 bg-white text-[12px] font-medium pointer-events-none ${hasError ? 'text-[#c5162b]' : 'text-[#6f7287]'}`}>Location <span className="text-red-500">*</span></label>
              <Search size={20} className={hasError ? 'text-[#c5162b]' : 'text-[#39364f]'} />
              <input 
                type="text" 
                value={locationValue}
                onChange={(e) => setLocationValue(e.target.value)}
                onBlur={handleLocationBlur}
                placeholder="Search for a venue or address"
                className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" 
              />
              {hasError && <AlertCircle size={20} className="text-[#c5162b] shrink-0" />}
            </div>
            
            <div className="h-6">
              {hasError && <p className="text-[12px] text-[#c5162b]">Location is required</p>}
            </div>

            <button className="flex items-center gap-2 text-[#39364f] text-[14px] font-bold hover:text-[#1e0a3c] mb-6">
              <Home size={18} /> Add location details
            </button>

            <div className="w-full rounded-xl overflow-hidden mb-6 relative">
              <img 
                src="/assets/map.png" 
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"; }}
                className="w-full h-[280px] block object-cover rounded-md border border-[#eeeff2]" alt="Map Location" 
              />
              <div className="absolute bottom-4 left-4 bg-white/80 px-2 py-0.5 rounded font-bold text-[12px] text-[#6f7287]">Google</div>
              <div className="absolute bottom-4 right-4 text-[#6f7287] text-[11px]">Map data ©2026</div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="text-[#39364f] -mt-6 drop-shadow-md">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
                 </div>
              </div>
            </div>
          </div>
        )}

        {locationType === 'Online' && (
          <div className="animate-in fade-in duration-200 mb-6">
            <p className="text-[14px] text-[#39364f]">
              Online events have unique event pages where you can add links to livestreams and more
            </p>
          </div>
        )}
      </div>
    </>
  );
};
