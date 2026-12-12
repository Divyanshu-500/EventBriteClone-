import React, { useState } from 'react';
import { X, Users } from 'lucide-react';

interface CreateSectionModalProps {
  onClose: () => void;
  onCreate: (name: string, capacity: string) => void;
}

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

export const CreateSectionModal: React.FC<CreateSectionModalProps> = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState('');

  return (
    <div className="fixed inset-0 bg-[#1e0a3c]/60 backdrop-blur-[2px] z-[100] flex items-center justify-center p-4" style={{ fontFamily: FONT }}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[760px] flex overflow-hidden relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6f7287] hover:bg-[#f8f7fa] p-2 rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Left Side Illustration */}
        <div className="w-[320px] bg-[#f8f7fa] flex items-center justify-center p-8 relative overflow-hidden">
          {/* Light purple/pink subtle background shapes */}
          <div className="absolute top-[-10%] left-[-20%] w-[150%] h-[120%] bg-gradient-to-br from-[#fdfbff] to-[#f5f2ff] opacity-50 transform rotate-12"></div>
          
          <img 
            src="/assets/create-section.png" 
            alt="Ticket illustration" 
            className="w-full h-auto relative z-10 drop-shadow-md"
            onError={(e) => {
              // Fallback if image not found
              e.currentTarget.src = "https://cdn.evbstatic.com/s3-build/fe/build/images/bff0879207865c69996df8f5f2fb9f6c-tickets-illustration.png";
            }}
          />
        </div>

        {/* Right Side Form */}
        <div className="flex-1 p-10 text-left">
          <h2 className="text-[28px] font-extrabold text-[#1e0a3c] mb-2 tracking-tight">Create section</h2>
          <p className="text-[14px] text-[#39364f] mb-8 leading-relaxed">
            Use a section to sell various ticket types that share the same section capacity
          </p>

          <div className="flex flex-col gap-6 mb-10">
            {/* Section Name Input */}
            <div className={`border rounded-md px-3 pt-5 pb-2 transition-all relative ${name ? 'border-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#dbdae3] focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3]'}`}>
              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium transition-all">Section name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 50))}
                className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent"
                placeholder=""
                autoFocus
              />
              <div className="absolute bottom-2 right-3 text-[#6f7287] text-[11px] font-medium">
                {name.length}/50
              </div>
            </div>

            {/* Section Capacity Input */}
            <div className="border border-[#dbdae3] rounded-md px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative">
              <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium">Section capacity</label>
              <input 
                type="number" 
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                className="w-full text-[#1e0a3c] text-[15px] font-medium outline-none bg-transparent"
                placeholder=""
              />
            </div>

            {/* Info Box */}
            <div className="bg-[#f2f4ff] rounded-lg p-4 flex gap-3 items-start border border-[#e0e4ff]">
              <div className="bg-[#e0e4ff] p-1.5 rounded-md text-[#3659e3]">
                <Users size={16} />
              </div>
              <p className="text-[12px] text-[#1e0a3c] font-medium leading-[1.4]">
                The event capacity will be updated based on your total sections capacity.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-4">
            <button 
              onClick={onClose}
              className="px-8 py-2.5 rounded border-2 border-[#d2d6df] text-[#1e0a3c] font-bold text-[15px] hover:border-[#1e0a3c] hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              disabled={!name || !capacity}
              onClick={() => onCreate(name, capacity)}
              className={`px-8 py-2.5 rounded font-bold text-[15px] transition-colors ${name && capacity ? 'bg-[#d1410c] hover:bg-[#ff500f] text-white shadow-sm' : 'bg-[#eeeff2] text-[#a9a8b3] cursor-not-allowed'}`}
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
