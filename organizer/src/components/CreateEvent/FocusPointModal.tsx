import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

interface FocusPointModalProps {
  onClose: () => void;
  imageSrc?: string | null;
}

export const FocusPointModal: React.FC<FocusPointModalProps> = ({ onClose, imageSrc }) => {
  const fallbackSrc = '/assets/marketing-1'; // the other placeholder
  const src = imageSrc || fallbackSrc;

  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  const updatePosition = (clientX: number, clientY: number) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    let x = ((clientX - rect.left) / rect.width) * 100;
    let y = ((clientY - rect.top) / rect.height) * 100;
    
    // Clamp
    x = Math.max(0, Math.min(x, 100));
    y = Math.max(0, Math.min(y, 100));
    setPosition({ x, y });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    // Prevent default drag issues with img
    e.preventDefault();
    setIsDragging(true);
    updatePosition(e.clientX, e.clientY);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updatePosition(e.clientX, e.clientY);
      }
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#1e0a3c]/70 flex justify-center items-center p-4">
      <div className="bg-[#f8f7fa] rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.1)] w-full max-w-[800px] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
         
         {/* Header */}
         <div className="flex justify-between items-center p-4 border-b border-[#eeeff2] bg-white">
           <div className="w-10"></div>
           <h2 className="text-[16px] font-extrabold text-[#110a3c]">Focus Point</h2>
           <button onClick={onClose} className="rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#eeeff2] text-[#6f7287] transition-colors">
              <X size={20} strokeWidth={2.5} />
           </button>
         </div>

         <div className="flex flex-col md:flex-row h-[500px]">
            {/* Left Side: Focus adjust area */}
            <div className="flex-1 bg-white relative flex items-center justify-center p-8 overflow-hidden">
               <div className="relative inline-block isolate w-fit">
                 {/* The base image we measure coordinates against */}
                 <img 
                    ref={imageRef} 
                    src={src} 
                    alt="Main" 
                    draggable={false}
                    onMouseDown={handleMouseDown}
                    className="max-h-[360px] object-contain select-none cursor-crosshair" 
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1542314831-c6a4d14effb0?auto=format&fit=crop&q=80&w=800'; }} 
                 />
                 
                 {/* Focus reticle visually positioned based on drag state */}
                 <div 
                    className="absolute w-8 h-8 -ml-4 -mt-4 cursor-move pointer-events-none z-10"
                    style={{ left: `${position.x}%`, top: `${position.y}%` }}
                 >
                    <div className="w-8 h-8 rounded-full border-2 border-white/80 shadow-[0_0_4px_rgba(0,0,0,0.5)] flex items-center justify-center relative bg-transparent">
                       <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm"></div>
                    </div>
                    {/* Reticle extended crosshairs */}
                    <div className="absolute top-1/2 -left-2 w-3 h-[2px] bg-white/80 shadow-sm mt-[-1px]"></div>
                    <div className="absolute top-1/2 -right-2 w-3 h-[2px] bg-white/80 shadow-sm mt-[-1px]"></div>
                    <div className="absolute -top-2 left-1/2 w-[2px] h-3 bg-white/80 shadow-sm ml-[-1px]"></div>
                    <div className="absolute -bottom-2 left-1/2 w-[2px] h-3 bg-white/80 shadow-sm ml-[-1px]"></div>
                 </div>
               </div>
            </div>

            {/* Right Side: Preview variants */}
            <div className="w-full md:w-[320px] bg-[#f8f7fa] border-l border-[#eeeff2] p-8 overflow-y-auto">
               <h3 className="text-[18px] font-extrabold text-[#1e0a3c] mb-2">Preview your image</h3>
               <p className="text-[13px] text-[#6f7287] mb-8 leading-relaxed">
                 See how your image looks on different screen sizes. Attendees can expand the image to see the whole thing.
               </p>

               <div className="mb-6">
                 <h4 className="text-[12px] font-bold text-[#1e0a3c] mb-3">Square (1:1)</h4>
                 <div className="w-[120px] h-[120px] bg-white rounded-[4px] shadow-sm flex items-center justify-center overflow-hidden border border-[#eeeff2] p-2">
                    <img 
                      src={src} 
                      alt="Square preview" 
                      style={{ objectPosition: `${position.x}% ${position.y}%` }}
                      className="w-full h-full object-cover transition-all" 
                    />
                 </div>
               </div>

               <div>
                 <h4 className="text-[12px] font-bold text-[#1e0a3c] mb-3">Rectangle (2:1)</h4>
                 <div className="w-full h-[120px] bg-white rounded-[4px] shadow-sm flex items-center justify-center overflow-hidden border border-[#eeeff2] p-2">
                    <img 
                      src={src} 
                      alt="Rect preview" 
                      style={{ objectPosition: `${position.x}% ${position.y}%` }}
                      className="w-full h-full object-cover transition-all" 
                    />
                 </div>
               </div>
            </div>
         </div>

         {/* Footer */}
         <div className="p-4 border-t border-[#eeeff2] bg-white flex justify-end gap-3 z-20">
            <button onClick={onClose} className="px-6 py-2 border border-[#d2d6df] hover:border-[#1e0a3c] hover:bg-gray-50 rounded text-[14px] font-bold text-[#1e0a3c] transition-colors">
              Cancel
            </button>
            <button onClick={onClose} className="px-6 py-2 bg-[#d1410c] hover:bg-[#ff500f] text-white rounded text-[14px] font-bold transition-colors shadow-sm">
              Save
            </button>
         </div>
      </div>
    </div>
  );
};
