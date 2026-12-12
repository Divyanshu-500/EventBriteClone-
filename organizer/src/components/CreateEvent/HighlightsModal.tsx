import React, { useState } from 'react';
import { X, Clock } from 'lucide-react';

interface HighlightsData {
  checkInTime: string;
  checkInUnit: 'Minutes' | 'Hours';
  ageRestriction: 'none' | 'restricted' | 'parental';
  specificAge: string;
  parking: 'free' | 'paid' | 'none';
}

interface HighlightsModalProps {
  onClose: () => void;
  onSave: (data: HighlightsData) => void;
  initialData?: HighlightsData | null;
}

export const HighlightsModal: React.FC<HighlightsModalProps> = ({ onClose, onSave, initialData }) => {
  const [checkInTime, setCheckInTime] = useState(initialData?.checkInTime || '15');
  const [activeUnit, setActiveUnit] = useState<'Minutes' | 'Hours'>(initialData?.checkInUnit || 'Minutes');
  const [ageRestriction, setAgeRestriction] = useState<'none' | 'restricted' | 'parental'>(initialData?.ageRestriction || 'none');
  const [specificAge, setSpecificAge] = useState(initialData?.specificAge || '');
  const [parking, setParking] = useState<'free' | 'paid' | 'none'>(initialData?.parking || 'free');

  const handleSave = () => {
    onSave({
      checkInTime,
      checkInUnit: activeUnit,
      ageRestriction,
      specificAge: ageRestriction === 'none' ? '' : specificAge,
      parking,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#1e0a3c]/70 flex justify-center items-center p-4">
      <div 
        className="bg-white rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.1)] w-full max-w-[800px] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200"
      >
         <div className="flex justify-end p-4 pb-0">
           <button onClick={onClose} className="rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#f8f7fa] text-[#6f7287] transition-colors">
              <X size={20} strokeWidth={2.5} />
           </button>
         </div>

         <div className="px-10 pb-10 max-h-[85vh] overflow-y-auto">
           <h2 className="text-[28px] font-extrabold text-[#1e0a3c] tracking-tight mb-8">Add highlights about your event</h2>

           <div className="mb-10">
              <h3 className="text-[15px] font-bold text-[#1e0a3c] mb-4">What time can attendees check in before the event?</h3>
              <div className="flex gap-4 items-center">
                 <div className="w-[200px] border border-[#d2d6df] hover:border-[#3659e3] focus-within:border-[#3659e3] focus-within:ring-[1px] focus-within:ring-[#3659e3] rounded-[4px] px-3 pt-5 pb-2 transition-all relative">
                   <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">Time before event starts</label>
                   <div className="flex items-center gap-2 mt-1">
                     <Clock size={16} className="text-[#39364f]" />
                     <input 
                       type="text" 
                       value={checkInTime}
                       onChange={(e) => setCheckInTime(e.target.value)}
                       className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent" 
                     />
                   </div>
                 </div>
                 
                 <div className="flex bg-[#f8f7fa] p-1 rounded-md border border-[#d2d6df]">
                    <button 
                      onClick={() => setActiveUnit('Minutes')}
                      className={`px-6 py-2 text-[14px] font-bold rounded shadow-sm transition-colors ${activeUnit === 'Minutes' ? 'bg-[#3659e3] text-white underline underline-offset-2' : 'bg-transparent text-[#6f7287] hover:text-[#1e0a3c] shadow-none'}`}
                    >
                      Minutes
                    </button>
                    <button 
                      onClick={() => setActiveUnit('Hours')}
                      className={`px-6 py-2 text-[14px] font-bold rounded shadow-sm transition-colors ${activeUnit === 'Hours' ? 'bg-[#3659e3] text-white underline underline-offset-2' : 'bg-transparent text-[#6f7287] hover:text-[#1e0a3c] shadow-none'}`}
                    >
                      Hours
                    </button>
                 </div>
              </div>
           </div>

           <div className="mb-10">
              <h3 className="text-[15px] font-bold text-[#1e0a3c] mb-4">Is there an age restriction?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                 <button 
                   onClick={() => setAgeRestriction('none')}
                   className={`border rounded-[4px] px-4 py-4 text-left text-[14px] font-medium transition-all ${ageRestriction === 'none' ? 'border-[#3659e3] bg-[#f0f2ff] text-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c]'}`}
                 >
                    All ages allowed
                 </button>
                 <button 
                   onClick={() => setAgeRestriction('restricted')}
                   className={`border rounded-[4px] px-4 py-4 text-left text-[14px] font-medium transition-all ${ageRestriction === 'restricted' ? 'border-[#3659e3] bg-[#f0f2ff] text-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c]'}`}
                 >
                    There's an age restriction
                 </button>
                 <button 
                   onClick={() => setAgeRestriction('parental')}
                   className={`border rounded-[4px] px-4 py-4 text-left text-[14px] font-medium transition-all ${ageRestriction === 'parental' ? 'border-[#3659e3] bg-[#f0f2ff] text-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c]'}`}
                 >
                    Parent or guardian needed
                 </button>
              </div>

              {ageRestriction === 'restricted' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                  <h4 className="text-[14px] font-bold text-[#1e0a3c] mb-4">What ages are allowed?</h4>
                  <div className="flex flex-wrap gap-2">
                    {['12+', '13+', '14+', '15+', '16+', '17+', '18+', '19+', '21+'].map(age => (
                      <button 
                        key={age}
                        onClick={() => setSpecificAge(age)}
                        className={`px-4 py-2 text-[14px] font-medium rounded-md border border-[#d2d6df] transition-all ${specificAge === age ? 'bg-[#3659e3] border-[#3659e3] text-white' : 'bg-white hover:border-[#1e0a3c]'}`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {ageRestriction === 'parental' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                  <h4 className="text-[14px] font-bold text-[#1e0a3c] mb-4">What ages need a parent or guardian?</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Under 14', 'Under 16', 'Under 18', 'Under 21'].map(age => (
                      <button 
                        key={age}
                        onClick={() => setSpecificAge(age)}
                        className={`px-4 py-2 text-[14px] font-medium rounded-md border border-[#d2d6df] transition-all ${specificAge === age ? 'bg-[#3659e3] border-[#3659e3] text-white' : 'bg-white hover:border-[#1e0a3c]'}`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>
              )}
           </div>

           <div className="mb-12">
              <h3 className="text-[15px] font-bold text-[#1e0a3c] mb-4">Is there parking at your venue?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                 <button 
                   onClick={() => setParking('free')}
                   className={`border rounded-[4px] px-4 py-4 text-left text-[14px] font-medium transition-all ${parking === 'free' ? 'border-[#3659e3] bg-[#f0f2ff] text-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c]'}`}
                 >
                    Free parking
                 </button>
                 <button 
                   onClick={() => setParking('paid')}
                   className={`border rounded-[4px] px-4 py-4 text-left text-[14px] font-medium transition-all ${parking === 'paid' ? 'border-[#3659e3] bg-[#f0f2ff] text-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c]'}`}
                 >
                    Paid parking
                 </button>
                 <button 
                   onClick={() => setParking('none')}
                   className={`border rounded-[4px] px-4 py-4 text-left text-[14px] font-medium transition-all ${parking === 'none' ? 'border-[#3659e3] bg-[#f0f2ff] text-[#3659e3] ring-1 ring-[#3659e3]' : 'border-[#d2d6df] hover:border-[#1e0a3c] text-[#1e0a3c]'}`}
                 >
                    No parking options
                 </button>
              </div>
           </div>

           <div className="flex justify-center border-t border-[#eeeff2] pt-8">
              <button 
                className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[15px] px-10 py-3 rounded-[4px] transition-colors shadow-sm active:scale-95" 
                onClick={handleSave}
              >
                 Add to event
              </button>
           </div>
         </div>
      </div>
    </div>
  );
};
