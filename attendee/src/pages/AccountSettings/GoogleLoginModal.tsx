import React from 'react';

interface GoogleLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GoogleLoginModal: React.FC<GoogleLoginModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const accounts = [
    { name: 'Rutuja Jadhav', email: 'dj1205476@gmail.com', status: 'Signed out', initial: 'R', bgColor: 'bg-[#0078d4]' },
    { name: 'Rutuja Jadhav', email: 'rdjadhav2583@gmail.com', initial: 'R', bgColor: 'bg-[#5c2d91]' },
    { name: 'Rohan Jadhav', email: 'rohandashrathjadhav7@gmail.com', initial: 'R', bgColor: 'bg-[#008272]' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 px-4">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative bg-[#1f1f1f] w-full max-w-[450px] rounded-xl shadow-2xl overflow-hidden flex flex-col pt-8 pb-4 animate-in fade-in zoom-in duration-200 border border-[#444]">
        {/* Header */}
        <div className="px-8 flex items-center gap-3 mb-8">
           <svg viewBox="0 0 48 48" className="w-5 h-5">
              <path fill="#fbc02d" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
              <path fill="#e53935" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
              <path fill="#4caf50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
              <path fill="#1565c0" d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
           </svg>
           <span className="text-[15px] font-medium text-[#e3e3e3]">Sign in with Google</span>
        </div>

        {/* Brand Icon */}
        <div className="flex flex-col items-center px-8 mb-8">
           <div className="w-16 h-16 bg-[#2d2d2d] rounded-full flex items-center justify-center p-3 mb-6">
              <div className="w-full h-full bg-[#ff5314] rounded-lg opacity-80 rotate-45" />
           </div>
           <h1 className="text-[28px] font-medium text-white mb-2">Sign in</h1>
           <p className="text-[16px] text-[#e3e3e3]">to continue to <span className="text-[#a8c7fa] font-medium">Eventbrite</span></p>
        </div>

        {/* Login Form */}
        <div className="w-full px-8 space-y-6 mb-8">
          <div className="space-y-1">
            <input 
              type="text" 
              placeholder="Email or phone"
              className="w-full h-[56px] bg-[#1f1f1f] border border-[#444] rounded-md px-4 text-white text-[16px] focus:outline-none focus:border-[#a8c7fa] focus:ring-1 focus:ring-[#a8c7fa] placeholder-[#999] transition-all"
            />
            <button className="text-[14px] font-medium text-[#a8c7fa] hover:underline px-0 py-1">
              Forgot email?
            </button>
          </div>

          <p className="text-[14px] text-[#999] leading-relaxed">
            Not your computer? Use a Private window to sign in. <a href="#" className="text-[#a8c7fa] hover:underline">Learn more</a>
          </p>

          <div className="flex items-center justify-between pt-4">
             <button className="text-[#a8c7fa] font-medium text-[14px] hover:bg-[#2d2d2d] px-4 py-2 rounded transition-colors">
                Create account
             </button>
             <button className="bg-[#a8c7fa] hover:bg-[#c2d9fb] text-[#000] font-medium text-[14px] px-8 py-2 rounded transition-colors shadow-lg">
                Next
             </button>
          </div>
        </div>

        {/* Footer Text */}
        <div className="px-8 py-6">
           <p className="text-[12px] text-[#e3e3e3] leading-relaxed">
              Before using this app, you can review Eventbrite's <a href="#" className="text-[#a8c7fa] hover:underline">privacy policy</a> and <a href="#" className="text-[#a8c7fa] hover:underline">terms of service</a>.
           </p>
        </div>

        {/* Bottom Bar */}
        <div className="px-8 py-2 flex items-center justify-between">
           <div className="flex items-center gap-1 cursor-pointer hover:bg-[#2d2d2d] px-2 py-1 rounded transition-colors">
              <span className="text-[12px] text-[#e3e3e3]">English (United States)</span>
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#e3e3e3]">
                 <path fill="currentColor" d="m7 10 5 5 5-5H7z"/>
              </svg>
           </div>
           <div className="flex items-center gap-4">
              <a href="#" className="text-[12px] text-[#e3e3e3] hover:underline">Help</a>
              <a href="#" className="text-[12px] text-[#e3e3e3] hover:underline">Privacy</a>
              <a href="#" className="text-[12px] text-[#e3e3e3] hover:underline">Terms</a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleLoginModal;
