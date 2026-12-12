import React, { useState } from 'react';
import { Monitor, Smartphone, MapPin, Calendar, Share2, Heart, ChevronRight, ChevronDown, User } from 'lucide-react';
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

const EventPreviewPage: React.FC = () => {
  const [mode, setMode] = useState<'desktop' | 'phone'>('desktop');
  const [data] = useState<EventWizardData | null>(readSaved);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const title = data?.eventTitle || 'Your Event';
  const summary = data?.eventSummary || '';
  const imageSrc = data?.imageSrc || null;
  const location = data?.locationValue || '';
  const startDate = data?.startDate || '';
  const startTime = data?.startTime || '';
  const endTime = data?.endTime || '';
  const faqs = data?.faqs || [];
  const highlights = data?.highlights
    ? [
        {
          icon: '⏰',
          label: 'Check-in',
          value: `Check-in opens ${data.highlights.checkInTime} ${data.highlights.checkInUnit.toLowerCase()} early`,
        },
        ...(data.highlights.ageRestriction !== 'none'
          ? [{ icon: '🔞', label: 'Age restriction', value: data.highlights.specificAge }]
          : []),
        {
          icon: '🅿️',
          label: 'Parking',
          value: `Parking ${data.highlights.parking}`,
        },
      ]
    : [];
  const lineup = data?.lineupItems || [];
  const tickets = data?.tickets ?? [];

  // Calculate lowest ticket price
  const paidTickets = tickets.filter(t => t.price && t.price !== 'Free' && t.price !== 'Any amount');
  const lowestPrice = paidTickets.length > 0
    ? Math.min(...paidTickets.map(t => parseFloat(t.price.replace('₹', '').replace(',', '') || '0')))
    : null;
  const isFreeEvent = tickets.length > 0 && paidTickets.length === 0;


  return (
    <div className="min-h-screen bg-[#f8f7fa]" style={{ fontFamily: FONT }}>
      {/* Preview Header Bar */}
      <div className="bg-white border-b border-[#eeeff2] px-8 py-4 flex items-center justify-center relative z-50">
        <div className="text-center">
          <h1 className="text-[16px] font-extrabold text-[#1e0a3c]">Event preview</h1>
          <button
            onClick={() => window.close()}
            className="text-[13px] text-[#3659e3] hover:underline font-bold mt-0.5 block mx-auto"
          >
            Close preview
          </button>
        </div>
        {/* Desktop / Phone toggle */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-end gap-1">
          <button
            onClick={() => setMode('desktop')}
            className={`p-2 rounded transition-colors ${mode === 'desktop' ? 'text-[#1e0a3c]' : 'text-[#a9a8b3] hover:text-[#6f7287]'}`}
          >
            <Monitor size={22} />
          </button>
          <button
            onClick={() => setMode('phone')}
            className={`p-2 rounded transition-colors ${mode === 'phone' ? 'text-[#1e0a3c]' : 'text-[#a9a8b3] hover:text-[#6f7287]'}`}
          >
            <Smartphone size={20} />
          </button>
        </div>
      </div>

      {/* Preview Frame */}
      <div className={`${mode === 'phone' ? 'flex justify-center py-8' : ''}`}>
        <div
          className={`${
            mode === 'phone'
              ? 'w-[390px] h-[844px] overflow-y-auto rounded-[40px] border-[8px] border-[#1e0a3c] shadow-2xl bg-white'
              : 'bg-white'
          }`}
        >
          {/* Simulated Eventbrite Navbar */}
          <div className={`bg-white border-b border-[#eeeff2] px-6 py-3 flex items-center gap-6 ${mode === 'phone' ? 'hidden' : ''}`}>
            {/* Logo */}
            <div className="flex items-center gap-1 shrink-0">
              <svg width="120" height="24" viewBox="0 0 120 24" fill="none">
                <text x="0" y="18" fill="#f05537" fontSize="18" fontWeight="900" fontFamily="sans-serif">eventbrite</text>
              </svg>
            </div>
            <div className="flex-1 max-w-xs">
              <div className="flex items-center gap-2 border border-[#d2d6df] rounded-full px-3 py-1.5 text-[13px] text-[#6f7287]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                Search events
              </div>
            </div>
            <div className="flex items-center gap-4 text-[13px] font-bold text-[#39364f] ml-auto">
              <span>Browse Events</span>
              <span className="text-[#f05537]">Create an event</span>
              <span>Organize</span>
              <span>Help</span>
              <div className="flex items-center gap-1.5 text-[#6f7287]">
                <div className="w-7 h-7 rounded-full bg-[#f05537] text-white text-[11px] font-extrabold flex items-center justify-center">A</div>
                <span className="text-[13px]">aadityabasith20@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Edit Event Banner */}
          <div className={`bg-[#fffbf0] border-b border-[#f3e8c4] px-6 py-2.5 text-[13px] text-[#39364f] ${mode === 'phone' ? 'hidden' : ''}`}>
            Need to make some updates?{' '}
            <a href="/manage/events/create" className="text-[#3659e3] font-bold hover:underline">Edit event</a>
          </div>

          {/* Hero Image */}
          <div className={`w-full bg-[#eeeff2] overflow-hidden relative ${mode === 'phone' ? 'h-[200px]' : 'h-[420px]'}`}>
            {imageSrc ? (
              <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-[#a9a8b3] text-[16px] font-bold">No banner image</div>
              </div>
            )}
            {/* Gradient overlay on sides */}
            {mode === 'desktop' && (
              <>
                <div className="absolute inset-y-0 left-0 w-[15%] bg-gradient-to-r from-[#f8f7fa] to-transparent" />
                <div className="absolute inset-y-0 right-0 w-[15%] bg-gradient-to-l from-[#f8f7fa] to-transparent" />
              </>
            )}
          </div>

          {/* Content Area */}
          <div className={`${mode === 'desktop' ? 'max-w-[860px] mx-auto px-8' : 'px-4'}`}>

            {/* Just Added + Action Icons */}
            <div className="flex items-center justify-between mt-5 mb-4">
              <span className="bg-[#eeeff2] text-[#39364f] text-[12px] font-bold px-3 py-1 rounded-full">Just Added</span>
              <div className="flex items-center gap-3">
                <button className="text-[#39364f] hover:text-[#1e0a3c] transition-colors">
                  <Share2 size={20} />
                </button>
                <button className="text-[#39364f] hover:text-[#d1410c] transition-colors">
                  <Heart size={20} />
                </button>
              </div>
            </div>

            {/* Title + Ticket Widget Row */}
            <div className={`${mode === 'desktop' ? 'flex items-start gap-8' : ''} mb-10`}>
              {/* Left: Title, Location, Date */}
              <div className="flex-1 min-w-0">
                <h1 className={`font-extrabold text-[#1e0a3c] tracking-tight mb-3 ${mode === 'phone' ? 'text-[24px]' : 'text-[32px]'}`}>{title}</h1>
                {location && (
                  <div className="flex items-start gap-2 text-[15px] text-[#39364f] mb-2">
                    <MapPin size={16} className="text-[#6f7287] mt-0.5 shrink-0" />
                    <span>{location}</span>
                  </div>
                )}
                {startDate && (
                  <div className="flex items-start gap-2 text-[15px] text-[#39364f]">
                    <Calendar size={16} className="text-[#6f7287] mt-0.5 shrink-0" />
                    <span>{startDate} from {startTime} to {endTime} GMT+5:30</span>
                  </div>
                )}
              </div>

              {/* Right: Ticket Widget — desktop only in its own column */}
              {mode === 'desktop' && (
                <div className="shrink-0 w-[220px] border border-[#eeeff2] rounded-lg p-5 bg-white shadow-sm mt-1">
                  <div className="text-[13px] text-[#6f7287] mb-0.5">
                    {isFreeEvent ? 'Free' : lowestPrice !== null ? `From ₹${lowestPrice.toFixed(2)}` : 'Tickets available'}
                  </div>
                  {startDate && (
                    <div className="text-[12px] text-[#6f7287] mb-4">{startDate} · {startTime} GMT+5:30</div>
                  )}
                  <button className="w-full bg-[#f05537] hover:bg-[#d1410c] text-white font-extrabold text-[14px] py-2.5 rounded transition-colors">
                    Get tickets
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Ticket CTA */}
            {mode === 'phone' && (
              <button className="w-full bg-[#f05537] text-white font-extrabold text-[15px] py-3 rounded mb-10 transition-colors">
                {isFreeEvent ? 'Register' : lowestPrice !== null ? `Get tickets from ₹${lowestPrice.toFixed(2)}` : 'Get tickets'}
              </button>
            )}

            {/* Overview */}
            {summary && (
              <section className="mb-10">
                <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-3">Overview</h2>
                <p className="text-[15px] text-[#39364f] leading-relaxed whitespace-pre-wrap">{summary}</p>
              </section>
            )}

            {/* Lineup */}
            {lineup.length > 0 && (
              <section className="mb-10">
                <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-4">Lineup</h2>
                <div className="flex flex-col gap-2">
                  {lineup.map((person, i) => (
                    <div key={i} className="flex items-center justify-between border border-[#eeeff2] rounded-lg px-4 py-3 hover:bg-[#f8f7fa] transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        {person.image ? (
                          <img src={person.image} alt={person.name} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#eeeff2] flex items-center justify-center">
                            <User size={18} className="text-[#6f7287]" />
                          </div>
                        )}
                        <div>
                          <div className="text-[15px] font-bold text-[#1e0a3c]">{person.name}</div>
                          {person.role && <div className="text-[12px] text-[#6f7287]">{person.role}</div>}
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-[#a9a8b3]" />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Good to know */}
            {highlights.length > 0 && (
              <section className="mb-10">
                <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-4">Good to know</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-[14px] font-extrabold text-[#1e0a3c] mb-3">Highlights</h3>
                    <div className="flex flex-col gap-2">
                      {highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-[14px] text-[#39364f]">
                          <span className="text-[16px]">{h.icon}</span>
                          <span>{h.value || h.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[14px] font-extrabold text-[#1e0a3c] mb-3">Refund Policy</h3>
                    <p className="text-[14px] text-[#39364f]">Refunds up to 7 days before event</p>
                  </div>
                </div>
              </section>
            )}

            {/* Location */}
            {location && (
              <section className="mb-10">
                <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-4">Location</h2>
                <div className={`${mode === 'desktop' ? 'flex gap-6' : ''}`}>
                  <div className="flex-1">
                    <p className="text-[15px] font-bold text-[#1e0a3c] mb-1">{location}</p>
                    <p className="text-[14px] text-[#6f7287] mb-4">India</p>
                    <div className="text-[14px] font-bold text-[#39364f] mb-3">How do you want to get there?</div>
                    <div className="flex flex-col gap-2 text-[14px] text-[#39364f]">
                      {['🚇 Public transport', '🚲 Biking', '🚶 Walking', '🚗 Driving'].map((opt, i) => (
                        <div key={i} className="flex items-center gap-2 cursor-pointer hover:text-[#3659e3]">{opt}</div>
                      ))}
                    </div>
                  </div>
                  {mode === 'desktop' && (
                    <div className="w-[200px] h-[160px] bg-[#e8efe8] rounded-lg overflow-hidden flex items-center justify-center border border-[#d2d6df] shrink-0">
                      <div className="text-center text-[#6f7287]">
                        <MapPin size={24} className="mx-auto mb-1" />
                        <button className="text-[12px] font-bold text-[#1e0a3c] border border-[#d2d6df] bg-white px-3 py-1 rounded">Show map</button>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* FAQs */}
            {faqs.length > 0 && (
              <section className="mb-10">
                <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-4">Frequently asked questions</h2>
                <div className="flex flex-col divide-y divide-[#eeeff2] border border-[#eeeff2] rounded-lg overflow-hidden">
                  {faqs.map((faq, i) => (
                    <div key={i}>
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#f8f7fa] transition-colors"
                      >
                        <span className="text-[15px] font-bold text-[#1e0a3c]">{faq.question}</span>
                        <ChevronDown
                          size={18}
                          className={`text-[#6f7287] transition-transform duration-200 shrink-0 ${expandedFaq === i ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {expandedFaq === i && (
                        <div className="px-5 pb-4 text-[14px] text-[#39364f] leading-relaxed border-t border-[#eeeff2] bg-[#fafafe]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Organized by */}
            <section className="mb-10">
              <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-4">Organized by</h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f05537] to-[#ff8c69] flex items-center justify-center text-white font-extrabold text-[20px]">
                  A
                </div>
                <div className="flex-1">
                  <div className="text-[15px] font-bold text-[#1e0a3c]">aadityabasith20@gmail.com</div>
                  <button className="mt-2 border border-[#d2d6df] text-[#1e0a3c] text-[13px] font-bold px-4 py-1.5 rounded hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors">
                    Contact organizer
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <button className="flex items-center gap-2 text-[14px] text-[#3659e3] font-bold hover:underline">
                  🔖 Save this event
                </button>
              </div>
            </section>

            {/* Related to this event (placeholder) */}
            <section className="mb-16">
              <h2 className="text-[22px] font-extrabold text-[#1e0a3c] mb-4">Related to this event</h2>
              <div className={`grid gap-4 ${mode === 'phone' ? 'grid-cols-1' : 'grid-cols-3'}`}>
                {[1, 2, 3].map(i => (
                  <div key={i} className="border border-[#eeeff2] rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow cursor-pointer">
                    <div className="h-28 bg-gradient-to-br from-[#eeeff2] to-[#d2d6df]" />
                    <div className="p-3">
                      <div className="w-20 h-3 bg-[#eeeff2] rounded mb-2" />
                      <div className="w-32 h-2 bg-[#eeeff2] rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Footer */}
          {mode === 'desktop' && (
            <div className="bg-[#1e0a3c] text-white py-12 px-8">
              <div className="max-w-[860px] mx-auto grid grid-cols-4 gap-8">
                {[
                  { title: 'Use Eventbrite', links: ['Create Events', 'Pricing', 'Eventbrite Mobile App'] },
                  { title: 'Plan Events', links: ['Sell Tickets Online', 'Event Registration', 'Free Events'] },
                  { title: 'Find Events', links: ['Browse Events by Type', 'Find Events by Date', 'Concerts'] },
                  { title: 'Connect With Us', links: ['Report an Issue', 'Help Center', 'Privacy'] },
                ].map(col => (
                  <div key={col.title}>
                    <h4 className="text-[12px] font-extrabold text-white mb-3 uppercase tracking-wide">{col.title}</h4>
                    {col.links.map(link => (
                      <div key={link} className="text-[12px] text-[#a9a8b3] mb-2 hover:text-white cursor-pointer">{link}</div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="max-w-[860px] mx-auto mt-8 pt-6 border-t border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px] text-[#a9a8b3]">
                  <span className="text-white font-bold text-[16px]">eventbrite</span>
                  <span>© 2026 Eventbrite</span>
                </div>
                <div className="text-[11px] text-[#a9a8b3]">Manage Cookie Preferences · Do Not Sell/Share My Personal Information · Privacy</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventPreviewPage;
