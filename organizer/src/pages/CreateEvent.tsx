import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, ChevronDown, Calendar, Trash2, ChevronLeft, Clock, User, Edit3, Car, Check, ExternalLink
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import { AgendaSection } from '../components/CreateEvent/AgendaSection';
import { LineupSection } from '../components/CreateEvent/LineupSection';
import { HighlightsModal } from '../components/CreateEvent/HighlightsModal';
import { DateLocationSection } from '../components/CreateEvent/DateLocationSection';
import { OverviewSection } from '../components/CreateEvent/OverviewSection';
import { ImageVideoSection } from '../components/CreateEvent/ImageVideoSection';
import { PreviewSidebar } from '../components/CreateEvent/PreviewSidebar';
import { EventTitleSection } from '../components/CreateEvent/EventTitleSection';
import { CreateTickets } from './CreateTickets';
import { CreatePublish } from './CreatePublish';
import type {
  EventFaq,
  EventHighlights,
  EventLineupItem,
  EventOverviewModule,
  EventWizardData,
  TicketData,
  TicketSection,
} from '../types/eventWizard';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

// Read persisted wizard data once at module load time (synchronous)
function readSaved(): EventWizardData | null {
  try {
    const raw = localStorage.getItem('event_creation_wizard');
    return raw ? JSON.parse(raw) as EventWizardData : null;
  } catch (error) {
    console.error('Failed to load saved event data', error);
    return null;
  }
}

