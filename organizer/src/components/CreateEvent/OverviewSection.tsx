import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, List as ListIcon, Image as ImageIcon, Video, Trash2, 
  Link2, Bold, Italic, ListOrdered, GripVertical,
  Type, Check
} from 'lucide-react';

interface Module {
  id: string;
  type: 'text' | 'image' | 'video';
  content?: string;
  url?: string;
  previewUrl?: string;
}

interface OverviewProps {
  modules: Module[];
  setModules: (modules: Module[]) => void;
}

export const OverviewSection: React.FC<OverviewProps> = ({ modules, setModules }) => {
  const [isEditing, setIsEditing] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sectionRef.current && !sectionRef.current.contains(event.target as Node)) {
        setIsEditing(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addModule = (type: 'text' | 'image' | 'video') => {
    const newModule: Module = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: '',
      url: ''
    };
    setModules([...modules, newModule]);
    setIsEditing(true);
  };

  const deleteModule = (id: string) => {
    setModules(modules.filter(m => m.id !== id));
  };

  const updateModule = (id: string, updates: Partial<Module>) => {
    setModules(modules.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  return (
    <div 
      ref={sectionRef}
      className={`bg-white border transition-all duration-300 rounded-[12px] relative mx-auto w-[738px] mb-8 overflow-hidden ${
        isEditing ? 'border-[#3659e3] ring-1 ring-[#3659e3] shadow-[0_4px_24px_rgba(54,89,227,0.06)] h-auto' : 'border-[#eeeff2] hover:border-[#d2d6df] shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
      } ${!isEditing && modules.length === 0 ? 'min-h-[144px]' : 'h-auto'}`}
      onClick={() => !isEditing && setIsEditing(true)}
    >
      <div className={`px-10 py-8 ${!isEditing && modules.length === 0 ? 'h-full flex flex-col justify-center' : ''}`}>
        <div className="flex justify-between items-start mb-0">
          <div className="flex-1 transition-transform duration-300 group-hover:translate-x-1 pr-12">
             <h3 className="text-[26px] font-extrabold text-[#110a3c] tracking-tight mb-1">Overview</h3>
             {!isEditing && (
               <div className="absolute top-4 right-4 transition-transform group-hover:scale-110">
                 {modules.length > 0 ? (
                   <div className="w-9 h-9 rounded-full bg-[#18c96f] flex items-center justify-center text-white shadow-md border-2 border-white">
                      <Check size={20} strokeWidth={4} />
                   </div>
                 ) : (
                   <div className="w-9 h-9 rounded-full bg-white border border-[#eeeff2] flex items-center justify-center text-[#3659e3] shadow-sm hover:bg-[#f8f7fa]">
                      <Plus size={24} strokeWidth={3} />
                   </div>
                 )}
               </div>
             )}
          {(isEditing || modules.length === 0) && (
            <p className={`text-[14px] text-[#6f7287] leading-[1.4] max-w-[95%] ${!isEditing && modules.length === 0 ? 'mb-0' : 'mb-4'}`}>
              Use this section to provide more details about your event. You can include things to know, venue information, accessibility options—anything that will help people know what to expect.
            </p>
          )}
        </div>
        {isEditing && modules.length > 0 && (
          <div className="flex items-center gap-2 text-[#6f7287] text-[12px] font-medium pt-2">
             Use <GripVertical size={14} className="inline" /> handle to reorder modules
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6">
        {modules.map((module) => (
          <div key={module.id} className="group relative flex items-start gap-3">
            {isEditing && (
              <div className="mt-8 cursor-grab text-[#d2d6df] hover:text-[#39364f]">
                <GripVertical size={20} />
              </div>
            )}
            
            <div className={`w-full min-h-[144px] ${isEditing ? 'border-2 border-[#3659e3]/30 rounded-lg overflow-hidden bg-white shadow-sm' : ''}`}>
              {/* Module Content */}
              {module.type === 'text' && (
                <div className="flex flex-col">
                  {isEditing && (
                    <div className="flex items-center gap-1 border-b border-[#eeeff2] bg-[#f8f7fa] px-3 py-2">
                       <button className="flex items-center gap-2 text-[#39364f] hover:bg-white px-3 py-1.5 rounded text-[13px] font-bold border-r border-[#eeeff2] pr-4">
                         <span className="font-serif italic mr-1">T</span> Normal
                       </button>
                       <div className="flex items-center gap-1 px-2 border-r border-[#eeeff2] mr-2">
                         <button className="p-2 hover:bg-white rounded text-[#39364f]"><Bold size={16} /></button>
                         <button className="p-2 hover:bg-white rounded text-[#39364f]"><Italic size={16} /></button>
                         <button className="p-2 hover:bg-white rounded text-[#39364f]"><Link2 size={16} /></button>
                         <button className="p-2 hover:bg-white rounded text-[#39364f]"><ListIcon size={16} /></button>
                         <button className="p-2 hover:bg-white rounded text-[#39364f]"><ListOrdered size={16} /></button>
                       </div>
                    </div>
                  )}
                  {isEditing ? (
                    <div className="p-4 flex flex-col gap-4 min-h-[144px]">
                      <textarea 
                        className="w-full min-h-[80px] text-[#1e0a3c] text-[15px] outline-none resize-none bg-white font-medium"
                        placeholder="Start typing..."
                        value={module.content}
                        onChange={(e) => updateModule(module.id, { content: e.target.value })}
                      />
                      <div className="flex text-[#3659e3] font-bold text-[13px] cursor-pointer hover:underline items-center gap-1.5 mt-auto">
                         <LightningIcon size={14} /> Suggest description
                      </div>
                    </div>
                  ) : (
                    <div className="text-[15px] text-[#39364f] leading-relaxed whitespace-pre-wrap py-2">
                      {module.content || <span className="text-[#d2d6df] italic">Empty text block</span>}
                    </div>
                  )}
                </div>
              )}

              {module.type === 'image' && (
                <div className="flex flex-col">
                  {isEditing ? (
                    <div className="p-8 flex flex-col items-center justify-center bg-[#f8f7fa]">
                      {module.url ? (
                        <div className="relative group/img w-full">
                          <img src={module.url} alt="Upload" className="max-h-[300px] w-full object-contain rounded" />
                          <button 
                            onClick={() => updateModule(module.id, { url: '' })}
                            className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md text-[#d1410c] hover:bg-[#f8f7fa]"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center cursor-pointer">
                          <ImageIcon size={32} className="text-[#d2d6df] mb-4" />
                          <span className="text-[14px] font-bold text-[#3659e3]">Add Image</span>
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  updateModule(module.id, { url: reader.result as string });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>
                  ) : (
                    module.url && <img src={module.url} alt="Overview" className="w-full rounded-lg" />
                  )}
                </div>
              )}

              {module.type === 'video' && (
                <div className="flex flex-col">
                  {isEditing ? (
                    <div className="p-6 bg-[#f8f7fa]">
                      <div className="flex items-center gap-3 border border-[#d2d6df] bg-white rounded-md p-3 focus-within:border-[#3659e3] transition-colors mb-4">
                         <Video size={18} className="text-[#6f7287]" />
                         <input 
                           type="text" 
                           placeholder="Paste YouTube or Vimeo link"
                           className="flex-1 outline-none text-[14px] text-[#1e0a3c]"
                           value={module.url}
                           onChange={(e) => updateModule(module.id, { url: e.target.value })}
                         />
                      </div>
                      {module.url && getYoutubeId(module.url) && (
                        <div className="aspect-video w-full rounded-lg overflow-hidden shadow-sm">
                           <iframe 
                             src={`https://www.youtube.com/embed/${getYoutubeId(module.url)}`}
                             className="w-full h-full"
                             allowFullScreen
                             title="Video preview"
                           />
                        </div>
                      )}
                    </div>
                  ) : (
                    module.url && getYoutubeId(module.url) && (
                      <div className="aspect-video w-full rounded-lg overflow-hidden">
                         <iframe 
                           src={`https://www.youtube.com/embed/${getYoutubeId(module.url)}`}
                           className="w-full h-full"
                           allowFullScreen
                           title="Video Preview"
                         />
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {isEditing && (
              <button 
                onClick={() => deleteModule(module.id)}
                className="mt-8 text-[#6f7287] hover:bg-[#f8f7fa] p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        ))}
      </div>

      {isEditing && (
        <div className="flex gap-4 mt-10">
           <button 
             onClick={() => addModule('text')}
             className="flex-1 flex items-center justify-center gap-2 border border-[#d2d6df] hover:border-[#39364f] hover:bg-[#f8f7fa] text-[#39364f] rounded-[4px] py-3 text-[14px] font-bold transition-all active:scale-[0.98]"
           >
              <Type size={18} /> Add text
           </button>
           <button 
             onClick={() => addModule('image')}
             className="flex-1 flex items-center justify-center gap-2 border border-[#d2d6df] hover:border-[#39364f] hover:bg-[#f8f7fa] text-[#39364f] rounded-[4px] py-3 text-[14px] font-bold transition-all active:scale-[0.98]"
           >
              <ImageIcon size={18} /> Add image
           </button>
           <button 
             onClick={() => addModule('video')}
             className="flex-1 flex items-center justify-center gap-2 border border-[#d2d6df] hover:border-[#39364f] hover:bg-[#f8f7fa] text-[#39364f] rounded-[4px] py-3 text-[14px] font-bold transition-all active:scale-[0.98]"
           >
              <Video size={18} /> Add video
           </button>
        </div>
      )}
      </div>
    </div>
  );
};

const LightningIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M11 21v-7H5l12-12v7h6l-12 12z"/></svg>
);

