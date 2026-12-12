import React from 'react';

interface FacebookLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FacebookLoginModal: React.FC<FacebookLoginModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-[500px] rounded-lg shadow-2xl overflow-hidden flex flex-col items-center pt-10 pb-6 px-4 animate-in fade-in zoom-in duration-200">
        {/* Facebook Logo */}
        <div className="mb-6">
          <svg viewBox="0 0 512 512" className="w-16 h-16">
            <path fill="#1877f2" d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256c0 127.9 93.8 233.8 216 253V329.1h-63.1V256H216v-55.7c0-62.2 37-96.6 93.8-96.6 27.2 0 55.7 4.9 55.7 4.9v61.2h-31.3c-30.8 0-40.4 19.1-40.4 38.7V256h69l-11 73.1h-58V509C418.2 489.8 512 383.9 512 256z"/>
          </svg>
        </div>

        <h2 className="text-[#1c1e21] text-[20px] font-bold mb-6">Log in to Facebook</h2>

        <div className="w-full max-w-[400px] space-y-4 mb-4">
          <input 
            type="text" 
            placeholder="Email address or mobile number"
            className="w-full h-[52px] border border-[#dddfe2] rounded-md px-4 text-[17px] focus:outline-none focus:border-[#1877f2] focus:ring-1 focus:ring-[#1877f2] placeholder-[#8d949e]"
          />
          <input 
            type="password" 
            placeholder="Password"
            className="w-full h-[52px] border border-[#dddfe2] rounded-md px-4 text-[17px] focus:outline-none focus:border-[#1877f2] focus:ring-1 focus:ring-[#1877f2] placeholder-[#8d949e]"
          />
        </div>

        <button className="w-full max-w-[400px] h-[48px] bg-[#1877f2] hover:bg-[#166fe5] text-white font-bold text-[20px] rounded-md transition-colors mb-4">
          Log in
        </button>

        <a href="#" className="text-[#1877f2] text-[14px] hover:underline mb-8">
          Forgotten password?
        </a>

        <div className="w-full max-w-[400px] h-[1px] bg-[#dddfe2] mb-8" />

        <button className="w-auto px-4 h-[44px] border border-[#1877f2] text-[#1877f2] font-bold text-[17px] rounded-md hover:bg-[#f0f2f5] transition-colors mb-8">
          Create new account
        </button>

        <div className="flex items-center gap-1 opacity-60">
          <span className="text-[12px] font-bold text-[#4b4f56]">Meta</span>
        </div>
      </div>
    </div>
  );
};

export default FacebookLoginModal;
