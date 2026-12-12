import React, { useState } from 'react';
import { Calendar, Clock, ChevronDown } from 'lucide-react';
import type { TicketData, TicketFormData, TicketKind } from '../../types/eventWizard';

interface AddTicketSidebarProps {
  onClose: () => void;
  onSave: (data: TicketFormData) => void;
  initialType?: TicketKind;
  initialData?: TicketData;
  sections?: { id: string; name: string }[];
  defaultSectionId?: string | null;
}

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

export const AddTicketSidebar: React.FC<AddTicketSidebarProps> = ({ onClose, onSave, initialType = 'Paid', initialData, sections = [], defaultSectionId = null }) => {
  const [ticketType, setTicketType] = useState(initialType);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [isAdvancedExpanded, setIsAdvancedExpanded] = useState(false);
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(defaultSectionId);
  const [isSectionDropdownOpen, setIsSectionDropdownOpen] = useState(false);
  const sectionDropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sectionDropdownRef.current && !sectionDropdownRef.current.contains(e.target as Node)) {
        setIsSectionDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Advanced States
  const [showEndDates, setShowEndDates] = useState(true);
  const [description, setDescription] = useState('');
  const [visibility, setVisibility] = useState('Visible');
  const [minQuantity, setMinQuantity] = useState('1');
  const [maxQuantity, setMaxQuantity] = useState('10');
  const [salesChannel, setSalesChannel] = useState('Online only');
  const [isETicket, setIsETicket] = useState(true);
  const [isWillCall, setIsWillCall] = useState(false);

  React.useEffect(() => {
    if (initialData) {
      setTicketType(initialData.type);
      setName(initialData.name);
      setQuantity(initialData.quantity === 'Unlimited' ? 'Unlimited' : initialData.quantity);
      setPrice(initialData.price === 'Free' || initialData.price === 'Any amount' ? '0.00' : initialData.price.replace('₹', ''));
      if (initialData.advanced) {
        setIsAdvancedExpanded(true);
        setDescription(initialData.advanced.description || '');
        setVisibility(initialData.advanced.visibility || 'Visible');
        setMinQuantity(initialData.advanced.minQuantity || '1');
        setMaxQuantity(initialData.advanced.maxQuantity || '10');
        setSalesChannel(initialData.advanced.salesChannel || 'Online only');
        setIsETicket(initialData.advanced.isETicket ?? true);
        setIsWillCall(initialData.advanced.isWillCall ?? false);
        setShowEndDates(initialData.advanced.showEndDates ?? true);
      }
    } else {
      setTicketType(initialType);
      setSelectedSectionId(defaultSectionId);
      setName('');
      setQuantity('');
      setPrice('');
    }
  }, [initialType, initialData, defaultSectionId]);

  const calculateBuyerTotal = (p: string) => {
    const val = parseFloat(p);
    if (isNaN(val)) return '0.00';
    // Simplified fee calculation to match $30 -> $33.85 ($3.85 fee)
    return (val + 3.85).toFixed(2);
  };

  return (
    <div className="fixed top-[64px] right-0 bottom-0 w-[400px] bg-white border-l border-[#eeeff2] shadow-[-4px_0_24px_rgba(0,0,0,0.06)] z-[60] flex flex-col animate-in slide-in-from-right duration-300" style={{ fontFamily: FONT }}>
      <div className="p-6 flex-1 overflow-y-auto text-left scrollbar-hide">
        <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-6">Add tickets</h2>

        {/* Ticket Type Toggle */}
        <div className="flex border border-[#d2d6df] rounded-md mb-8 overflow-hidden h-[40px]">
          <button 
            onClick={() => setTicketType('Paid')}
            className={`flex-1 text-[14px] font-bold border-r border-[#d2d6df] transition-colors ${ticketType === 'Paid' ? 'bg-[#f0f2ff] text-[#3659e3] ring-2 ring-[#3659e3] z-10' : 'text-[#6f7287] hover:bg-gray-50'}`}
          >
            Paid
          </button>
          <button 
            onClick={() => setTicketType('Free')}
            className={`flex-1 text-[14px] font-bold border-r border-[#d2d6df] transition-colors ${ticketType === 'Free' ? 'bg-[#f0f2ff] text-[#3659e3] ring-2 ring-[#3659e3] z-10' : 'text-[#6f7287] hover:bg-gray-50'}`}
          >
            Free
          </button>
          <button 
            onClick={() => setTicketType('Donation')}
            className={`flex-1 text-[14px] font-bold transition-colors ${ticketType === 'Donation' ? 'bg-[#f0f2ff] text-[#3659e3] ring-2 ring-[#3659e3] z-10' : 'text-[#6f7287] hover:bg-gray-50'}`}
          >
            Donation
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {/* Ticket Name Input */}
          <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative">
            <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium transition-all">Name <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent"
              placeholder=""
            />
            <div className="absolute bottom-2 right-3 text-[#6f7287] text-[11px] font-medium">{name.length}/50</div>
          </div>

          {/* Section Dropdown — only shown when sections exist */}
          {sections.length > 0 && (
            <div className="relative" ref={sectionDropdownRef}>
              <div
                onClick={() => setIsSectionDropdownOpen(!isSectionDropdownOpen)}
                className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] transition-all relative cursor-pointer hover:border-[#6f7287]"
              >
                <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">
                  Section <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-medium text-[#1e0a3c]">
                    {selectedSectionId
                      ? sections.find(s => s.id === selectedSectionId)?.name ?? 'Select section'
                      : 'No section'}
                  </span>
                  <ChevronDown size={16} className={`text-[#6f7287] transition-transform duration-200 ${isSectionDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
              </div>
              {isSectionDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#eeeff2] rounded-md shadow-lg z-50 py-1 animate-in fade-in slide-in-from-top-1 duration-200">
                  <button
                    className={`w-full text-left px-4 py-2.5 text-[14px] transition-colors hover:bg-[#f8f7fa] ${!selectedSectionId ? 'font-bold text-[#3659e3]' : 'text-[#39364f]'}`}
                    onClick={() => { setSelectedSectionId(null); setIsSectionDropdownOpen(false); }}
                  >
                    No section
                  </button>
                  {sections.map(s => (
                    <button
                      key={s.id}
                      className={`w-full text-left px-4 py-2.5 text-[14px] transition-colors hover:bg-[#f8f7fa] ${selectedSectionId === s.id ? 'font-bold text-[#3659e3]' : 'text-[#39364f]'}`}
                      onClick={() => { setSelectedSectionId(s.id); setIsSectionDropdownOpen(false); }}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className={`border border-[#dbdae3] rounded px-3 pt-5 pb-2 transition-all relative ${ticketType === 'Donation' ? 'bg-[#f8f7fa]' : 'focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3]'}`}>
            <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Available quantity <span className="text-red-500">*</span></label>
            <input 
              type={ticketType === 'Donation' ? 'text' : 'number'}
              value={ticketType === 'Donation' ? 'Unlimited' : quantity}
              readOnly={ticketType === 'Donation'}
              onChange={(e) => setQuantity(e.target.value)}
              className={`w-full text-[15px] font-medium outline-none bg-transparent ${ticketType === 'Donation' ? 'text-[#a9a8b3]' : 'text-[#1e0a3c]'}`}
            />
          </div>

          {/* Price Input */}
          <div className={`border border-[#dbdae3] rounded px-3 pt-5 pb-2 transition-all relative ${ticketType !== 'Paid' ? 'bg-[#f8f7fa]' : 'focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3]'}`}>
            <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium font- Founders-Grotesk">Price <span className="text-red-500">*</span></label>
            <div className="flex items-center gap-1.5">
              <span className={`text-[#39364f] text-[15px] font-medium ${ticketType !== 'Paid' ? 'text-[#a9a8b3]' : ''}`}>₹</span>
              <input 
                type="text" 
                value={ticketType === 'Free' ? 'Free' : (ticketType === 'Donation' ? 'Any amount' : price)}
                readOnly={ticketType !== 'Paid'}
                onChange={(e) => setPrice(e.target.value)}
                className={`w-full text-[15px] font-medium outline-none bg-transparent ${ticketType !== 'Paid' ? 'text-[#a9a8b3]' : 'text-[#1e0a3c]'}`}
              />
            </div>
          </div>

          {ticketType === 'Paid' && (
            <div className="flex justify-between items-center -mt-4 text-[12px]">
              <span className="text-[#6f7287]">Buyer total: ₹{calculateBuyerTotal(price)}</span>
              <button className="text-[#3659e3] hover:underline">How fees work</button>
            </div>
          )}

          {(ticketType === 'Paid' || ticketType === 'Donation') && (
            <div className="flex items-start gap-3 py-1">
              <input type="checkbox" id="absorbFees" className="mt-1 w-4 h-4 rounded border-[#d2d6df] text-[#3659e3] cursor-pointer" />
              <label htmlFor="absorbFees" className="text-[14px] text-[#39364f] leading-[20px] cursor-pointer">
                {ticketType === 'Paid' ? 'Absorb fees: Ticketing fees are deducted from your ticket revenue' : 'Absorb fees: Ticketing fees are deducted from your donation amount'}
              </label>
            </div>
          )}

          {/* Sales Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 relative">
              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Sales start <span className="text-red-500">*</span></label>
              <div className="flex items-center gap-2 mt-1">
                <Calendar size={14} className="text-[#6f7287]" />
                <span className="text-[14px] text-[#1e0a3c]">03/30/2026</span>
              </div>
            </div>
            <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 relative">
              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Start time</label>
              <div className="flex items-center gap-2 mt-1">
                <Clock size={14} className="text-[#6f7287]" />
                <span className="text-[14px] text-[#1e0a3c]">12:00 AM</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 relative font- Founders-Grotesk">
              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Sales end <span className="text-red-500">*</span></label>
              <div className="flex items-center gap-2 mt-1">
                <Calendar size={14} className="text-[#6f7287]" />
                <span className="text-[14px] text-[#1e0a3c]">05/01/2027</span>
              </div>
            </div>
            <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 relative">
              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium font- Founders-Grotesk">End time</label>
              <div className="flex items-center gap-2 mt-1">
                <Clock size={14} className="text-[#6f7287]" />
                <span className="text-[14px] text-[#1e0a3c]">10:00 AM</span>
              </div>
            </div>
          </div>

          {/* Advanced Settings */}
          <div className="border-t border-[#eeeff2] pt-4">
            <button 
              onClick={() => setIsAdvancedExpanded(!isAdvancedExpanded)}
              className="w-full flex items-center justify-between py-2 text-[#39364f] hover:text-[#110a3c] transition-colors"
            >
              <span className="text-[15px] font-bold">Advanced settings</span>
              <ChevronDown size={18} className={`text-[#6f7287] transition-transform duration-200 ${isAdvancedExpanded ? 'rotate-180' : ''}`} />
            </button>

            {isAdvancedExpanded && (
              <div className="flex flex-col gap-6 mt-6 pb-4 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="showEndDates" 
                    checked={showEndDates}
                    onChange={(e) => setShowEndDates(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-[#d2d6df] text-[#3659e3] cursor-pointer" 
                  />
                  <label htmlFor="showEndDates" className="text-[14px] text-[#39364f] leading-[20px] cursor-pointer">
                    Show ticket sale end dates and sale status at checkout
                  </label>
                </div>

                <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative">
                  <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Description</label>
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value.slice(0, 2500))}
                    className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent min-h-[80px] resize-none pt-1"
                    placeholder="Tell attendees more about this ticket."
                  />
                  <div className="absolute bottom-2 right-3 text-[#6f7287] text-[11px] font-medium">{description.length}/2500</div>
                </div>

                <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative">
                  <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Visibility</label>
                  <select 
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value)}
                    className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent appearance-none cursor-pointer"
                  >
                    <option>Visible</option>
                    <option>Hidden</option>
                  </select>
                  <div className="absolute right-3 top-[26px] pointer-events-none">
                    <ChevronDown size={16} className="text-[#6f7287]" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[14px] font-bold text-[#1e0a3c]">Tickets per order</label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 relative">
                      <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Min. quantity <span className="text-red-500">*</span></label>
                      <input 
                        type="number" 
                        value={minQuantity}
                        onChange={(e) => setMinQuantity(e.target.value)}
                        className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent"
                      />
                    </div>
                    <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 relative">
                      <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Max. quantity <span className="text-red-500">*</span></label>
                      <input 
                        type="number" 
                        value={maxQuantity}
                        onChange={(e) => setMaxQuantity(e.target.value)}
                        className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative">
                  <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Sales channel</label>
                  <select 
                    value={salesChannel}
                    onChange={(e) => setSalesChannel(e.target.value)}
                    className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent appearance-none cursor-pointer"
                  >
                    <option>Online only</option>
                    <option>Everywhere</option>
                    <option>At the door only</option>
                  </select>
                  <div className="absolute right-3 top-[26px] pointer-events-none">
                    <ChevronDown size={16} className="text-[#6f7287]" />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[14px] font-bold text-[#1e0a3c]">Delivery method</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      id="eTicket" 
                      checked={isETicket}
                      onChange={(e) => setIsETicket(e.target.checked)}
                      className="w-4 h-4 rounded border-[#d2d6df] text-[#3659e3] cursor-pointer" 
                    />
                    <label htmlFor="eTicket" className="text-[14px] text-[#39364f] cursor-pointer">eTicket</label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      id="willCall" 
                      checked={isWillCall}
                      onChange={(e) => setIsWillCall(e.target.checked)}
                      className="w-4 h-4 rounded border-[#d2d6df] text-[#3659e3] cursor-pointer" 
                    />
                    <label htmlFor="willCall" className="text-[14px] text-[#39364f] cursor-pointer">Will call</label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#eeeff2] bg-white flex justify-end gap-3 z-10 h-[72px] items-center">
        <button 
          onClick={onClose}
          className="px-8 py-2.5 rounded border-2 border-[#d2d6df] text-[#1e0a3c] font-bold text-[15px] hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={() => onSave({ name, quantity, price, ticketType, sectionId: selectedSectionId, advanced: { description, visibility, minQuantity, maxQuantity, salesChannel, isETicket, isWillCall } })}
          className="px-10 py-2.5 rounded bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[15px] transition-colors shadow-sm"
        >
          Save
        </button>
      </div>
    </div>
  );
};
