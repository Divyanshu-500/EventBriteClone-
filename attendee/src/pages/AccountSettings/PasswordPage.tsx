import React, { useState } from 'react';
import { X } from 'lucide-react';

const PasswordPage: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [buttonText, setButtonText] = useState('Set password');

  const handleSetPassword = () => {
    setShowBanner(true);
    setButtonText('Resend Email');
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {showBanner && (
        <div className="bg-[#108548] text-white text-[14px] px-6 py-3 flex justify-between items-center w-full animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="font-medium">We just sent you an email to set your password.</p>
          <X 
            className="w-4 h-4 cursor-pointer hover:opacity-80 transition-opacity" 
            onClick={() => setShowBanner(false)}
          />
        </div>
      )}

      <div className="max-w-2xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
        <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Set password</h1>
        <div className="h-[1px] bg-[#eeedf2] w-full mb-8" />
        
        <p className="text-[13.5px] text-black mb-5">
          A password has not been set for your account.
        </p>

        <button
          onClick={handleSetPassword}
          className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold px-6 py-2.5 rounded-[4px] text-[14px] shadow-sm transition-colors"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default PasswordPage;
