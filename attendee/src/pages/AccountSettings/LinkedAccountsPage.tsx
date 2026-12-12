import React, { useState } from 'react';
import FacebookLoginModal from './FacebookLoginModal';
import AppleLoginModal from './AppleLoginModal';
import GoogleLoginModal from './GoogleLoginModal';

const LinkedAccountsPage: React.FC = () => {
  const [isFacebookModalOpen, setIsFacebookModalOpen] = useState(false);
  const [isAppleModalOpen, setIsAppleModalOpen] = useState(false);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);

  const accounts = [
    {
      name: 'Facebook',
      logo: (
        <svg viewBox="0 0 512 512" className="w-8 h-8 lg:w-10 lg:h-10">
          <path fill="#1877f2" d="M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256c0 127.9 93.8 233.8 216 253V329.1h-63.1V256H216v-55.7c0-62.2 37-96.6 93.8-96.6 27.2 0 55.7 4.9 55.7 4.9v61.2h-31.3c-30.8 0-40.4 19.1-40.4 38.7V256h69l-11 73.1h-58V509C418.2 489.8 512 383.9 512 256z" />
        </svg>
      )
    },
    {
      name: 'Apple',
      logo: (
        <svg viewBox="0 0 384 512" className="w-8 h-8 lg:w-10 lg:h-10">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41-84.5-41.9-38.9-.9-74.3 25.9-94.2 25.9-19.1 0-51.5-22.1-82.6-21.3C66.1 147.7 28.1 176.4 10.1 216c-37.4 82.8-9.8 206.5 26.6 259.4 17.9 25.9 39.5 54.8 67.4 53.8 27.2-1 37.5-17.6 70.4-17.6 32.8 0 42.1 17.6 70.4 16.6 28.5-1 48.7-25.9 66.5-51.9 20.6-30.1 29.1-59.2 29.5-60.7-.8-.3-56.9-21.9-57.2-86.9zM228.8 95.8c17.6-21.7 29.4-51.8 26.2-81.8-25.8 1-56.9 17.1-75.4 38.6-16.7 19.3-31.2 50.3-27.4 79.1 28.7 2.2 58.9-14.8 76.6-35.9z" />
        </svg>
      )
    },
    {
      name: 'Google',
      logo: (
        <svg viewBox="0 0 48 48" className="w-8 h-8 lg:w-10 lg:h-10">
          <path fill="#fbc02d" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
          <path fill="#e53935" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
          <path fill="#4caf50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
          <path fill="#1565c0" d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
        </svg>
      )
    },
  ];

  return (
    <div className="max-w-4xl lg:ml-20 px-4 md:px-8 pt-20 pb-12">
      <h1 className="text-[32px] font-black text-[#1e0a3c] tracking-tight mb-2">Linked Accounts</h1>
      <p className="text-[13.5px] text-black font-medium mb-4">Manage your social logins</p>

      <div className="h-[1px] bg-[#eeedf2] w-full mb-0" />

      <div className="flex flex-col">
        {/* Row 1: Facebook and Apple */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 border-b border-[#dbdae3] w-full">
          {accounts.slice(0, 2).map((account, index) => (
            <div
              key={index}
              className={`flex justify-between items-center py-5 w-full transition-colors cursor-pointer hover:bg-gray-50`}
              onClick={() => {
                if (account.name === 'Facebook') setIsFacebookModalOpen(true);
                if (account.name === 'Apple') setIsAppleModalOpen(true);
              }}
            >
              <div className="flex items-center gap-6">
                {account.logo}
                <span className="text-[17px] text-[#39364f] font-medium">
                  {account.name}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[14px] text-[#6f7287] font-medium">Not Connected</span>
                <div className="w-[44px] h-[22px] bg-[#eeedf2] rounded-full relative cursor-pointer">
                  <div className="absolute left-[2px] top-[2px] w-[18px] h-[18px] bg-white rounded-full shadow-sm" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Google */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 border-b border-[#dbdae3] w-full">
          {accounts.slice(2, 3).map((account, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-5 w-full cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setIsGoogleModalOpen(true)}
            >
              <div className="flex items-center gap-6">
                {account.logo}
                <span className="text-[17px] text-[#39364f] font-medium">
                  {account.name}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[14px] text-[#6f7287] font-medium">Not Connected</span>
                <div className="w-[44px] h-[22px] bg-[#eeedf2] rounded-full relative cursor-pointer">
                  <div className="absolute left-[2px] top-[2px] w-[18px] h-[18px] bg-white rounded-full shadow-sm" />
                </div>
              </div>
            </div>
          ))}
          {/* Empty column to maintain grid structure */}
          <div className="hidden lg:block w-full" />
        </div>
      </div>
      
      <FacebookLoginModal 
        isOpen={isFacebookModalOpen} 
        onClose={() => setIsFacebookModalOpen(false)} 
      />
      <AppleLoginModal 
        isOpen={isAppleModalOpen} 
        onClose={() => setIsAppleModalOpen(false)} 
      />
      <GoogleLoginModal 
        isOpen={isGoogleModalOpen} 
        onClose={() => setIsGoogleModalOpen(false)} 
      />
    </div>
  );
};

export default LinkedAccountsPage;
