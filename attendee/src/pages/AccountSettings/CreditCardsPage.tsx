import React from 'react';
import { Info } from 'lucide-react';

const CreditCardsPage: React.FC = () => {
  return (
    <div className="max-w-4xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Credit/Debit Cards</h1>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-8" />
      
      <div className="bg-[#eeedf2] rounded-[2px] px-6 py-3.5 flex items-center gap-4">
        <Info className="w-4 h-4 text-[#39364f]" />
        <p className="text-[14px] text-[#39364f]">
          You currently don't have any debit or credit cards saved.
        </p>
      </div>
    </div>
  );
};

export default CreditCardsPage;
