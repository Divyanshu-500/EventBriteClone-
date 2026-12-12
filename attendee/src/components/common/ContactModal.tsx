import React, { useState } from 'react';
import { X, Send, User, MessageSquare } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  organizerName: string;
  eventTitle?: string;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, organizerName, eventTitle }) => {
  const { showToast } = useToast();
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState(eventTitle ? `Question about: ${eventTitle}` : '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Message sent to organizer!', 'success');
      onClose();
      setMessage('');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-[#d1410c]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Contact Organizer</h2>
              <p className="text-xs text-gray-500">{organizerName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700">Subject</label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What would you like to ask?"
              className="w-full rounded-xl border border-gray-300 p-3 text-sm focus:border-[#d1410c] outline-none transition-colors"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700">Message</label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              rows={5}
              className="w-full rounded-xl border border-gray-300 p-3 text-sm focus:border-[#d1410c] outline-none transition-colors resize-none"
              required
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#d1410c] text-white font-bold py-3 rounded-xl hover:bg-[#b83509] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Send Message
                </>
              )}
            </button>
          </div>
          <p className="text-[10px] text-gray-400 text-center">
            Your message will be sent directly to the organizer. They will respond to your email.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
