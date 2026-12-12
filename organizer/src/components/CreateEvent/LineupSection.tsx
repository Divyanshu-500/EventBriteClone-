import React from 'react';
import { Trash2, Link, ChevronRight, Check, Globe } from 'lucide-react';

interface LineupItem {
  name: string;
  description: string;
  image: string | null;
  isHeadliner: boolean;
  socialLinks: { type: string, url: string }[];
}

interface LineupSectionProps {
  items: LineupItem[];
  setItems: React.Dispatch<React.SetStateAction<LineupItem[]>>;
  isEditing: boolean;
  setIsEditing: (val: boolean) => void;
  onDelete: () => void;
}

export const LineupSection: React.FC<LineupSectionProps> = ({ 
  items, 
  setItems, 
  isEditing, 
  setIsEditing,
  onDelete
}) => {
  const sectionRef = React.useRef<HTMLDivElement>(null);

  // Auto-expand if first time adding
  React.useEffect(() => {
    if (items.length === 0 && !isEditing) {
      setIsEditing(true);
      setItems([{ name: '', description: '', image: null, isHeadliner: false, socialLinks: [] }]);
    }
  }, [items.length, isEditing, setIsEditing, setItems]);

  // Click outside to auto-save
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sectionRef.current && !sectionRef.current.contains(event.target as Node)) {
        setIsEditing(false);
      }
    };
    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isEditing, setIsEditing]);

  const handleAddItem = () => {
    setItems([...items, { name: '', description: '', image: null, isHeadliner: false, socialLinks: [] }]);
  };

  const handleUpdateItem = (index: number, updates: Partial<LineupItem>) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], ...updates };
    setItems(newItems);
  };

  const handleAddSocialLink = (index: number) => {
    const newItems = [...items];
    newItems[index].socialLinks.push({ type: 'Website', url: '' });
    setItems(newItems);
  };

  const handleUpdateSocialLink = (artistIdx: number, linkIdx: number, url: string) => {
    const newItems = [...items];
    newItems[artistIdx].socialLinks[linkIdx].url = url;
    // Simple logic to detect type (mocking for now)
    if (url.includes('instagram.com')) newItems[artistIdx].socialLinks[linkIdx].type = 'Instagram';
    else if (url.includes('twitter.com') || url.includes('x.com')) newItems[artistIdx].socialLinks[linkIdx].type = 'X';
    else newItems[artistIdx].socialLinks[linkIdx].type = 'Website';
    setItems(newItems);
  };

  const handleRemoveSocialLink = (artistIdx: number, linkIdx: number) => {
    const newItems = [...items];
    newItems[artistIdx].socialLinks = newItems[artistIdx].socialLinks.filter((_, i) => i !== linkIdx);
    setItems(newItems);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  if (!isEditing && items.length > 0) {
    return (
      <div 
        onClick={() => setIsEditing(true)}
        className="bg-white border text-left border-[#eeeff2] hover:border-[#d2d6df] transition-all duration-300 rounded-[12px] mx-auto w-[738px] min-h-[144px] mb-8 cursor-pointer relative group flex items-center px-10 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      >
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#18c96f] flex items-center justify-center text-white shadow-md border-2 border-white transition-transform group-hover:scale-110">
          <Check size={20} strokeWidth={4} />
        </div>
        <div className="transition-transform duration-300 group-hover:translate-x-1 pr-12">
          <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-1 tracking-tight">Lineup</h3>
          <p className="text-[14px] text-[#6f7287] leading-relaxed line-clamp-2">
            Featuring {items.length} {items.length === 1 ? 'artist' : 'artists'} including {items[0].name}.
          </p>
        </div>
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-4 border-b border-[#eeeff2] last:border-0 group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#f8f7fa] border border-[#dbdae3]">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#6f7287]">
                       <UserIcon size={20} />
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-[17px] font-bold text-[#1e0a3c] block">{item.name || 'Unnamed artist'}</span>
                  {item.socialLinks.length > 0 && (
                    <span className="text-[12px] text-[#6f7287]">{item.socialLinks.length} social link{item.socialLinks.length > 1 ? 's' : ''}</span>
                  )}
                </div>
              </div>
              <ChevronRight size={20} className="text-[#6f7287] group-hover:text-[#3659e3] transition-colors" />
            </div>
          ))}
          
          <button 
            onClick={(e) => { e.stopPropagation(); setIsEditing(true); handleAddItem(); }}
            className="text-[#3659e3] hover:underline font-bold text-[15px] flex items-center gap-1.5 mt-4"
          >
            <PlusIcon size={16} strokeWidth={3} /> Add another
          </button>
      </div>
    );
  }

  return (
    <div 
      ref={sectionRef}
      className={`bg-white border text-left rounded-xl p-8 mb-8 relative mx-auto w-[738px] transition-all duration-300 ${isEditing ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#eeeff2]'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-[26px] font-extrabold text-[#110a3c] tracking-tight flex items-center gap-2">Lineup <EditIcon size={16} className="text-[#3659e3]" /></h3>
        <button onClick={onDelete} className="text-[#d1410c] text-[14px] hover:underline">Delete section</button>
      </div>
      <p className="text-[14px] text-[#6f7287] mb-8 leading-relaxed">
        Highlight your lineup of special guests with a section on your event page. Change the title of this section to fit your event's theme and add info about each person. You can set someone as a headliner to highlight them even more.
      </p>

      <div className="flex flex-col gap-12 mb-8">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-8 relative group">
            {/* Circular image upload */}
            <div 
              className="w-[180px] h-[180px] rounded-full border border-[#dbdae3] bg-[#f8f7fa] hover:bg-[#eeeff2] flex flex-col items-center justify-center cursor-pointer transition-colors shrink-0 overflow-hidden relative"
              onClick={() => {
                const input = document.getElementById(`artist-upload-${idx}`) as HTMLInputElement;
                input?.click();
              }}
            >
              <input 
                type="file" 
                id={`artist-upload-${idx}`}
                className="hidden" 
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      handleUpdateItem(idx, { image: reader.result as string });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
              {item.image ? (
                <img src={item.image} alt="Artist" className="w-full h-full object-cover" />
              ) : (
                <>
                  <ImageIcon size={24} className="text-[#a9aab6] mb-2" />
                  <div className="text-[13px] font-bold text-[#1e0a3c] flex flex-col items-center">Upload an image<span className="text-red-500">*</span></div>
                  <div className="text-[#6f7287] text-[11px] text-center px-4 mt-1 mb-2">Image should be at least 320x320 pixels</div>
                </>
              )}
              <button className="absolute bottom-4 text-[#1e0a3c] border border-[#dbdae3] bg-white hover:bg-gray-50 rounded text-[13px] font-bold px-4 py-1.5 shadow-sm transition-colors">
                {item.image ? 'Change' : 'Upload'}
              </button>
            </div>

            {/* Form Fields */}
            <div className="flex-1 flex flex-col gap-4 relative pr-10">
              <button 
                onClick={() => handleRemoveItem(idx)}
                className="absolute right-0 top-4 text-[#6f7287] hover:bg-[#f8f7fa] p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={20} />
              </button>
              
              <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative">
                <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">Name</label>
                <input 
                  type="text" 
                  value={item.name}
                  onChange={(e) => handleUpdateItem(idx, { name: e.target.value })}
                  className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" 
                />
              </div>

              <button className="text-[#39364f] font-medium text-[14px] flex items-center gap-1 hover:text-[#1e0a3c] mr-auto">
                <TextIcon size={16} /> Add a tagline
              </button>

              <div className="border border-[#dbdae3] rounded px-3 pt-3 pb-6 focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative mb-2">
                <textarea 
                  placeholder="Description" 
                  value={item.description}
                  onChange={(e) => handleUpdateItem(idx, { description: e.target.value })}
                  rows={3} 
                  className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent resize-none"
                ></textarea>
                <div className="absolute bottom-2 right-3 text-[#6f7287] text-[12px]">{item.description.length} / 5000</div>
              </div>
              
              <div className="flex items-start gap-3 mt-2 pr-8">
                <input type="checkbox" className="w-5 h-5 rounded border-[#dbdae3] shrink-0 mt-0.5 cursor-pointer" />
                <p className="text-[12px] text-[#6f7287] leading-tight max-w-lg">I confirm the artist(s) listed will be physically present and performing live at this event (not a tribute, DJ set, or themed party).</p>
              </div>

              {/* Social Links List */}
              <div className="flex flex-col gap-3 mt-4">
                {item.socialLinks.map((link, linkIdx) => (
                  <div key={linkIdx} className="flex items-center gap-3 w-full pr-8 group/link">
                    <div className="flex-1 flex items-center border border-[#dbdae3] rounded px-3 py-2 bg-white focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] transition-all relative">
                      <div className="mr-3 text-[#6f7287] pt-2">
                        <Globe size={18} />
                      </div>
                      <div className="flex-1 pt-3 pb-1">
                        <label className="absolute top-1 left-9 text-[#6f7287] text-[10px] uppercase font-bold tracking-tight">{link.type}</label>
                        <input 
                          type="text" 
                          placeholder="Add a social media link"
                          value={link.url}
                          onChange={(e) => handleUpdateSocialLink(idx, linkIdx, e.target.value)}
                          className="w-full text-[#1e0a3c] text-[14px] outline-none bg-transparent"
                        />
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRemoveSocialLink(idx, linkIdx)}
                      className="text-[#6f7287] hover:bg-[#f8f7fa] p-1.5 rounded opacity-60 hover:opacity-100 transition-opacity"
                    >
                      <PlusIcon size={18} className="rotate-45" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-8 mt-2 justify-end">
                 <div className="flex items-center gap-2">
                    <span className="text-[#39364f] text-[14px] font-medium">Set as headliner</span>
                    <Toggle isChecked={item.isHeadliner} onToggle={() => handleUpdateItem(idx, { isHeadliner: !item.isHeadliner })} />
                 </div>
                 <button 
                    onClick={() => handleAddSocialLink(idx)}
                    className="text-[#39364f] font-medium text-[14px] hover:text-[#1e0a3c] flex items-center gap-1.5"
                 >
                    <Link size={14} /> Add social links
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={handleAddItem}
        className="w-full bg-[#f8f7fa] hover:bg-[#eeeff2] text-[#3659e3] font-bold py-3 rounded-[4px] text-[14px] transition-colors mt-2"
      >
        + Add another
      </button>
    </div>
  );
};

const PlusIcon = ({ size, strokeWidth = 2 }: { size: number; strokeWidth?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
);

const UserIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

// UI Element Helpers
const ImageIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
);
const EditIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
);
const TextIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
);
const Toggle = ({ isChecked, onToggle }: { isChecked: boolean; onToggle: () => void }) => (
  <div 
    onClick={onToggle}
    className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors duration-200 ${isChecked ? 'bg-[#3659e3]' : 'bg-[#d2d6df]'}`}
  >
    <div className={`w-4 h-4 rounded-full bg-white absolute top-[2px] shadow-sm transition-all duration-200 ${isChecked ? 'left-[18px]' : 'left-[2px]'}`}></div>
  </div>
);

