import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/ui/Modal';
import { X } from 'lucide-react';

const ChangeEmailPage: React.FC = () => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSave = () => {
    // In a real app, we would call an API here
    console.log('Changing email to:', newEmail);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-4xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Change Email</h1>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-8" />
      
      <div className="space-y-4">
        <div>
          <h2 className="text-[22px] font-bold text-black mb-1">Account Email Address</h2>
          <p className="text-black text-[15px] font-normal mb-4">{user?.email || 'dj1205476@gmail.com'}</p>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 border border-[#a9a8b3] rounded-[4px] text-[14px] font-semibold text-[#39364f] bg-white hover:bg-[#f8f7fa] transition-colors shadow-sm"
          >
            Change
          </button>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} size="xl" className="rounded-[2px]">
        <div className="p-16 md:p-20">
          <div className="text-center mb-10">
            <h2 className="text-[28px] font-bold text-[#39364f]">Change your email address</h2>
          </div>
          
          <div className="space-y-6 max-w-[360px] mx-auto">
            <div className="flex flex-col relative">
              <label className="absolute -top-[9px] left-3 px-1 bg-white text-[12px] text-[#3d5af1] font-medium z-10">Email address</label>
              <input 
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full border-[1px] border-[#3d5af1] rounded-[2px] px-4 py-3 text-[15px] outline-none"
                placeholder="Email address"
              />
            </div>
            
            <div className="flex flex-col">
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#dbdae3] rounded-[2px] px-4 py-3 text-[15px] outline-none focus:border-[#39364f] transition-colors"
                placeholder="Password"
              />
            </div>
            
            <button 
              onClick={handleSave}
              className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold py-2.5 px-6 rounded-[4px] transition-colors text-[14px] mt-6 ml-0"
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ChangeEmailPage;
