import React, { useState, useRef } from 'react';
import { Ticket, DollarSign, Heart, ChevronRight, ChevronDown, Equal, MoreVertical, Info, Percent, Gem, Plus, Check } from 'lucide-react';
import { CreateSectionModal } from '../components/CreateEvent/CreateSectionModal';
import { AddTicketSidebar } from '../components/CreateEvent/AddTicketSidebar';
import type { TicketData, TicketFormData, TicketKind, TicketSection } from '../types/eventWizard';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

export const CreateTickets: React.FC<{ 
  tickets: TicketData[]; 
  setTickets: React.Dispatch<React.SetStateAction<TicketData[]>>;
  sections: TicketSection[];
  setSections: React.Dispatch<React.SetStateAction<TicketSection[]>>;
  onNext?: () => void;
  showEditCapacity?: boolean;
  setShowEditCapacity?: (val: boolean) => void;
}> = ({ tickets, setTickets, sections, setSections, onNext, showEditCapacity: showEditCapacityProp, setShowEditCapacity: setShowEditCapacityProp }) => {
  const [showCreateSection, setShowCreateSection] = useState(false);
  const [showAddTicket, setShowAddTicket] = useState(false);
  const [showAddMoreMenu, setShowAddMoreMenu] = useState(false);
  const [_showEditCapacityLocal, _setShowEditCapacityLocal] = useState(false);
  const showEditCapacity = showEditCapacityProp ?? _showEditCapacityLocal;
  const setShowEditCapacity = setShowEditCapacityProp ?? _setShowEditCapacityLocal;
  const [selectedTicketType, setSelectedTicketType] = useState<TicketKind>('Paid');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingTicket, setEditingTicket] = useState<TicketData | null>(null);
  const [activeTab, setActiveTab] = useState('Admission');
  const [totalCapacity, setTotalCapacity] = useState('50');

  // Section local-only UI state (sections data itself lives in parent)
  const [addingTicketToSectionId, setAddingTicketToSectionId] = useState<string | null>(null);
  const [editingSectionNameId, setEditingSectionNameId] = useState<string | null>(null);
  const [editingSectionNameValue, setEditingSectionNameValue] = useState('');
  const sectionNameInputRef = useRef<HTMLInputElement>(null);

  const tabs = ['Admission', 'Add-ons', 'Promotions', 'Holds', 'Settings'];

  // ── Flat ticket handlers ──────────────────────────────────────────────
  const handleDeleteTicket = (id: string) => {
    setTickets(tickets.filter(t => t.id !== id));
    setOpenMenuId(null);
  };

  const handleCopyTicket = (ticket: TicketData) => {
    setTickets([...tickets, { ...ticket, id: crypto.randomUUID(), name: `Copy of ${ticket.name}` }]);
    setOpenMenuId(null);
  };

  const handleEditTicket = (ticket: TicketData) => {
    setEditingTicket(ticket);
    setSelectedTicketType(ticket.type);
    setShowAddTicket(true);
    setOpenMenuId(null);
  };

  const handleSaveTicket = (data: TicketFormData) => {
    const built: TicketData = {
      id: editingTicket?.id ?? crypto.randomUUID(),
      name: data.name || 'General Admission',
      quantity: data.ticketType === 'Donation' ? 'Unlimited' : (data.quantity || '50'),
      price: data.ticketType === 'Free' ? 'Free' : (data.ticketType === 'Donation' ? 'Any amount' : `₹${data.price || '0.00'}`),
      type: data.ticketType,
      status: 'On Sale',
      endsAt: 'May 1, 2026 at 10:00 AM',
      sold: '0',
      sectionId: data.sectionId,
      advanced: data.advanced,
    };
    if (editingTicket) {
      setTickets(tickets.map(t => t.id === editingTicket.id ? built : t));
      setEditingTicket(null);
    } else {
      setTickets([...tickets, built]);
    }
    setShowAddTicket(false);
    setShowAddMoreMenu(false);
  };

  // ── Section handlers ──────────────────────────────────────────────────
  const handleCreateSection = (name: string, capacity: string) => {
    const newSection: TicketSection = {
      id: crypto.randomUUID(),
      name,
      capacity,
      tickets: [],
    };
    setSections(prev => [...prev, newSection]);
    setShowCreateSection(false);
  };

  const handleDeleteSection = (sectionId: string) => {
    setSections(prev => prev.filter(s => s.id !== sectionId));
    setOpenMenuId(null);
  };

  const handleSaveTicketToSection = (sectionId: string, data: TicketFormData) => {
    const built: TicketData = {
      id: crypto.randomUUID(),
      name: data.name || 'General Admission',
      quantity: data.ticketType === 'Donation' ? 'Unlimited' : (data.quantity || '50'),
      price: data.ticketType === 'Free' ? 'Free' : (data.ticketType === 'Donation' ? 'Any amount' : `₹${data.price || '0.00'}`),
      type: data.ticketType,
      status: 'On Sale',
      endsAt: 'May 1, 2026 at 10:00 AM',
      sold: '0',
      sectionId,
      advanced: data.advanced,
    };
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, tickets: [...s.tickets, built] } : s));
    setAddingTicketToSectionId(null);
  };

  const handleDeleteSectionTicket = (sectionId: string, ticketId: string) => {
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, tickets: s.tickets.filter(t => t.id !== ticketId) } : s));
    setOpenMenuId(null);
  };

  // Returns formatted price range string for a section
  const getSectionPriceRange = (section: TicketSection): string => {
    if (section.tickets.length === 0) return '\u2014';
    const prices: number[] = [];
    section.tickets.forEach(t => {
      const num = parseFloat(t.price.replace('\u20b9', '').replace(',', ''));
      if (!isNaN(num)) prices.push(num);
    });
    const hasFree = section.tickets.some(t => t.price === 'Free');
    if (prices.length === 0) return hasFree ? 'Free' : '\u2014';
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const fmt = (n: number) => `\u20b9${n.toFixed(2)}`;
    if (section.tickets.length === 1) return fmt(min);
    return `${fmt(min)}\u2014${fmt(max)}`;
  };

  const startEditSectionName = (section: TicketSection) => {
    setEditingSectionNameId(section.id);
    setEditingSectionNameValue(section.name);
    setTimeout(() => sectionNameInputRef.current?.focus(), 50);
  };

  const commitSectionName = (sectionId: string) => {
    setSections(prev => prev.map(s => s.id === sectionId ? { ...s, name: editingSectionNameValue || s.name } : s));
    setEditingSectionNameId(null);
  };

  // Total sold/capacity across sections
  const totalSectionCapacity = sections.reduce((sum, s) => sum + (parseInt(s.capacity) || 0), 0);
  const totalSectionSold = sections.reduce((sum, s) => sum + s.tickets.reduce((ts) => ts, 0), 0);

  const hasContent = tickets.length > 0 || sections.length > 0;

  // ── Ticket row shared component (used in flat list and inside sections) ──
  const TicketRow = ({ ticket, onEdit, onCopy, onDelete, compact = false }: {
    ticket: TicketData;
    onEdit: () => void;
    onCopy: () => void;
    onDelete: () => void;
    compact?: boolean;
  }) => (
    <div className={`flex items-center ${compact ? 'px-4 py-3' : 'px-4 py-4'} hover:bg-gray-50 transition-colors`}>
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="cursor-grab active:cursor-grabbing shrink-0">
          <Equal size={18} className="text-[#dbdae3]" />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <div className={`${compact ? 'text-[14px]' : 'text-[15px]'} font-extrabold text-[#110a3c] truncate`}>{ticket.name}</div>
          <div className="flex items-center gap-2 text-[12px] text-[#6f7287]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00aa6c] shrink-0" />
            <span className="truncate">{ticket.status} • Ends {ticket.endsAt}</span>
          </div>
        </div>
      </div>
      {/* Fixed-width columns — must match section header and column headers exactly */}
      <div className="flex items-center shrink-0">
        <span className="w-28 text-center text-[13px] text-[#6f7287]">{ticket.sold}/{ticket.quantity}</span>
        <span className="w-28 text-right text-[13px] font-bold text-[#110a3c]">{ticket.price}</span>
        <div className="w-10 flex justify-end relative">
          <button
            onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === ticket.id ? null : ticket.id); }}
            className={`p-1.5 rounded-full transition-colors ${openMenuId === ticket.id ? 'bg-[#f8f7fa] text-[#1e0a3c]' : 'text-[#6f7287] hover:text-[#110a3c] hover:bg-gray-100'}`}
          >
            <MoreVertical size={18} />
          </button>
          {openMenuId === ticket.id && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setOpenMenuId(null)} />
              <div className="absolute right-0 mt-2 w-56 bg-white border border-[#eeeff2] rounded-md shadow-[0_4px_24px_rgba(0,0,0,0.12)] z-40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="w-full text-left px-4 py-3 hover:bg-[#f8f7fa] transition-colors border-b border-[#eeeff2]">
                  <span className="text-[14px] font-bold text-[#1e0a3c]">Edit</span>
                </button>
                <button onClick={(e) => { e.stopPropagation(); onCopy(); }} className="w-full text-left px-4 py-3 hover:bg-[#f8f7fa] transition-colors border-b border-[#eeeff2]">
                  <span className="text-[14px] font-bold text-[#1e0a3c]">Copy</span>
                </button>
                <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="w-full text-left px-4 py-3 hover:bg-[#f8f7fa] transition-colors">
                  <span className="text-[14px] font-bold text-[#d1410c]">Delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  // ── View with content ─────────────────────────────────────────────────
  if (hasContent) {
    return (
      <div className="max-w-[940px] mx-auto pt-12 px-8 text-left pb-32" style={{ fontFamily: FONT }}>
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-[32px] font-extrabold text-[#1e0a3c]">Tickets</h1>
          <div className="relative">
            <button
              onClick={() => setShowAddMoreMenu(!showAddMoreMenu)}
              className="bg-[#d1410c] hover:bg-[#ff500f] text-white px-5 py-2 rounded font-extrabold text-[14px] flex items-center gap-2 transition-colors relative z-20"
            >
              Add more tickets <ChevronDown size={16} />
            </button>
            {showAddMoreMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowAddMoreMenu(false)} />
                <div className="absolute right-0 mt-2 w-64 bg-white border border-[#eeeff2] rounded-md shadow-[0_4px_24px_rgba(0,0,0,0.12)] z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <button onClick={() => { setSelectedTicketType('Paid'); setShowAddTicket(true); setShowAddMoreMenu(false); }} className="w-full flex items-center gap-4 px-4 py-3 hover:bg-[#f8f7fa] transition-colors border-b border-[#eeeff2]">
                    <div className="text-[#3659e3]"><Ticket size={18} /></div>
                    <span className="text-[14px] font-medium text-[#39364f]">Paid</span>
                  </button>
                  <button onClick={() => { setSelectedTicketType('Free'); setShowAddTicket(true); setShowAddMoreMenu(false); }} className="w-full flex items-center gap-4 px-4 py-3 hover:bg-[#f8f7fa] transition-colors border-b border-[#eeeff2]">
                    <div className="text-[#6f36e3]"><DollarSign size={18} /></div>
                    <span className="text-[14px] font-medium text-[#39364f]">Free</span>
                  </button>
                  <button onClick={() => { setSelectedTicketType('Donation'); setShowAddTicket(true); setShowAddMoreMenu(false); }} className="w-full flex items-center gap-4 px-4 py-3 hover:bg-[#f8f7fa] transition-colors border-b border-[#eeeff2]">
                    <div className="text-[#d1410c]"><Heart size={18} /></div>
                    <span className="text-[14px] font-medium text-[#39364f]">Donation</span>
                  </button>
                  <button onClick={() => setShowAddMoreMenu(false)} className="w-full flex items-center gap-4 px-4 py-3 hover:bg-[#f8f7fa] transition-colors">
                    <div className="text-[#00aa6c]"><Percent size={18} /></div>
                    <span className="text-[14px] font-medium text-[#39364f]">Promotion: 2 for 1 Deal</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#eeeff2] mb-10 gap-6">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-[14px] font-bold transition-all relative ${activeTab === tab ? 'text-[#3659e3]' : 'text-[#6f7287] hover:text-[#1e0a3c]'}`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3659e3]" />}
            </button>
          ))}
        </div>

        {activeTab === 'Admission' ? (
          <div className="flex flex-col gap-0">

            {/* Create section button + Column headers row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex-1" />
              <button
                onClick={() => setShowCreateSection(true)}
                className="border border-[#d2d6df] rounded px-4 py-1.5 text-[13px] font-bold text-[#1e0a3c] hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors"
              >
                Create section
              </button>
            </div>

            {/* Column headers — only when there is content */}
            {(sections.length > 0 || tickets.length > 0) && (
              <div className="flex items-center px-4 pb-2">
                <div className="flex-1" />
                {/* These widths MUST match section header row and TicketRow fixed columns */}
                <div className="flex items-center shrink-0 text-[12px] font-bold text-[#6f7287]">
                  <span className="w-28 text-center">Tickets Sold</span>
                  <span className="w-28 text-right">Price</span>
                  <span className="w-10"></span>
                </div>
              </div>
            )}

            {/* Sections */}
            {sections.map(section => (
              <div key={section.id} className="mb-0 animate-in fade-in slide-in-from-top-2 duration-300">
                {/* Section row — single compact bordered row */}
                <div className="flex items-center px-4 py-3 border border-[#eeeff2] rounded-t-md bg-white">
                  <div className="cursor-grab mr-3 text-[#dbdae3]">
                    <Equal size={18} />
                  </div>

                  {/* Editable section name */}
                  <div className="flex-1 flex items-center gap-1.5">
                    {editingSectionNameId === section.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          ref={sectionNameInputRef}
                          value={editingSectionNameValue}
                          onChange={e => setEditingSectionNameValue(e.target.value)}
                          onBlur={() => commitSectionName(section.id)}
                          onKeyDown={e => { if (e.key === 'Enter') commitSectionName(section.id); }}
                          className="text-[15px] font-extrabold text-[#110a3c] border-b border-[#3659e3] outline-none bg-transparent w-40"
                        />
                        <button onClick={() => commitSectionName(section.id)} className="text-[#3659e3]">
                          <Check size={16} />
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => startEditSectionName(section)} className="flex items-center gap-1 group">
                        <span className="text-[15px] font-extrabold text-[#110a3c]">{section.name}</span>
                        <ChevronDown size={15} className="text-[#6f7287]" />
                      </button>
                    )}
                  </div>

                  {/* Fixed-width columns — must match column headers and TicketRow exactly */}
                  <div className="flex items-center shrink-0">
                    <span className="w-28 text-center text-[13px] text-[#39364f]">0 / {section.capacity}</span>
                    <span className="w-28 text-right text-[13px] font-bold text-[#39364f]">{getSectionPriceRange(section)}</span>
                    <div className="w-10 flex justify-end relative">
                      <button
                        onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === `section-${section.id}` ? null : `section-${section.id}`); }}
                        className="p-1.5 rounded-full text-[#6f7287] hover:text-[#110a3c] hover:bg-gray-100 transition-colors"
                      >
                        <MoreVertical size={18} />
                      </button>
                      {openMenuId === `section-${section.id}` && (
                        <>
                          <div className="fixed inset-0 z-30" onClick={() => setOpenMenuId(null)} />
                          <div className="absolute right-0 top-8 w-52 bg-white border border-[#eeeff2] rounded-md shadow-[0_4px_24px_rgba(0,0,0,0.12)] z-40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                            <button onClick={() => { startEditSectionName(section); setOpenMenuId(null); }} className="w-full text-left px-4 py-3 hover:bg-[#f8f7fa] transition-colors border-b border-[#eeeff2]">
                              <span className="text-[14px] font-bold text-[#1e0a3c]">Rename section</span>
                            </button>
                            <button onClick={() => handleDeleteSection(section.id)} className="w-full text-left px-4 py-3 hover:bg-[#f8f7fa] transition-colors">
                              <span className="text-[14px] font-bold text-[#d1410c]">Delete section</span>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tickets inside this section */}
                {section.tickets.map((ticket, idx) => (
                  <div key={ticket.id} className={`border-l border-r border-[#eeeff2] ${idx === section.tickets.length - 1 ? '' : 'border-b border-[#eeeff2]'}`}>
                    <TicketRow
                      ticket={ticket}
                      compact
                      onEdit={() => { setEditingTicket(ticket); setSelectedTicketType(ticket.type); setShowAddTicket(true); }}
                      onCopy={() => {
                        setSections(prev => prev.map(s => s.id === section.id ? {
                          ...s,
                          tickets: [...s.tickets, { ...ticket, id: crypto.randomUUID(), name: `Copy of ${ticket.name}` }]
                        } : s));
                        setOpenMenuId(null);
                      }}
                      onDelete={() => handleDeleteSectionTicket(section.id, ticket.id)}
                    />
                  </div>
                ))}

                {/* + Add Ticket Type — full-width row below section */}
                <div className="border border-t-0 border-[#eeeff2] rounded-b-md bg-white">
                  <button
                    onClick={() => { setAddingTicketToSectionId(section.id); setSelectedTicketType('Paid'); setShowAddTicket(true); }}
                    className="w-full flex items-center justify-center gap-2 py-3 text-[#3659e3] text-[14px] font-bold hover:bg-[#f8f7fa] transition-colors"
                  >
                    <Plus size={14} strokeWidth={3} /> Add Ticket Type
                  </button>
                </div>
              </div>
            ))}

            {/* Flat tickets list */}
            {tickets.length > 0 && (
              <div className="flex flex-col border border-[#eeeff2] rounded-md bg-white overflow-visible mt-4">
                {tickets.map((ticket, index) => (
                  <div key={ticket.id} className={index !== tickets.length - 1 ? 'border-b border-[#eeeff2]' : ''}>
                    <TicketRow
                      ticket={ticket}
                      onEdit={() => handleEditTicket(ticket)}
                      onCopy={() => handleCopyTicket(ticket)}
                      onDelete={() => handleDeleteTicket(ticket.id)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'Add-ons' ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-[124px] h-[124px] rounded-full bg-[#f8f7fa] flex items-center justify-center mb-8 relative">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#eeeff2] animate-[spin_20s_linear_infinite]"></div>
              <div className="relative text-[#3659e3] rotate-[-12deg]">
                <Gem size={56} strokeWidth={1} />
                <div className="absolute -top-2 -right-2">
                  <Plus size={24} strokeWidth={3} className="text-[#d1410c]" />
                </div>
              </div>
            </div>
            <h2 className="text-[24px] font-extrabold text-[#110a3c] mb-3">Anything else?</h2>
            <p className="text-[15px] text-[#6f7287] max-w-[380px] mb-8 leading-relaxed">
              Sell additional items for your event - like parking, merchandise, or campsites. <a href="#" className="text-[#3659e3] font-bold hover:underline">Learn More</a>
            </p>
            <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white px-8 py-2.5 rounded font-extrabold text-[15px] transition-colors shadow-sm">
              Create Add-On
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 font-medium">
            Section coming soon
          </div>
        )}

        {/* Event Capacity Summary */}
        <div className="flex items-center justify-between px-6 py-5 bg-[#f8f7fa] border border-[#eeeff2] rounded-md mt-10 mb-32">
          <div className="flex items-center gap-3">
            <span className="text-[14px] text-[#39364f]">Event capacity</span>
            <Info size={16} className="text-[#6f7287] cursor-help" />
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[14px] text-[#39364f]">
              {totalSectionSold} / {sections.length > 0 ? totalSectionCapacity : totalCapacity}
            </span>
            <button
              onClick={() => setShowEditCapacity(true)}
              className="text-[#3659e3] text-[14px] font-bold hover:underline"
            >
              Edit capacity
            </button>
          </div>
        </div>

        {/* Floating Next Button */}
        <div className="fixed bottom-0 left-[240px] right-0 h-[80px] bg-white border-t border-[#eeeff2] px-8 flex items-center justify-end z-40">
          <button
            onClick={onNext}
            className="bg-[#d1410c] hover:bg-[#ff500f] text-white px-10 py-2.5 rounded font-extrabold text-[15px] transition-colors shadow-sm"
          >
            Next
          </button>
        </div>

        {/* Edit Capacity Sidebar */}
        {showEditCapacity && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="fixed inset-0 z-40" onClick={() => setShowEditCapacity(false)} />
            <div className="bg-white w-[400px] h-full shadow-[-4px_0_24px_rgba(0,0,0,0.12)] z-[101] flex flex-col animate-in slide-in-from-right duration-300 overflow-hidden" style={{ fontFamily: FONT }}>
              <div className="p-8 flex-1 overflow-y-auto pt-16">
                <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-6">Event capacity</h2>
                <p className="text-[14px] text-[#39364f] mb-8 leading-relaxed">
                  Event capacity is the total number of tickets available for sale at your event. When you set an event capacity, your event will sell out as soon as you sell that number of total tickets. You can adjust your event capacity to prevent overselling.
                </p>
                <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative">
                  <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium transition-all">Capacity <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={totalCapacity}
                    onChange={(e) => setTotalCapacity(e.target.value)}
                    className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent"
                    placeholder="Enter capacity"
                  />
                </div>
              </div>
              <div className="p-4 border-t border-[#eeeff2] bg-white flex justify-end gap-3 sticky bottom-0">
                <button onClick={() => setShowEditCapacity(false)} className="px-6 py-2.5 rounded font-extrabold text-[15px] text-[#1e0a3c] hover:bg-gray-50 border border-[#dbdae3] transition-colors">Cancel</button>
                <button onClick={() => setShowEditCapacity(false)} className="px-8 py-2.5 rounded font-extrabold text-[15px] text-white bg-[#d1410c] hover:bg-[#ff500f] transition-colors">Save</button>
              </div>
            </div>
          </div>
        )}

        {/* Create Section Modal */}
        {showCreateSection && (
          <CreateSectionModal
            onClose={() => setShowCreateSection(false)}
            onCreate={handleCreateSection}
          />
        )}

        {showAddTicket && (
          <AddTicketSidebar
            initialType={selectedTicketType}
            initialData={editingTicket || undefined}
            sections={sections.map(s => ({ id: s.id, name: s.name }))}
            defaultSectionId={addingTicketToSectionId}
            onClose={() => { setShowAddTicket(false); setEditingTicket(null); setAddingTicketToSectionId(null); }}
            onSave={(data) => {
              // Use the sectionId from the dropdown (overrides addingTicketToSectionId)
              const targetSectionId = data.sectionId ?? addingTicketToSectionId;
              if (targetSectionId) {
                handleSaveTicketToSection(targetSectionId, data);
              } else {
                handleSaveTicket(data);
              }
            }}
          />
        )}
      </div>
    );
  }

  // ── Empty state view ──────────────────────────────────────────────────
  return (
    <div className="max-w-[880px] mx-auto pt-16 px-8 text-left" style={{ fontFamily: FONT }}>
      <h1 className="text-[48px] font-extrabold text-[#1e0a3c] mb-4 tracking-tight">Create tickets</h1>
      <p className="text-[17px] text-[#39364f] mb-12">Choose a ticket type or build a section with multiple ticket types.</p>

      <div className="flex flex-col gap-6 mb-12">
        <div onClick={() => { setSelectedTicketType('Paid'); setShowAddTicket(true); }} className="w-[566px] bg-white border border-[#eeeff2] hover:border-[#d2d6df] rounded-xl p-6 flex items-center justify-between cursor-pointer transition-all hover:shadow-sm group">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-lg bg-[#f8f7fa] flex items-center justify-center text-[#3659e3]"><Ticket size={24} /></div>
            <div>
              <h3 className="text-[19px] font-extrabold text-[#110a3c]">Paid</h3>
              <p className="text-[14px] text-[#6f7287]">Create a ticket that people have to pay for.</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-[#6f7287] group-hover:text-[#3659e3] transition-colors" />
        </div>

        <div onClick={() => { setSelectedTicketType('Free'); setShowAddTicket(true); }} className="w-[566px] bg-white border border-[#eeeff2] hover:border-[#d2d6df] rounded-xl p-6 flex items-center justify-between cursor-pointer transition-all hover:shadow-sm group">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-lg bg-[#f5f2ff] flex items-center justify-center text-[#6f36e3]"><DollarSign size={24} className="opacity-50" /></div>
            <div>
              <h3 className="text-[19px] font-extrabold text-[#110a3c]">Free</h3>
              <p className="text-[14px] text-[#6f7287]">Create a ticket that no one has to pay for.</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-[#6f7287] group-hover:text-[#3659e3] transition-colors" />
        </div>

        <div onClick={() => { setSelectedTicketType('Donation'); setShowAddTicket(true); }} className="w-[566px] bg-white border border-[#eeeff2] hover:border-[#d2d6df] rounded-xl p-6 flex items-center justify-between cursor-pointer transition-all hover:shadow-sm group">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-lg bg-[#fff1f1] flex items-center justify-center text-[#d1410c]"><Heart size={24} /></div>
            <div>
              <h3 className="text-[19px] font-extrabold text-[#110a3c]">Donation</h3>
              <p className="text-[14px] text-[#6f7287]">Let people pay any amount for their ticket.</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-[#6f7287] group-hover:text-[#3659e3] transition-colors" />
        </div>
      </div>

      <div className="bg-[#f8f7fa] h-px w-full mb-8"></div>

      <p className="text-[14px] text-[#39364f] mb-4 max-w-[600px] leading-relaxed">
        Create a section if you want to sell multiple ticket types that share the same inventory. (ex. Floor, Mezzanine, etc.)
      </p>

      <button
        onClick={() => setShowCreateSection(true)}
        className="border-2 border-[#d2d6df] rounded-[4px] px-8 py-2.5 text-[15px] font-bold text-[#1e0a3c] hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors"
      >
        Create a section
      </button>

      {showCreateSection && (
        <CreateSectionModal
          onClose={() => setShowCreateSection(false)}
          onCreate={handleCreateSection}
        />
      )}

      {showAddTicket && (
        <AddTicketSidebar
          initialType={selectedTicketType}
          initialData={editingTicket || undefined}
          sections={sections.map(s => ({ id: s.id, name: s.name }))}
          defaultSectionId={null}
          onClose={() => { setShowAddTicket(false); setEditingTicket(null); }}
          onSave={(data) => {
            if (data.sectionId) {
              handleSaveTicketToSection(data.sectionId, data);
              // Switch to content view since a section now has content
            } else {
              handleSaveTicket(data);
            }
          }}
        />
      )}
    </div>
  );
};
