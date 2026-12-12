import React from 'react';

interface AppleLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppleLoginModal: React.FC<AppleLoginModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 px-4">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative bg-[#f5f5f7] w-full max-w-[650px] min-h-[600px] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-white px-6 h-[52px] flex items-center justify-between border-b border-[#d2d2d7]">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 384 512" className="w-4 h-4 text-black">
              <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41-84.5-41.9-38.9-.9-74.3 25.9-94.2 25.9-19.1 0-51.5-22.1-82.6-21.3C66.1 147.7 28.1 176.4 10.1 216c-37.4 82.8-9.8 206.5 26.6 259.4 17.9 25.9 39.5 54.8 67.4 53.8 27.2-1 37.5-17.6 70.4-17.6 32.8 0 42.1 17.6 70.4 16.6 28.5-1 48.7-25.9 66.5-51.9 20.6-30.1 29.1-59.2 29.5-60.7-.8-.3-56.9-21.9-57.2-86.9zM228.8 95.8c17.6-21.7 29.4-51.8 26.2-81.8-25.8 1-56.9 17.1-75.4 38.6-16.7 19.3-31.2 50.3-27.4 79.1 28.7 2.2 58.9-14.8 76.6-35.9z" />
            </svg>
            <span className="text-[17px] font-semibold text-[#1d1d1f]">Apple Account</span>
          </div>
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#86868b] cursor-pointer">
            <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6"/>
          </svg>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-white flex flex-col items-center pt-16 px-12 pb-12">
          {/* Wave/Eventbrite Logo placeholder as seen in screenshot */}
          <div className="mb-8 w-20 h-20 bg-[#fff5f0] rounded-2xl flex items-center justify-center p-4">
             <div className="w-full h-full bg-[#ff5314] rounded-lg opacity-80 rotate-45" />
          </div>

          <h2 className="text-[24px] font-semibold text-[#1d1d1f] text-center mb-10 max-w-[400px]">
            Use your Apple Account to sign in to Eventbrite.
          </h2>

          <div className="w-full max-w-[420px] mb-8">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Email or Phone Number"
                className="w-full h-[56px] border border-[#d2d2d7] rounded-xl px-4 text-[17px] focus:outline-none focus:border-[#0066cc] focus:ring-2 focus:ring-[#c6e1ff] transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col items-center mb-12">
            <div className="flex items-center gap-1 mb-3">
              <div className="w-6 h-6 bg-[#007aff] rounded-full flex items-center justify-center">
                 <svg viewBox="0 0 24 24" className="w-4 h-4 text-white">
                    <path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                 </svg>
              </div>
              <div className="w-6 h-6 bg-[#007aff] rounded-full -ml-3 border-2 border-white flex items-center justify-center">
                 <svg viewBox="0 0 24 24" className="w-4 h-4 text-white">
                    <path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                 </svg>
              </div>
            </div>
            <p className="text-[12px] text-[#86868b] text-center max-w-[400px] leading-relaxed">
              In setting up Sign In with Apple, information about your interactions with Apple and this device may be used by Apple to help prevent fraud. <a href="#" className="text-[#0066cc] hover:underline">See how your data is managed...</a>
            </p>
          </div>

          <div className="w-full max-w-[420px] grid grid-cols-2 gap-3 mb-12">
            <button className="h-[44px] bg-[#007aff] hover:bg-[#0066cc] text-white font-medium text-[17px] rounded-xl transition-colors">
              Continue
            </button>
            <button className="h-[44px] bg-black hover:bg-[#1d1d1f] text-white font-medium text-[17px] rounded-xl flex items-center justify-center gap-2 transition-colors">
              <svg viewBox="0 0 384 512" className="w-4 h-4">
                <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41-84.5-41.9-38.9-.9-74.3 25.9-94.2 25.9-19.1 0-51.5-22.1-82.6-21.3C66.1 147.7 28.1 176.4 10.1 216c-37.4 82.8-9.8 206.5 26.6 259.4 17.9 25.9 39.5 54.8 67.4 53.8 27.2-1 37.5-17.6 70.4-17.6 32.8 0 42.1 17.6 70.4 16.6 28.5-1 48.7-25.9 66.5-51.9 20.6-30.1 29.1-59.2 29.5-60.7-.8-.3-56.9-21.9-57.2-86.9zM228.8 95.8c17.6-21.7 29.4-51.8 26.2-81.8-25.8 1-56.9 17.1-75.4 38.6-16.7 19.3-31.2 50.3-27.4 79.1 28.7 2.2 58.9-14.8 76.6-35.9z" />
              </svg>
              Sign in with iPhone
            </button>
            <div className="col-span-2 text-center mt-1">
               <p className="text-[12px] text-[#86868b]">Requires a device with iOS 17 or later.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#f5f5f7] px-8 py-6 text-center border-t border-[#d2d2d7]">
          <p className="text-[12px] text-[#86868b] leading-5">
            Copyright © 2026 Apple Inc. All rights reserved.<br/>
            <a href="#" className="hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppleLoginModal;
