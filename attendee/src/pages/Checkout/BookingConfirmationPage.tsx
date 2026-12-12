import React, { useEffect } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Calendar, MapPin, Printer, Share2, Ticket, ChevronRight, ArrowLeft, Download, Mail } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { Booking } from '../../types';

const BookingConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const booking: Booking | undefined = location.state?.booking;

  useEffect(() => {
    if (!booking && !orderId) {
      navigate('/');
    }
  }, [booking, orderId, navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    showToast('Downloading ticket PDF...', 'info');
  };

  if (!booking) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Confirmation Header */}
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">You're going to this event!</h1>
          <p className="text-lg text-gray-600 mb-8">Your order <span className="font-bold text-gray-900">#{orderId}</span> is confirmed and your tickets have been sent to your email.</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/tickets"
              className="bg-[#d1410c] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#b83509] transition-all shadow-lg flex items-center gap-2"
            >
              <Ticket className="w-5 h-5" /> View My Tickets
            </Link>
            <button 
              onClick={handlePrint}
              className="bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Printer className="w-5 h-5" /> Print Tickets
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left: Event Details & Card */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{booking.eventTitle}</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-[#d1410c]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{booking.eventDate || 'Date TBD'}</p>
                        <p className="text-sm text-gray-500">{booking.eventTime || 'Time TBD'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#d1410c]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{booking.eventVenue || 'Venue TBD'}</p>
                        <p className="text-sm text-gray-500">{booking.eventLocation || 'Location TBD'}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-100 p-6 bg-gray-50">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Tickets</h3>
                  <div className="space-y-2">
                    {booking.tickets.map((t, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-gray-600">{t.quantity} x {t.ticketName}</span>
                        <span className="font-medium text-gray-900">{t.price === 0 ? 'Free' : `$${(t.price * t.quantity).toFixed(2)}`}</span>
                      </div>
                    ))}
                    <div className="pt-2 mt-2 border-t border-dashed border-gray-200 flex justify-between font-bold text-gray-900">
                      <span>Total</span>
                      <span>{booking.totalAmount === 0 ? 'Free' : `$${booking.totalAmount.toFixed(2)}`}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <Link to="/" className="text-[#3d5af1] font-bold flex items-center gap-1 hover:underline">
                  <ArrowLeft className="w-4 h-4" /> Keep Exploring
                </Link>
                <div className="flex items-center gap-3">
                  <button className="text-gray-500 hover:text-gray-700"><Twitter className="w-5 h-5" /></button>
                  <button className="text-gray-500 hover:text-gray-700"><Facebook className="w-5 h-5" /></button>
                  <button className="text-gray-500 hover:text-gray-700"><Share2 className="w-5 h-5" /></button>
                </div>
              </div>
            </div>

            {/* Right: Digital Ticket / QR */}
            <div className="space-y-6">
              <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-inner">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Digital Admission Ticket</h3>
                <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 mb-6">
                  {booking.qrCode ? (
                    <img src={booking.qrCode} alt="Ticket QR Code" className="w-40 h-40" />
                  ) : (
                    <div className="w-40 h-40 bg-gray-100 animate-pulse flex items-center justify-center">
                      <Ticket className="w-12 h-12 text-gray-300" />
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-lg font-black text-gray-900">EB-{orderId}</p>
                  <p className="text-xs text-gray-500">Scan this code at the event entrance</p>
                </div>

                <div className="w-full h-px bg-gray-100 my-8 relative">
                   <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full border border-gray-100" />
                   <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gray-50 rounded-full border border-gray-100" />
                </div>

                <div className="w-full flex gap-4">
                  <button 
                    onClick={handleDownload}
                    className="flex-1 flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <Download className="w-5 h-5 text-[#3d5af1]" />
                    <span className="text-xs font-bold text-gray-700">Download PDF</span>
                  </button>
                  <button 
                    className="flex-1 flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-100"
                  >
                    <Mail className="w-5 h-5 text-[#3d5af1]" />
                    <span className="text-xs font-bold text-gray-700">Email Me</span>
                  </button>
                </div>
              </div>

              <div className="bg-[#3d5af1]/5 border border-[#3d5af1]/10 rounded-xl p-6">
                <h4 className="text-sm font-bold text-[#3d5af1] mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Next Steps
                </h4>
                <ul className="text-xs text-[#3d5af1]/80 space-y-2 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-[#3d5af1] font-bold">•</span>
                    Check your email for the confirmation message.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#3d5af1] font-bold">•</span>
                    Add this event to your calendar.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#3d5af1] font-bold">•</span>
                    Check the organizer's page for any updates.
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </main>

      <footer className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500 mb-4">Eventbrite brings people together through live experiences.</p>
          <p className="text-xs text-gray-400">© 2023 Eventbrite. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// Social Icon placeholders
const Twitter = ({ className }: { className: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
);
const Facebook = ({ className }: { className: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);

export default BookingConfirmationPage;
