import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, Image as ImageIcon, Plus, Check, Pencil, Trash2 } from 'lucide-react';
import { FocusPointModal } from './FocusPointModal';

interface ImageVideoSectionProps {
  imageSrc: string | null;
  setImageSrc: (src: string | null) => void;
}

const carouselImages = [
  '/assets/upload-1.jpeg',
  '/assets/upload-2.jpeg',
  '/assets/upload-3.jpeg',
];

export const ImageVideoSection: React.FC<ImageVideoSectionProps> = ({ imageSrc, setImageSrc }) => {
  const [showFocusModal, setShowFocusModal] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageSrc) {
      const timer = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % carouselImages.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [imageSrc]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // If the modal is currently open, do not collapse the section
      if (showFocusModal) return;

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
  }, [isExpanded, showFocusModal]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result as string);
        setTimeout(() => setShowFocusModal(true), 300);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  if (!isExpanded) {
    if (!imageSrc) {
      return (
        <div 
          onClick={() => setIsExpanded(true)}
          className="relative w-[738px] h-[369px] mx-auto rounded-lg overflow-hidden cursor-pointer group mb-8 shadow-sm hover:shadow-md transition-shadow"
        >
          {/* Carousel Background */}
          {carouselImages.map((src, index) => (
            <div 
              key={src}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`}
            >
              <img src={src} alt={`Slide ${index}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          ))}

          {/* Center Upload Card */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white rounded-lg p-4 shadow-xl flex flex-col items-center min-w-[200px] transform transition-transform group-hover:scale-105">
              <div className="w-8 h-8 rounded-lg bg-[#f8f7fa] flex items-center justify-center mb-2 text-[#39364f]">
                <UploadIcon size={16} />
              </div>
              <span className="text-[13px] font-bold text-[#3659e3]">Upload photos and video</span>
            </div>
          </div>

          {/* Plus Button */}
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#3659e3] shadow-md border border-[#eeeff2]">
            <Plus size={20} strokeWidth={3} />
          </div>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 w-full px-12">
            {carouselImages.map((_, index) => (
              <div 
                key={index}
                className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden"
              >
                <div 
                  className={`h-full bg-white transition-all duration-[5000ms] ease-linear origin-left`}
                  style={{ 
                    width: index === activeSlide ? '100%' : index < activeSlide ? '100%' : '0%',
                    transition: index === activeSlide ? 'width 5000ms linear' : 'none'
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div 
        onClick={() => setIsExpanded(true)}
        className="bg-white border text-left border-[#eeeff2] hover:border-[#d2d6df] transition-all rounded-[12px] p-0 mb-8 cursor-pointer relative group flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] overflow-hidden w-[738px] h-[369px] mx-auto"
      >
        <div className="w-full h-full relative bg-[#f8f7fa]">
          <img src={imageSrc} alt="Cover" className="w-full h-full object-cover mx-auto transition-transform duration-500 group-hover:scale-[1.02]" />
          <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#18c96f] flex items-center justify-center text-white shadow-md border-2 border-white z-10 transition-transform group-hover:scale-110">
             <Check size={20} strokeWidth={4} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div 
        ref={containerRef}
        className={`bg-white border text-left transition-colors rounded-xl p-8 mb-8 relative border-[#3659e3] ring-1 ring-[#3659e3] w-[738px] mx-auto`}
      >
        <h3 className="text-[26px] font-extrabold text-[#110a3c] mb-6 tracking-tight">Add images and video</h3>
        
        <div className="mb-8">
          <h4 className="text-[18px] font-extrabold text-[#1e0a3c] mb-3">Images</h4>
          <div className="flex gap-2 items-start mb-4 bg-white">
             <Sparkles size={16} className="text-[#3659e3] mt-0.5 shrink-0" fill="#3659e3" />
             <p className="text-[13px] text-[#39364f]">
               <span className="font-bold">Pro tip:</span> Use photos that set the mood, and avoid distracting text overlays. <a href="#" className="text-[#3659e3] hover:underline whitespace-nowrap">View examples →</a>
             </p>
          </div>

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/jpeg, image/png" 
            className="hidden" 
          />

          {!imageSrc ? (
            <div 
              onClick={handleUploadClick}
              className="bg-[#f8f7fa] border-2 border-[#d2d6df] border-dashed rounded-lg flex flex-col items-center justify-center h-[144px] mb-4 transition-colors hover:bg-[#eeeff2] cursor-pointer group"
            >
               <ImageIcon size={24} className="text-[#d2d6df] mb-2 group-hover:text-[#6f7287] transition-colors" strokeWidth={1.5} />
               <div className="text-[16px] font-extrabold text-[#1e0a3c] mb-3">Drag and drop an image or</div>
               <button className="border border-[#dbdae3] hover:border-[#1e0a3c] bg-white rounded-[4px] px-4 py-2 text-[14px] font-bold text-[#39364f] transition-colors flex items-center gap-2 shadow-sm">
                 <UploadIcon size={16} /> Upload Image
               </button>
            </div>
          ) : (
            <div className="mb-4">
              {/* Main Image View with Hover Overlay */}
              <div className="bg-white border border-[#d2d6df] rounded-[12px] overflow-hidden flex items-center justify-center w-full h-[369px] mx-auto relative mb-4 group shadow-sm">
                 <img src={imageSrc} alt="Uploaded" className="max-w-full max-h-full object-contain mx-auto" />
                 
                 <div className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded-full text-[13px] font-bold text-[#1e0a3c] flex items-center gap-1.5 shadow-sm border border-[#eeeff2] z-10">
                   <StarIcon size={14} className="fill-[#1e0a3c]" /> Cover image
                 </div>

                 {/* Dark Overlay with Action Buttons */}
                 <div className="absolute inset-0 bg-[#1e0a3c]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 backdrop-blur-[2px]">
                    <button 
                      onClick={() => setShowFocusModal(true)}
                      className="w-10 h-10 bg-white hover:bg-[#f8f7fa] transition-colors rounded-full flex items-center justify-center shadow-lg text-[#39364f]"
                    >
                       <Pencil size={18} strokeWidth={2} />
                    </button>
                    <button 
                      onClick={() => setImageSrc(null)}
                      className="w-10 h-10 bg-white hover:bg-red-50 hover:text-red-500 transition-colors rounded-full flex items-center justify-center shadow-lg text-[#39364f]"
                    >
                       <Trash2 size={18} strokeWidth={2} />
                    </button>
                 </div>
              </div>

              {/* Thumbnails Row */}
              <div className="flex items-center gap-4">
                 <button onClick={handleUploadClick} className="w-[80px] h-[50px] bg-[#f8f7fa] hover:bg-[#eeeff2] border border-[#d2d6df] rounded-[4px] flex items-center justify-center text-[#3659e3] transition-colors">
                   <Plus size={18} strokeWidth={3} />
                 </button>
                 <button onClick={() => setShowFocusModal(true)} className="w-[80px] h-[50px] bg-white border-2 border-[#3659e3] rounded-[4px] flex items-center justify-center overflow-hidden p-0.5 relative">
                   <img src={imageSrc} alt="Thumbnail" className="w-full h-full object-cover rounded-[2px]" />
                 </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-8 text-[11px] text-[#6f7287] mt-4">
             <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Recommended image size: 2160 x 1080px</li>
             <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Maximum file size: 10MB</li>
             <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Supported image files: JPEG, .PNG</li>
          </div>
        </div>

        <div className="pt-8 border-t border-[#eeeff2]">
          <h4 className="text-[18px] font-extrabold text-[#1e0a3c] mb-3">Video</h4>
          <p className="text-[13px] text-[#39364f] mb-6">
            Add a video to show your event's vibe. The video will appear with your event images.
          </p>

          <div className="bg-[#f8f7fa] border border-[#d2d6df] rounded-[4px] flex flex-col items-center justify-center h-[144px] mb-4 hover:bg-[#eeeff2] transition-colors cursor-pointer">
             <button className="border border-[#dbdae3] hover:border-[#1e0a3c] bg-white rounded-[4px] px-6 py-2.5 text-[14px] font-bold text-[#39364f] transition-colors flex items-center gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
               <UploadIcon size={16} /> Upload video
             </button>
          </div>

          <div className="flex flex-wrap items-center justify-between text-[11px] text-[#6f7287]">
             <div className="flex flex-wrap gap-8">
               <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Min resolution: 480p</li>
               <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Ratio: any vertical</li>
               <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Length: up to 1 min</li>
               <li className="flex items-center gap-2 list-none before:content-['•'] before:text-[#6f7287]"> Formats: MP4, MOV</li>
             </div>
             <a href="#" className="text-[#3659e3] font-bold hover:underline">View more details →</a>
          </div>
        </div>
      </div>

      {showFocusModal && <FocusPointModal onClose={() => setShowFocusModal(false)} imageSrc={imageSrc} />}
    </>
  );
};

const UploadIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
);
const StarIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