const CreateEvent: React.FC = () => {
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  const [showHighlightsModal, setShowHighlightsModal] = useState(false);
  const [faqs, setFaqs] = useState<EventFaq[]>(() => readSaved()?.faqs ?? []);
  const [isEditingGoodToKnow, setIsEditingGoodToKnow] = useState(false);
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);
  const [isEditingLineup, setIsEditingLineup] = useState(false);
  const [lineupItems, setLineupItems] = useState<EventLineupItem[]>(() =>
    (readSaved()?.lineupItems ?? []).map((item) => ({
      ...item,
      image: item.image?.startsWith('data:') ? item.image : null,
    }))
  );
  
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  // These two are initialised lazily from localStorage — no flash, no race condition
  const [currentStep, setCurrentStep] = useState<'build' | 'tickets' | 'publish'>(() => readSaved()?.currentStep || 'build');
  const [savedBuildDone, setSavedBuildDone] = useState<boolean>(() => readSaved()?.isBuildDone ?? false);
  const [showEditCapacity, setShowEditCapacity] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const statusDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
        setIsStatusDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    setIsSaved(false);
    // Simulate save
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setSavedBuildDone(true);
      if (currentStep === 'build') {
        setCurrentStep('tickets');
      }
      // Optional: hide saved icon after 2s
      setTimeout(() => setIsSaved(false), 2000);
    }, 1500);
  };
  
  const [highlights, setHighlights] = useState<EventHighlights | null>(() => readSaved()?.highlights ?? null);
  const [imageSrc, setImageSrc] = useState<string | null>(() => {
    const savedImage = readSaved()?.imageSrc;
    return savedImage?.startsWith('data:') ? savedImage : null;
  });
  // Lazy-init simple scalar fields from localStorage too
  const [eventTitle, setEventTitle] = useState<string>(() => readSaved()?.eventTitle || '');
  const [eventSummary, setEventSummary] = useState<string>(() => readSaved()?.eventSummary || '');
  const [isAgendaAdded, setIsAgendaAdded] = useState<boolean>(() => readSaved()?.isAgendaAdded ?? false);
  const [isLineupAdded, setIsLineupAdded] = useState<boolean>(() => readSaved()?.isLineupAdded ?? false);
  const [tickets, setTickets] = useState<TicketData[]>(() => readSaved()?.tickets ?? []);
  const [sections, setSections] = useState<TicketSection[]>(() => readSaved()?.sections ?? []);

  // Lifted Section States — also lazy-initialised
  const [eventType, setEventType] = useState<'single' | 'recurring'>(() => readSaved()?.eventType || 'single');
  const [locationType, setLocationType] = useState<'Venue' | 'Online' | 'TBA'>(() => readSaved()?.locationType || 'Venue');
  const [locationValue, setLocationValue] = useState<string>(() => readSaved()?.locationValue || '');
  const [overviewModules, setOverviewModules] = useState<EventOverviewModule[]>(() =>
    (readSaved()?.overviewModules ?? []).map((module) => ({
      ...module,
      url: module.url && (module.url.startsWith('data:') || module.url.startsWith('http')) ? module.url : '',
    }))
  );
  const [startDate, setStartDate] = useState<string>(() => readSaved()?.startDate || '2026-05-01');
  const [startTime, setStartTime] = useState<string>(() => readSaved()?.startTime || '10:00 AM');
  const [endTime, setEndTime] = useState<string>(() => readSaved()?.endTime || '12:00 PM');

  // Publish-page specific States
  const [publishOrganizerName, setPublishOrganizerName] = useState<string>(() => readSaved()?.publishOrganizerName || '');
  const [publishVisibility, setPublishVisibility] = useState<'Public' | 'Private'>(() => readSaved()?.publishVisibility || 'Public');
  const [publishSchedule, setPublishSchedule] = useState<'Publish now' | 'Schedule for later'>(() => readSaved()?.publishSchedule || 'Publish now');
  const [publishCategoryType, setPublishCategoryType] = useState<string>(() => readSaved()?.publishCategoryType || '');
  const [publishCategory, setPublishCategory] = useState<string>(() => readSaved()?.publishCategory || '');
  const [publishSubcategory, setPublishSubcategory] = useState<string>(() => readSaved()?.publishSubcategory || '');
  const [publishTags, setPublishTags] = useState<string[]>(() => readSaved()?.publishTags || []);
  const [refundAllow, setRefundAllow] = useState<boolean>(() => readSaved()?.refundAllow ?? true);
  const [refundDays, setRefundDays] = useState<string>(() => readSaved()?.refundDays || '7');
  const [refundMethod, setRefundMethod] = useState<'Automate refunds' | 'Manual review'>(() => readSaved()?.refundMethod || 'Automate refunds');

  const isBuildDone = savedBuildDone || (
    eventTitle.trim().length > 0 &&
    !!imageSrc &&
    startDate.trim().length > 0 &&
    locationValue.trim().length > 0
  );

  // Persist state — no guard needed since initial values are already loaded
  useEffect(() => {
    const state = {
      eventTitle, eventSummary, imageSrc, faqs, highlights, lineupItems,
      isAgendaAdded, isLineupAdded, isBuildDone, currentStep, tickets, sections,
      eventType, locationType, locationValue, overviewModules,
      startDate, startTime, endTime,
      publishOrganizerName, publishVisibility, publishSchedule, publishCategoryType,
      publishCategory, publishSubcategory, publishTags, refundAllow, refundDays, refundMethod
    };
    localStorage.setItem('event_creation_wizard', JSON.stringify(state));
  }, [
    eventTitle, eventSummary, imageSrc, faqs, highlights, lineupItems,
    isAgendaAdded, isLineupAdded, isBuildDone, currentStep, tickets, sections,
    eventType, locationType, locationValue, overviewModules,
    startDate, startTime, endTime,
    publishOrganizerName, publishVisibility, publishSchedule, publishCategoryType,
    publishCategory, publishSubcategory, publishTags, refundAllow, refundDays, refundMethod
  ]);

  return (
    <div className="bg-[#f8f7fa] min-h-screen" style={{ fontFamily: FONT }}>
      <DashboardNavbar showEventActions={true} />
      <Sidebar />

      {/* Secondary Sidebar for Build Event Steps */}
      <div 
        className="fixed left-[72px] top-[64px] bottom-0 w-[288px] bg-white border-r border-[#eeeff2] flex flex-col pt-6 overflow-y-auto z-[50]"
      >
        <button 
          onClick={() => navigate('/events')} 
          className="flex items-center gap-2 text-[#3659e3] font-bold text-[13px] hover:underline mb-6 px-6 cursor-pointer"
        >
          <ChevronLeft size={16} strokeWidth={2.5} /> Back to events
        </button>

        <div className="px-6 mb-8">
          <div className="border border-[#eeeff2] rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] bg-white">
            <div className="h-[40px] w-full bg-[#fca58f] relative overflow-hidden">
               {/* Red blobs decorative top */}
               <div className="absolute top-0 right-[-10%] w-[100px] h-[60px] bg-[#d1410c] rounded-full filter blur-[2px] opacity-90 transform -rotate-12"></div>
               <div className="absolute top-[-20%] left-[-10%] w-[80px] h-[60px] bg-white rounded-full opacity-30"></div>
            </div>
            <div className="px-5 py-4 text-left">
              <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-2 leading-tight">
                {eventTitle || 'Event Title'}
              </h2>
              <div className="flex items-center gap-2 text-[#39364f] mb-4">
                <Calendar size={14} className="text-[#6f7287]" />
                <span className="text-[11px] font-bold">
                  {startDate ? new Date(startDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'Date TBD'}, {startTime || 'Time TBD'}
                </span>
              </div>
              <div className="flex items-center gap-6 relative">
                <div className="relative" ref={statusDropdownRef}>
                  <button 
                    onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                    type="button"
                    className="flex items-center gap-2 border border-[#3659e3] rounded-[4px] px-3 py-1.5 hover:bg-[#f8f7fa] transition-colors"
                  >
                    <span className="text-[12px] font-bold text-[#3659e3]">Draft</span>
                    <ChevronDown size={14} className={`text-[#3659e3] transition-transform duration-200 ${isStatusDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isStatusDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-[#eeeff2] rounded shadow-lg z-30 py-1 animate-in fade-in slide-in-from-top-1 duration-200">
                      <button 
                        type="button"
                        className="w-full text-left px-4 py-2 text-[13px] text-[#39364f] hover:bg-[#f8f7fa] transition-colors"
                        onClick={() => setIsStatusDropdownOpen(false)}
                      >
                        Publish Now
                      </button>
                      <button 
                        type="button"
                        className="w-full text-left px-4 py-2 text-[13px] text-[#39364f] hover:bg-[#f8f7fa] transition-colors"
                        onClick={() => setIsStatusDropdownOpen(false)}
                      >
                        Schedule Publish
                      </button>
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={() => setShowPreview(true)}
                  className="flex items-center gap-1.5 text-[#3659e3] text-[13px] font-bold hover:underline"
                >
                  Preview <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 text-left">
          <div className="text-[12px] font-bold text-[#6f7287] mb-6">Steps</div>
          
          <div className="flex flex-col gap-1 relative">
            {/* Step lines bg */}
            <div className="absolute left-[7px] top-6 bottom-10 w-[1px] bg-[#eeeff2] z-0"></div>

            {/* Build Step */}
            <div 
              onClick={() => setCurrentStep('build')}
              className={`flex items-start gap-4 relative z-10 p-3 -mx-3 rounded-lg transition-colors cursor-pointer group hover:bg-[#f8f7fa] ${currentStep === 'build' ? 'bg-[#f8f7fa]' : ''}`}
            >
               <div className="mt-1 relative z-10 flex items-center justify-center w-[16px] h-[16px] shrink-0">
                 {isBuildDone && currentStep !== 'build' ? (
                   <div className="w-[16px] h-[16px] rounded-full bg-[#3659e3] flex items-center justify-center shadow-[0_0_0_3px_#fff]">
                     <Check size={10} strokeWidth={4} className="text-white" />
                   </div>
                 ) : currentStep === 'build' ? (
                   <div className="w-[16px] h-[16px] rounded-full border-2 border-[#3659e3] bg-white flex items-center justify-center shadow-[0_0_0_3px_#fff]">
                     <div className="w-[6px] h-[6px] rounded-full bg-[#3659e3]"></div>
                   </div>
                 ) : (
                   <div className="w-[16px] h-[16px] rounded-full border-2 border-[#d2d6df] bg-white shadow-[0_0_0_3px_#fff]"></div>
                 )}
               </div>
               <div className="flex-1">
                  <h4 className={`text-[14px] font-bold ${currentStep === 'build' ? 'text-[#1e0a3c]' : 'text-[#6f7287]'}`}>Build event page</h4>
                  {currentStep === 'build' && (
                    <p className="text-[11px] text-[#6f7287] mt-1 leading-snug">Add all of your event details and let attendees know what to expect</p>
                  )}
               </div>
            </div>

            {/* Tickets Step */}
            <div 
              onClick={() => isBuildDone && setCurrentStep('tickets')}
              className={`flex items-start gap-4 relative z-10 p-3 -mx-3 rounded-lg transition-colors ${isBuildDone ? 'cursor-pointer group hover:bg-[#f8f7fa]' : 'opacity-50 cursor-not-allowed'} ${currentStep === 'tickets' ? 'bg-[#f8f7fa]' : ''}`}
            >
               <div className="mt-1 relative z-10 flex items-center justify-center w-[16px] h-[16px] shrink-0">
                 {tickets.length > 0 && currentStep === 'publish' ? (
                   <div className="w-[16px] h-[16px] rounded-full bg-[#3659e3] flex items-center justify-center shadow-[0_0_0_3px_#fff]">
                     <Check size={10} strokeWidth={4} className="text-white" />
                   </div>
                 ) : currentStep === 'tickets' ? (
                   <div className="w-[16px] h-[16px] rounded-full border-2 border-[#3659e3] bg-white flex items-center justify-center shadow-[0_0_0_3px_#fff]">
                     <div className="w-[6px] h-[6px] rounded-full bg-[#3659e3]"></div>
                   </div>
                 ) : (
                   <div className="w-[16px] h-[16px] rounded-full border-2 border-[#d2d6df] bg-white shadow-[0_0_0_3px_#fff]"></div>
                 )}
               </div>
               <div className="flex-1">
                <h4 className={`text-[14px] font-bold ${currentStep === 'tickets' ? 'text-[#1e0a3c]' : 'text-[#6f7287]'}`}>Add tickets</h4>
                {currentStep === 'tickets' && (
                   <p className="text-[11px] text-[#6f7287] mt-1 leading-snug">Use our suggestions to help sell more tickets or manually create your own</p>
                )}
               </div>
            </div>

            {/* Publish Step */}
            <div 
              onClick={() => (tickets.length > 0 || currentStep === 'publish') && setCurrentStep('publish')}
              className={`flex items-start gap-4 relative z-10 p-3 -mx-3 rounded-lg transition-colors ${(tickets.length > 0 || currentStep === 'publish') ? 'cursor-pointer group hover:bg-[#f8f7fa]' : 'opacity-50 cursor-not-allowed'} ${currentStep === 'publish' ? 'bg-[#f8f7fa]' : ''}`}
            >
               <div className="mt-1 relative z-10 flex items-center justify-center w-[16px] h-[16px] shrink-0">
                 {currentStep === 'publish' ? (
                   <div className="w-[16px] h-[16px] rounded-full border-2 border-[#3659e3] bg-white flex items-center justify-center shadow-[0_0_0_3px_#fff]">
                     <div className="w-[6px] h-[6px] rounded-full bg-[#3659e3]"></div>
                   </div>
                 ) : (
                   <div className="w-[16px] h-[16px] rounded-full border-2 border-[#d2d6df] bg-white shadow-[0_0_0_3px_#fff]"></div>
                 )}
               </div>
               <div className="flex-1">
                <h4 className={`text-[14px] font-bold ${currentStep === 'publish' ? 'text-[#1e0a3c]' : 'text-[#6f7287]'}`}>Publish</h4>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main 
        className="ml-[360px] mt-[64px] min-h-screen relative pb-32 transition-all duration-300" 
        style={{ width: showPreview && currentStep === 'build' ? 'calc(100% - 760px)' : showEditCapacity && currentStep === 'tickets' ? 'calc(100% - 760px)' : 'calc(100% - 360px)' }}
      >
        {currentStep === 'build' ? (
          <div className="max-w-[880px] mx-auto pt-10 px-8">
          {/* 1. Media Area */}
          <ImageVideoSection imageSrc={imageSrc} setImageSrc={setImageSrc} />

          {/* 2. Event Title */}
          <EventTitleSection title={eventTitle} setTitle={setEventTitle} summary={eventSummary} setSummary={setEventSummary} />

          {/* 3. Date & Location (Single Card, side by side cols) */}
          <DateLocationSection 
            eventType={eventType} 
            setEventType={setEventType}
            locationType={locationType}
            setLocationType={setLocationType}
            locationValue={locationValue}
            setLocationValue={setLocationValue}
            startDate={startDate}
            setStartDate={setStartDate}
            startTime={startTime}
            setStartTime={setStartTime}
            endTime={endTime}
            setEndTime={setEndTime}
          />

          {/* 4. Overview */}
          <OverviewSection 
            modules={overviewModules}
            setModules={setOverviewModules}
          />

          {/* 5. Good to know */}
          <div 
            onClick={() => !isEditingGoodToKnow && setIsEditingGoodToKnow(true)}
            className={`bg-white border text-left rounded-xl p-8 mb-8 relative mx-auto w-[738px] transition-all duration-300 ${isEditingGoodToKnow ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#eeeff2] hover:border-[#d2d6df] cursor-pointer shadow-sm'}`}
          >
             {/* Success Checkmark or Add Plus */}
             {!isEditingGoodToKnow && (highlights || faqs.length > 0) ? (
               <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#18c96f] flex items-center justify-center text-white">
                 <Check size={18} strokeWidth={3.5} />
               </div>
             ) : !isEditingGoodToKnow ? (
               <button className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-[#3659e3] hover:bg-[#eeeff2] bg-[#f8f7fa]">
                 <Plus size={24} strokeWidth={2.5} />
               </button>
             ) : null}

             <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-8 tracking-[-0.5px]">Good to know</h3>
             
             {!isEditingGoodToKnow && !highlights && faqs.length === 0 ? (
               <p className="text-[14px] text-[#6f7287] mb-8 leading-relaxed max-w-[95%]">
                 Use this section to feature specific information about your event. Add highlights and frequently asked questions for attendees.
               </p>
             ) : null}

             <h4 className="text-[18px] font-extrabold text-[#1e0a3c] mb-4">Highlights</h4>
             
             {!highlights ? (
               <div className="flex gap-3 mb-10 flex-wrap">
                  <button onClick={(e) => { e.stopPropagation(); setShowHighlightsModal(true); }} className="border border-[#dbdae3] hover:border-[#1e0a3c] rounded-[4px] px-4 py-2 text-[14px] font-medium text-[#39364f] transition-colors flex items-center gap-1"><Plus size={16} /> Add Age info</button>
                  <button onClick={(e) => { e.stopPropagation(); setShowHighlightsModal(true); }} className="border border-[#dbdae3] hover:border-[#1e0a3c] rounded-[4px] px-4 py-2 text-[14px] font-medium text-[#39364f] transition-colors flex items-center gap-1"><Plus size={16} /> Add Door Time</button>
                  <button onClick={(e) => { e.stopPropagation(); setShowHighlightsModal(true); }} className="border border-[#dbdae3] hover:border-[#1e0a3c] rounded-[4px] px-4 py-2 text-[14px] font-medium text-[#39364f] transition-colors flex items-center gap-1"><Plus size={16} /> Add Parking info</button>
               </div>
             ) : (
               <div className="flex items-center gap-6 mb-10 flex-wrap">
                  {highlights.ageRestriction !== 'none' && (
                    <div className="flex items-center gap-2 text-[15px] text-[#39364f] font-medium">
                      <User size={18} className="text-[#6f7287]" />
                      <span>{highlights.specificAge || (highlights.ageRestriction === 'parental' ? 'Parental guidance' : 'Age restriction')}</span>
                    </div>
                  )}
                  {highlights.checkInTime && (
                    <div className="flex items-center gap-2 text-[15px] text-[#39364f] font-medium">
                      <Clock size={18} className="text-[#6f7287]" />
                      <span>Check-in starts {highlights.checkInTime} {highlights.checkInUnit.toLowerCase()} before</span>
                    </div>
                  )}
                  {highlights.parking !== 'none' && (
                    <div className="flex items-center gap-2 text-[15px] text-[#39364f] font-medium">
                      <Car size={18} className="text-[#6f7287]" />
                      <span>{highlights.parking === 'free' ? 'Free parking at venue' : 'Paid parking at venue'}</span>
                    </div>
                  )}
                  {isEditingGoodToKnow && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); setShowHighlightsModal(true); }}
                      className="flex items-center gap-1.5 text-[#3659e3] hover:underline text-[15px] font-bold ml-auto"
                    >
                      <Edit3 size={16} /> Edit highlights
                    </button>
                  )}
               </div>
             )}

             <h4 className="text-[18px] font-extrabold text-[#1e0a3c] mb-4">Frequently asked questions</h4>
             
             {isEditingGoodToKnow ? (
               <>
                 <p className="text-[14px] text-[#6f7287] mb-6">Answer questions your attendees may have about the event, like accessibility and amenities.</p>
                 <div className="flex flex-col gap-4 mb-4">
                    {faqs.map((faq, idx) => (
                      <div key={idx} className="flex gap-4 items-start w-full pr-10 relative group">
                         <div className="flex-1">
                            <div className="border border-[#dbdae3] border-b-0 rounded-t px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative z-10 bg-white">
                              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">Question <span className="text-red-500">*</span></label>
                              <input type="text" value={faq.question} onChange={(e) => { const newFaqs = [...faqs]; newFaqs[idx].question = e.target.value; setFaqs(newFaqs); }} className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" />
                            </div>
                            <div className="border border-[#dbdae3] rounded-b px-3 pt-4 pb-8 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative z-0 bg-white">
                              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">Answer <span className="text-red-500">*</span></label>
                              <textarea value={faq.answer} onChange={(e) => { const newFaqs = [...faqs]; newFaqs[idx].answer = e.target.value; setFaqs(newFaqs); }} rows={2} className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent resize-none"></textarea>
                              <div className="absolute bottom-2 right-3 text-[#6f7287] text-[12px]">{faq.answer.length}/300</div>
                            </div>
                         </div>
                         <button onClick={(e) => { e.stopPropagation(); const newFaqs = faqs.filter((_, i) => i !== idx); setFaqs(newFaqs); }} className="text-[#6f7287] mt-[30px] hover:bg-[#f8f7fa] p-2 rounded -mr-10 opacity-60 hover:opacity-100 transition-opacity">
                            <Trash2 size={20} />
                         </button>
                      </div>
                    ))}
                 </div>
                 
                 <button onClick={(e) => { e.stopPropagation(); setFaqs([...faqs, {question:'', answer:''}])}} className="text-[#3659e3] hover:underline font-bold text-[14px] flex items-center gap-1.5 mt-2">
                   <Plus size={16} strokeWidth={3} /> Add question
                 </button>
                 
                 <div className="flex justify-end mt-8">
                   <button 
                     onClick={(e) => { e.stopPropagation(); setIsEditingGoodToKnow(false); }}
                     className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[14px] px-6 py-2 rounded transition-colors"
                   >
                     Save
                   </button>
                 </div>
               </>
             ) : (
               <div className="flex flex-col gap-2">
                 {faqs.length === 0 && (
                    <p className="text-[14px] text-[#6f7287] mb-2">Answer questions your attendees may have about the event.</p>
                 )}
                 {faqs.map((faq, idx) => (
                   <div key={idx} className="border-b border-[#eeeff2] last:border-0 overflow-hidden">
                     <button 
                       onClick={(e) => { e.stopPropagation(); setExpandedFaqIdx(expandedFaqIdx === idx ? null : idx); }}
                       className="w-full py-4 flex justify-between items-center text-left hover:text-[#3659e3] transition-colors group"
                     >
                       <span className="text-[15px] font-medium text-[#1e0a3c] group-hover:text-[#3659e3]">{faq.question || 'Untitled question'}</span>
                       <ChevronDown size={18} className={`text-[#6f7287] transition-transform duration-200 ${expandedFaqIdx === idx ? 'rotate-180' : ''}`} />
                     </button>
                     {expandedFaqIdx === idx && (
                       <div className="pb-6 animate-in fade-in slide-in-from-top-1 duration-200">
                         <div className="bg-[#f8f7fa] rounded-lg p-5 text-[14px] text-[#39364f] leading-relaxed">
                           {faq.answer || 'No answer provided.'}
                         </div>
                       </div>
                     )}
                   </div>
                 ))}
                 <button 
                    onClick={(e) => { e.stopPropagation(); setIsEditingGoodToKnow(true); setFaqs([...faqs, {question:'', answer:''}]); }}
                    className="text-[#3659e3] hover:underline font-bold text-[15px] flex items-center gap-1.5 mt-4"
                 >
                   <Plus size={16} strokeWidth={3} /> Add question
                 </button>
               </div>
             )}
          </div>

          {/* Render new sections conditionally */}
          {isAgendaAdded && <AgendaSection />}
          {isLineupAdded && (
            <LineupSection 
              items={lineupItems} 
              setItems={setLineupItems} 
              isEditing={isEditingLineup} 
              setIsEditing={setIsEditingLineup} 
              onDelete={() => setIsLineupAdded(false)}
            />
          )}

          {/* 6. Add more sections */}
          {(!isAgendaAdded || !isLineupAdded) && (
            <div className="bg-white border text-left border-[#d2d6df] border-dashed rounded-xl p-8 mb-8 mx-auto w-[738px]">
               <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-4 tracking-[-0.5px]">Add more sections to your event page</h3>
               <p className="text-[15px] font-medium text-[#6f7287] leading-relaxed max-w-[95%] mb-10">
                 Make your event stand out even more. These sections help attendees find information and answer their questions - which means more ticket sales and less time answering messages.
               </p>
  
               <div className="flex flex-col">
                  {!isLineupAdded && (
                    <div className="flex items-center justify-between py-6 border-t border-[#eeeff2]">
                       <div className="flex items-center gap-4">
                          <User size={24} className="text-[#6f7287]" strokeWidth={2} />
                          <div className="flex items-center gap-2">
                            <span className="text-[16px] font-bold text-[#1e0a3c]">Lineup</span>
                            <span className="bg-[#f0f2ff] text-[#3659e3] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#e0e4ff]">New</span>
                          </div>
                       </div>
                       <div className="flex items-center gap-6">
                          <button className="text-[#3659e3] text-[15px] font-bold hover:underline">See examples</button>
                          <button 
                            onClick={() => setIsLineupAdded(true)}
                            className="border-2 border-[#d2d6df] rounded-[4px] px-8 py-2 text-[15px] font-bold text-[#1e0a3c] hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors"
                          >
                            Add
                          </button>
                       </div>
                    </div>
                  )}

                  {!isAgendaAdded && (
                    <div className="flex items-center justify-between py-6 border-t border-[#eeeff2]">
                       <div className="flex items-center gap-4">
                          <Calendar size={24} className="text-[#6f7287]" strokeWidth={2} />
                          <span className="text-[16px] font-bold text-[#1e0a3c]">Agenda</span>
                       </div>
                       <div className="flex items-center gap-6">
                          <button className="text-[#3659e3] text-[15px] font-bold hover:underline">See examples</button>
                          <button 
                            onClick={() => setIsAgendaAdded(true)}
                            className="border-2 border-[#d2d6df] rounded-[4px] px-8 py-2 text-[15px] font-bold text-[#1e0a3c] hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors"
                          >
                            Add
                          </button>
                       </div>
                    </div>
                   )}
                </div>
            </div>
          )}
        </div>
        ) : currentStep === 'tickets' ? (
          <CreateTickets 
            tickets={tickets} 
            setTickets={setTickets}
            sections={sections}
            setSections={setSections}
            onNext={() => setCurrentStep('publish')}
            showEditCapacity={showEditCapacity}
            setShowEditCapacity={setShowEditCapacity}
          />
        ) : (
          <CreatePublish
            eventTitle={eventTitle}
            imageSrc={imageSrc}
            startDate={startDate}
            startTime={startTime}
            endTime={endTime}
            locationValue={locationValue}
            tickets={tickets}
            sections={sections}
            organizerName={publishOrganizerName}
            setOrganizerName={setPublishOrganizerName}
            visibility={publishVisibility}
            setVisibility={setPublishVisibility}
            schedule={publishSchedule}
            setSchedule={setPublishSchedule}
            categoryType={publishCategoryType}
            setCategoryType={setPublishCategoryType}
            category={publishCategory}
            setCategory={setPublishCategory}
            subcategory={publishSubcategory}
            setSubcategory={setPublishSubcategory}
            tags={publishTags}
            setTags={setPublishTags}
            refundAllow={refundAllow}
            setRefundAllow={setRefundAllow}
            refundDays={refundDays}
            setRefundDays={setRefundDays}
            refundMethod={refundMethod}
            setRefundMethod={setRefundMethod}
          />
        )}
    </main>

      {/* Floating Bottom Action Bar */}
      {currentStep === 'build' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#eeeff2] p-4 flex justify-end items-center z-50 h-[72px]">
        <div className="flex items-center gap-4">
          {(isSaving || isSaved) && (
            <div className="w-[44px] h-[44px] bg-[#f8f7fa] border border-[#dbdae3] rounded-md flex items-center justify-center text-[#6f7287]">
              <RotateCw size={24} className={isSaving ? 'animate-spin' : ''} />
            </div>
          )}
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className={`bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold h-[44px] px-8 rounded transition-all shadow-sm flex items-center justify-center ${isSaving ? 'opacity-80 cursor-not-allowed' : ''}`}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
      )}

      {showPreview && currentStep === 'build' && (
        <PreviewSidebar 
          onClose={() => setShowPreview(false)} 
          imageSrc={imageSrc}
          title={eventTitle}
          summary={eventSummary}
        />
      )}

      {showHighlightsModal && (
        <HighlightsModal 
          onClose={() => setShowHighlightsModal(false)} 
          onSave={(data) => setHighlights(data)}
          initialData={highlights}
        />
      )}
    </div>
  );
};

export default CreateEvent;

const RotateCw = ({size, className}: {size: number, className: string}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/><polyline points="21 3 21 9 15 9"/></svg>
);
