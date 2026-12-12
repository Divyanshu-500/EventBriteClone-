import React from 'react';

const Promotions: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8f9fa] px-6">
      <h1
        className="text-[28px] md:text-[64px] font-[800] text-[#2E1A47] mb-4 tracking-tighter text-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Promotion Page
      </h1>
      <p className="text-[18px] md:text-[22px] text-[#6f7287] font-medium text-center max-w-[500px]">
        This is a remaining page that will be updated soon. Stay tuned for new features!
      </p>
    </div>
  );
};

export default Promotions;
