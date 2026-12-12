import React from 'react';

const PersonalDataPage: React.FC = () => {
  return (
    <div className="max-w-7xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Request Personal Data</h1>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-6" />
      
      <p className="text-[14px] text-black leading-relaxed whitespace-nowrap">
        If you want to request a copy of your personal data from Eventbrite, <a href="#" className="text-blue-600 hover:underline">submit a request in our privacy center</a>. Once there, select "Take Control".
      </p>
    </div>
  );
};

export default PersonalDataPage;
