import React, { useState } from 'react';
import { ExternalLink, X, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const SUBCATEGORIES: Record<string, string[]> = {
  "Music": ["Alternative", "Blues & Jazz", "Classical", "Country", "EDM / Electronic", "Folk", "Hip Hop / Rap", "Indie", "Latin", "Metal", "Pop", "R&B", "Reggae", "Rock", "World", "Other"],
  "Business & Professional": ["Startups & Small Business", "Finance", "Environment & Sustainability", "Real Estate", "Sales & Marketing", "Career", "Investment", "Media", "NGOs & Non-profits", "Educators", "Other"],
  "Food & Drink": ["Beer", "Wine", "Food", "Spirits", "Other"],
  "Community & Culture": ["City/Town", "County", "Heritage", "Nationality", "State", "Other"],
  "Performing & Visual Arts": ["Ballet", "Comedy", "Craft", "Dance", "Fine Art", "Jewelry", "Musical", "Painting", "Photography", "Theatre", "Other"],
  "Film, Media & Entertainment": ["Adult", "Anime", "Comedy", "Comics", "Film", "Gaming", "TV", "Other"],
  "Sports & Fitness": ["Baseball", "Basketball", "Boxing", "Cycling", "Exercise/Fitness", "Football", "Golf", "Hockey", "Martial Arts", "Motorsport", "Mountain Biking", "Obstacle", "Rugby", "Running", "Soccer", "Softball", "Swimming", "Tennis", "Track & Field", "Volleyball", "Walking", "Weightlifting", "Wrestling", "Yoga", "Other"],
  "Health & Wellness": ["Medical", "Mental health", "Personal health", "Spa", "Yoga", "Other"],
  "Science & Technology": ["Biotech", "High Tech", "Medicine", "Mobile", "Robotics", "Science", "Social Media", "Other"],
  "Travel & Outdoor": ["Canoeing", "Climbing", "Hiking", "Kayaking", "Rafting", "Travel", "Other"],
  "Charity & Causes": ["Animal Welfare", "Disaster Relief", "Education", "Environment", "Healthcare", "Human Rights", "International Aid", "Poverty", "Other"],
  "Religion & Spirituality": ["Agnosticism", "Atheism", "Buddhism", "Christianity", "Eastern Religion", "Hinduism", "Islam", "Judaism", "Mormonism", "Mysticism and Occult", "New Age", "Other"],
  "Family & Education": ["Alumni", "Baby", "Children & Youth", "Education", "Parents", "Other"],
  "Seasonal & Holiday": ["Channukah", "Christmas", "Easter", "Fall events", "Halloween / Haunted house", "Independence Day", "New Year's Eve", "Spring events", "St Patricks Day", "Summer events", "Thanksgiving", "Valentines Day", "Winter events", "Other"],
  "Government & Politics": ["County/Municipal government", "Democratic Party", "Federal government", "Non-partisan", "Republican Party", "State government", "Other"],
  "Fashion & Beauty": ["Accessories", "Beauty", "Bridal", "Fashion", "Other"],
  "Home & Lifestyle": ["Dating", "Home & Garden", "Pets & Animals", "Other"],
  "Auto, Boat & Air": ["Air", "Auto", "Boat", "Motorcycle/ATV", "Other"],
  "Hobbies & Special Interest": ["Adult", "Anime/Manga", "Books", "DIY", "Drawing & Painting", "Gaming", "Knitting", "Photography", "Other"],
  "School Activities": ["After School Care", "Band", "Cheer", "Choir", "Drama", "Extra Curricular", "Faculty", "Fundraiser", "PTO", "Theatre", "Other"],
  "Other": ["Other"]
};

interface TicketData {
  price: string;
  type: string;
  quantity?: string;
}

interface SectionData {
  tickets: TicketData[];
}

export interface CreatePublishProps {
  // Event Details for Preview Card
  eventTitle: string;
  imageSrc: string | null;
  startDate: string;
  startTime: string;
  endTime: string;
  locationValue: string;
  tickets: TicketData[];
  sections: SectionData[];
  
  // Publish States
  organizerName: string;
  setOrganizerName: (v: string) => void;
  visibility: 'Public' | 'Private';
  setVisibility: (v: 'Public' | 'Private') => void;
  schedule: 'Publish now' | 'Schedule for later';
  setSchedule: (v: 'Publish now' | 'Schedule for later') => void;
  categoryType: string;
  setCategoryType: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  subcategory: string;
  setSubcategory: (v: string) => void;
  tags: string[];
  setTags: React.Dispatch<React.SetStateAction<string[]>>;
  refundAllow: boolean;
  setRefundAllow: (v: boolean) => void;
  refundDays: string;
  setRefundDays: (v: string) => void;
  refundMethod: 'Automate refunds' | 'Manual review';
  setRefundMethod: (v: 'Automate refunds' | 'Manual review') => void;
}

export const CreatePublish: React.FC<CreatePublishProps> = ({
  eventTitle, imageSrc, startDate, startTime, endTime, locationValue, tickets, sections,
  organizerName, setOrganizerName,
  visibility, setVisibility,
  schedule, setSchedule,
  categoryType, setCategoryType,
  category, setCategory,
  subcategory, setSubcategory,
  tags, setTags,
  refundAllow, setRefundAllow,
  refundDays, setRefundDays,
  refundMethod, setRefundMethod
}) => {
  const navigate = useNavigate();
  const [tagInput, setTagInput] = useState('');

  // Calculate pricing range
  const allTickets = [
    ...tickets,
    ...(sections || []).flatMap(s => s.tickets || [])
  ];
  const paidTickets = allTickets.filter(t => t.type === 'Paid' && t.price && t.price !== 'Free' && t.price !== 'Any amount');
  const numericPrices = paidTickets.map(t => parseFloat(t.price.replace(/[^0-9.]/g, '')) || 0);
  
  let priceDisplay = 'Free';
  if (numericPrices.length > 0) {
    const min = Math.min(...numericPrices);
    const max = Math.max(...numericPrices);
    priceDisplay = min === max ? `₹${min.toFixed(2)}` : `₹${min.toFixed(2)}—₹${max.toFixed(2)}`;
  } else if (allTickets.length > 0 && paidTickets.length === 0) {
    priceDisplay = 'Free';
  } else if (allTickets.length === 0) {
    priceDisplay = 'No tickets added';
  }

  // Calculate total capacity
  const totalCapacity = allTickets.reduce((sum, t) => sum + (parseInt(t.quantity || '0', 10) || 0), 0);

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = tagInput.trim();
      if (val && tags.length < 10 && !tags.includes(val)) {
        setTags(prev => [...prev, val]);
        setTagInput('');
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(prev => prev.filter(t => t !== tagToRemove));
  };

  return (
    <div className="pb-24 pt-10" style={{ fontFamily: FONT }}>
      

      <div className="max-w-[1000px] mx-auto px-8">
        <h1 className="text-[28px] font-extrabold text-[#110a3c] mb-2 tracking-tight">Your event is almost ready to publish</h1>
        <p className="text-[16px] text-[#39364f] mb-8">Review your settings and let everyone find your event.</p>

        <div className="grid grid-cols-[1fr_1.1fr] gap-x-12 mb-16">
          {/* Left Column */}
          <div className="flex flex-col gap-10">
            
            {/* Event Preview Card */}
            <div className="border border-[#eeeff2] rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] bg-white transform transition duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
              <div className="h-[200px] bg-[#eeeff2] relative">
                {imageSrc ? (
                  <img src={imageSrc} alt="Event Cover" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#a9a8b3] font-bold">No image added</div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-[20px] font-extrabold text-[#110a3c] tracking-tight mb-2 truncate">{eventTitle || 'Untitled Event'}</h3>
                <div className="text-[14px] text-[#39364f] mb-2">
                  {startDate ? `Friday, May 1 · ${startTime} - ${endTime} IST` : 'Date TBD'}
                </div>
                <div className="text-[14px] text-[#6f7287] mb-5 truncate">
                  {locationValue || 'Location TBD'}
                </div>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex gap-4 text-[14px] font-bold text-[#39364f]">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[16px]">🎟️</span> {priceDisplay}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[16px]">👤</span> {totalCapacity > 0 ? totalCapacity : '0'}
                    </div>
                  </div>
                  <button onClick={() => window.open('/events/preview', '_blank')} className="text-[#3659e3] font-bold text-[14px] flex items-center gap-1 hover:underline">
                    Preview <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Organized by */}
            <div>
              <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-4">Organized by</h3>
              <div className="flex flex-col gap-2">
                <div className="relative">
                  <input 
                    type="text" 
                    value={organizerName}
                    onChange={(e) => setOrganizerName(e.target.value)}
                    className="w-full h-12 border border-[#d2d6df] rounded-lg px-4 text-[14px] text-[#110a3c] outline-none focus:border-[#3659e3]"
                    placeholder=" "
                  />
                  <label className={`absolute left-4 transition-all duration-200 pointer-events-none text-[#6f7287] ${organizerName ? 'top-1.5 text-[11px]' : 'top-3.5 text-[14px]'}`}>
                    Organizer
                  </label>
                </div>
                <p className="text-[12px] text-[#6f7287] leading-relaxed">
                  Adding a name will create an organizer profile after publishing, and this event will appear on the organizer's profile page.
                </p>
                <button className="text-[14px] font-bold text-[#3659e3] text-left hover:underline mt-1">View organizer info</button>
              </div>
            </div>

            {/* Is your event public or private? */}
            <div>
              <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-4">Is your event public or private?</h3>
              <div className="flex flex-col gap-4">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                    {visibility === 'Public' && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
                  </div>
                  <input type="radio" className="hidden" checked={visibility === 'Public'} onChange={() => setVisibility('Public')} />
                  <div>
                    <div className="text-[14px] font-bold text-[#1e0a3c] mb-0.5">Public</div>
                    <div className="text-[13px] text-[#6f7287]">Shared on Eventbrite and search engines</div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                    {visibility === 'Private' && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
                  </div>
                  <input type="radio" className="hidden" checked={visibility === 'Private'} onChange={() => setVisibility('Private')} />
                  <div>
                    <div className="text-[14px] font-bold text-[#1e0a3c] mb-0.5">Private</div>
                    <div className="text-[13px] text-[#6f7287]">Shared only with a select audience</div>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-10 pt-2 bg-[#f8f7fa] -mx-4 px-4 pb-8 rounded-xl border border-transparent">
            {/* The right column in eventbrite has a light grey background wrapping this content area sometimes, or it's transparent. Let's make it styled slightly differently or just transparent based on screenshot, wait, screenshot right column has gray bg */}
            
            {/* Event type and category */}
            <div>
              <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-2">Event type and category</h3>
              <p className="text-[13px] text-[#6f7287] mb-4">Your type and category help your event appear in more searches.</p>
              
              <div className="flex flex-col gap-3">
                <div className="relative">
                  <select 
                    value={categoryType}
                    onChange={(e) => setCategoryType(e.target.value)}
                    className="w-full h-12 appearance-none bg-white border border-[#d2d6df] rounded-lg px-4 text-[14px] text-[#110a3c] outline-none hover:border-[#a9a8b3] focus:border-[#3659e3] focus:shadow-[0_0_0_2px_rgba(54,89,227,0.2)]"
                  >
                    <option value="" disabled hidden>Type</option>
                    <option value="Conference">Conference</option>
                    <option value="Seminar or Talk">Seminar or Talk</option>
                    <option value="Tradeshow, Consumer Show, or Expo">Tradeshow, Consumer Show, or Expo</option>
                    <option value="Convention">Convention</option>
                    <option value="Festival or Fair">Festival or Fair</option>
                    <option value="Concert or Performance">Concert or Performance</option>
                    <option value="Screening">Screening</option>
                    <option value="Dinner or Gala">Dinner or Gala</option>
                    <option value="Class, Training, or Workshop">Class, Training, or Workshop</option>
                    <option value="Meeting or Networking Event">Meeting or Networking Event</option>
                    <option value="Party or Social Gathering">Party or Social Gathering</option>
                    <option value="Rally">Rally</option>
                    <option value="Tournament">Tournament</option>
                    <option value="Game or Competition">Game or Competition</option>
                    <option value="Race or Endurance Event">Race or Endurance Event</option>
                    <option value="Tour">Tour</option>
                    <option value="Attraction">Attraction</option>
                    <option value="Camp, Trip, or Retreat">Camp, Trip, or Retreat</option>
                    <option value="Appearance or Signing">Appearance or Signing</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#6f7287]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-12 appearance-none bg-white border border-[#d2d6df] rounded-lg px-4 text-[14px] text-[#110a3c] outline-none hover:border-[#a9a8b3] focus:border-[#3659e3] focus:shadow-[0_0_0_2px_rgba(54,89,227,0.2)]"
                    >
                      <option value="" disabled hidden>Category</option>
                      <option value="Music">Music</option>
                      <option value="Business & Professional">Business & Professional</option>
                      <option value="Food & Drink">Food & Drink</option>
                      <option value="Community & Culture">Community & Culture</option>
                      <option value="Performing & Visual Arts">Performing & Visual Arts</option>
                      <option value="Film, Media & Entertainment">Film, Media & Entertainment</option>
                      <option value="Sports & Fitness">Sports & Fitness</option>
                      <option value="Health & Wellness">Health & Wellness</option>
                      <option value="Science & Technology">Science & Technology</option>
                      <option value="Travel & Outdoor">Travel & Outdoor</option>
                      <option value="Charity & Causes">Charity & Causes</option>
                      <option value="Religion & Spirituality">Religion & Spirituality</option>
                      <option value="Family & Education">Family & Education</option>
                      <option value="Seasonal & Holiday">Seasonal & Holiday</option>
                      <option value="Government & Politics">Government & Politics</option>
                      <option value="Fashion & Beauty">Fashion & Beauty</option>
                      <option value="Home & Lifestyle">Home & Lifestyle</option>
                      <option value="Auto, Boat & Air">Auto, Boat & Air</option>
                      <option value="Hobbies & Special Interest">Hobbies & Special Interest</option>
                      <option value="Other">Other</option>
                      <option value="School Activities">School Activities</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#6f7287]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                  </div>
                  <div className="relative">
                    <select 
                      value={subcategory}
                      onChange={(e) => setSubcategory(e.target.value)}
                      disabled={!category}
                      className="w-full h-12 appearance-none bg-white border border-[#d2d6df] rounded-lg px-4 text-[14px] text-[#110a3c] outline-none hover:border-[#a9a8b3] focus:border-[#3659e3] disabled:bg-[#f8f7fa] disabled:text-[#a9a8b3]"
                    >
                      <option value="" disabled hidden>Subcategory</option>
                      {category && SUBCATEGORIES[category]?.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#6f7287] opacity-50">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-2">Tags</h3>
              <p className="text-[13px] text-[#6f7287] mb-4 leading-relaxed">
                Help people discover your event by adding tags related to your event's theme, topic, vibe, location, and more.
              </p>
              
              <label htmlFor="tags-input" className="block border border-[#d2d6df] rounded-lg bg-white focus-within:border-[#3659e3] focus-within:shadow-[0_0_0_2px_rgba(54,89,227,0.2)] transition-all min-h-[130px] p-4 cursor-text">
                <div className="flex flex-wrap gap-2 items-center">
                  {tags.map(tag => (
                    <div key={tag} className="flex items-center gap-2 bg-[#f8f7fa] border border-[#d2d6df] rounded-full px-3 py-1.5 align-middle cursor-default" onClick={e => e.preventDefault()}>
                      <span className="text-[13px] text-[#39364f]">{tag}</span>
                      <button type="button" onClick={(e) => { e.preventDefault(); removeTag(tag); }} className="text-[#1e0a3c] hover:text-[#e53935] flex items-center justify-center cursor-pointer">
                        <X size={14} strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                  <input 
                    id="tags-input"
                    type="text"
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder={tags.length === 0 ? "Add search keywords to your event" : ""}
                    className="flex-1 min-w-[200px] outline-none text-[14px] text-[#110a3c] placeholder-[#6f7287] bg-transparent py-1"
                    disabled={tags.length >= 10}
                  />
                </div>
              </label>
              <div className="text-[12px] text-[#6f7287] mt-2">
                {tags.length}/10 tags
              </div>
            </div>

            {/* When should we publish your event? */}
            <div>
              <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-4">When should we publish your event?</h3>
              <div className="flex flex-col gap-4">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                    {schedule === 'Publish now' && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
                  </div>
                  <input type="radio" className="hidden" checked={schedule === 'Publish now'} onChange={() => setSchedule('Publish now')} />
                  <div className="text-[14px] text-[#1e0a3c] mb-0.5 mt-0.5">Publish now</div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                    {schedule === 'Schedule for later' && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
                  </div>
                  <input type="radio" className="hidden" checked={schedule === 'Schedule for later'} onChange={() => setSchedule('Schedule for later')} />
                  <div className="text-[14px] text-[#1e0a3c] mb-0.5 mt-0.5">Schedule for later</div>
                </label>
              </div>
            </div>

          </div>
        </div>

        {/* Divider above refund policy */}
        <div className="w-full h-[1px] bg-[#eeeff2] mb-12"></div>

        {/* Refund Policy Section */}
        <div className="mb-16">
          <h2 className="text-[24px] font-extrabold text-[#110a3c] tracking-tight mb-8">Refund Policy</h2>
          
          <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-2">Choose your refund policy</h3>
          <p className="text-[14px] text-[#39364f] mb-6 max-w-[800px] leading-relaxed">
            Set the refund rules that fit your event. After your first paid order, you can make your policy more lenient but not more strict.
          </p>

          <div className="flex flex-col gap-5 mb-10">
            <div className="flex flex-col">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                  {refundAllow && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
                </div>
                <input type="radio" className="hidden" checked={refundAllow} onChange={() => setRefundAllow(true)} />
                <div className="text-[14px] text-[#1e0a3c] font-bold">Allow refunds</div>
                <div className="bg-[#fafafe] border border-[#d2d6df] py-1 px-2 rounded flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#39364f]">
                  <Info size={12} className="text-[#3659e3]" /> RECOMMENDED
                </div>
              </label>
              
              {/* Conditional Input for Days */}
              {refundAllow && (
                <div className="ml-8 mt-4">
                  <div className="relative w-full max-w-[400px]">
                    <div className="absolute left-3 top-[-8px] bg-white px-1 text-[11px] font-bold text-[#6f7287]">Days before the event *</div>
                    <input 
                      type="text" 
                      value={refundDays} 
                      onChange={e => setRefundDays(e.target.value)}
                      className="w-full h-12 border border-[#6f7287] rounded-[4px] px-4 text-[14px] text-[#110a3c] outline-none focus:border-[#3659e3] focus:shadow-[0_0_0_2px_rgba(54,89,227,0.2)]"
                    />
                  </div>
                  <div className="text-[12px] text-[#6f7287] mt-1.5">Choose how many days before the event attendees can request a refund.</div>
                </div>
              )}
            </div>

            <label className="flex items-center gap-3 cursor-pointer group border-t border-transparent pt-2">
              <div className="w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                {!refundAllow && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
              </div>
              <input type="radio" className="hidden" checked={!refundAllow} onChange={() => setRefundAllow(false)} />
              <div className="text-[14px] text-[#1e0a3c]">Don't allow refunds</div>
            </label>
          </div>

          <h3 className="text-[18px] font-extrabold text-[#110a3c] mb-2">Automatic refunds</h3>
          <p className="text-[14px] text-[#39364f] mb-6 max-w-[800px] leading-relaxed">
            Refund requests that meet your policy and your event balance are processed automatically. You can turn this off anytime and respond manually.
          </p>

          <div className="flex flex-col gap-5">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                {refundMethod === 'Automate refunds' && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
              </div>
              <input type="radio" className="hidden" checked={refundMethod === 'Automate refunds'} onChange={() => setRefundMethod('Automate refunds')} />
              <div className="text-[14px] text-[#1e0a3c]">Automate refunds</div>
              <div className="bg-[#fafafe] border border-[#d2d6df] py-1 px-2 rounded flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#39364f]">
                <Info size={12} className="text-[#3659e3]" /> RECOMMENDED
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group border-t border-transparent pt-2">
              <div className="w-5 h-5 rounded-full border-2 border-[#d2d6df] flex items-center justify-center shrink-0 group-hover:border-[#3659e3]">
                {refundMethod === 'Manual review' && <div className="w-2.5 h-2.5 rounded-full bg-[#3659e3]"></div>}
              </div>
              <input type="radio" className="hidden" checked={refundMethod === 'Manual review'} onChange={() => setRefundMethod('Manual review')} />
              <div className="text-[14px] text-[#1e0a3c]">Manual review</div>
            </label>
          </div>
        </div>

        {/* Tips Section */}
        <div className="w-full bg-[#f8f7fa] border border-[#eeeff2] rounded-xl p-6 mb-8">
          <h3 className="text-[16px] font-extrabold text-[#110a3c] mb-6 flex items-center gap-2">Check out these tips before you publish <span className="text-[18px]">💡</span></h3>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="flex flex-col gap-4">
              <button className="text-[14px] font-bold text-[#3659e3] hover:underline text-left flex items-center gap-1">Create promo codes for your event <span className="text-[16px]">→</span></button>
              <button className="text-[14px] font-bold text-[#3659e3] hover:underline text-left flex items-center gap-1">Customize your order form <span className="text-[16px]">→</span></button>
            </div>
            <div className="flex flex-col gap-4">
              <button className="text-[14px] font-bold text-[#3659e3] hover:underline text-left flex items-center gap-1">Add this event to a collection to increase visibility <span className="text-[16px]">→</span></button>
            </div>
            <div className="flex flex-col gap-4">
              <button className="text-[14px] font-bold text-[#3659e3] hover:underline text-left flex items-center gap-1">Develop a safety plan for your event <span className="text-[16px]">→</span></button>
            </div>
          </div>
        </div>

      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-[360px] right-0 h-20 bg-white border-t border-[#eeeff2] z-40 flex items-center justify-end px-8">
        <button 
          onClick={() => navigate('/manage/events/1/dashboard')}
          className="bg-[#f05537] text-white font-bold text-[14px] px-8 py-3 rounded hover:bg-[#d1410c] transition-colors cursor-pointer"
        >
          Publish now
        </button>
      </div>


    </div>
  );
};
