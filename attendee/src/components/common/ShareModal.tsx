import React from 'react';
import { X, Facebook, Twitter, Mail, Copy, MessageCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  eventUrl: string;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, eventTitle, eventUrl }) => {
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(eventUrl);
    showToast('Link copied to clipboard!', 'success');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1e0a3cd9] backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-[540px] rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-[17px] font-bold text-[#1e0a3c] w-full text-center">Share with friends</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors absolute right-4"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center justify-center gap-6 py-10">
          <button className="w-12 h-12 border border-black rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Facebook className="w-6 h-6 text-[#1e0a3c]" />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
            <MessageCircle className="w-6 h-6 text-[#1e0a3c]" />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
            <Twitter className="w-6 h-6 text-[#1e0a3c]" />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
            <Mail className="w-6 h-6 text-[#1e0a3c]" />
          </button>
        </div>

        {/* Link Input */}
        <div className="px-10 pb-12">
          <div className="relative border border-gray-300 rounded-[2px] p-3 flex items-center justify-between">
            <div className="flex-1 min-w-0 mr-4">
              <label className="block text-[11px] text-gray-500 uppercase font-bold tracking-wider mb-0.5">
                Event URL
              </label>
              <p className="text-[13px] text-[#1e0a3c] truncate font-medium">
                {eventUrl}
              </p>
            </div>
            <button 
              onClick={handleCopyLink}
              className="p-2 hover:bg-gray-50 rounded transition-colors flex-shrink-0"
              title="Copy link"
            >
              <Copy className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
