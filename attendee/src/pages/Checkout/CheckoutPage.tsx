import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Clock, CreditCard, Lock, CheckCircle, Info, ChevronRight, User, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Booking, TicketType } from '../../types';

const CheckoutPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const { quantities, totalPrice, tickets, eventTitle } = location.state || {};

  const [step, setStep] = useState(1);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [contactInfo, setContactInfo] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    confirmEmail: user?.email || '',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    zip: '',
  });

  useEffect(() => {
    if (!location.state || !eventId) {
      navigate('/');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev: number) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [eventId, location.state, navigate]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContactInfo({ ...contactInfo, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (step === 1) {
      if (!contactInfo.firstName || !contactInfo.lastName || !contactInfo.email) {
        showToast('Please fill in all required fields', 'warning');
        return;
      }
      if (contactInfo.email !== contactInfo.confirmEmail) {
        showToast('Emails do not match', 'error');
        return;
      }
    }
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
      
      const newBooking: Booking = {
        id: orderId,
        eventId: eventId!,
        eventTitle: eventTitle,
        eventDate: location.state.eventDate,
        eventTime: location.state.eventTime,
        eventLocation: location.state.eventLocation,
        eventVenue: location.state.eventVenue,
        eventImage: location.state.eventImage,
        userId: user?.id || 'guest',
        tickets: Object.entries(quantities)
          .filter(([_, qty]) => (qty as number) > 0)
          .map(([tid, qty]) => {
            const ticket = tickets.find((t: TicketType) => t.id === tid);
            return {
              ticketId: tid,
              ticketName: ticket?.name || 'General Admission',
              quantity: qty as number,
              price: ticket?.price || 0
            };
          }),
        totalAmount: totalPrice,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=EB-${orderId}`
      };

      // Save to localStorage
      const existingBookings = JSON.parse(localStorage.getItem('eb_bookings') || '[]');
      localStorage.setItem('eb_bookings', JSON.stringify([newBooking, ...existingBookings]));

      setIsProcessing(false);
      showToast('Order placed successfully!', 'success');
      navigate(`/booking-confirmation/${orderId}`, { state: { booking: newBooking } });
    }, 2000);
  };

  if (!location.state) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Checkout Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-2xl font-black text-[#d1410c] tracking-tighter">eventbrite</Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              Secure checkout
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 rounded-full border border-orange-100">
              <Clock className="w-4 h-4 text-[#d1410c]" />
              <span className="text-sm font-bold text-[#d1410c] font-mono">{formatTime(timeLeft)}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column - Main Flow */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Timer Bar */}
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Clock className="w-5 h-5 text-[#d1410c]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Time left</p>
                    <p className={`text-xl font-black tabular-nums ${timeLeft < 60 ? 'text-red-600 animate-pulse' : 'text-gray-900'}`}>
                      {formatTime(timeLeft)}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-xs text-orange-700 font-medium">Please complete your order within 10 minutes.</p>
                  <p className="text-[10px] text-orange-600 mt-0.5">Tickets are reserved for you.</p>
                </div>
              </div>
              
              {/* Stepper (Horizontal on mobile, list-like on desktop) */}
              <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                <div className={`flex items-center gap-2 whitespace-nowrap ${step >= 1 ? 'text-[#d1410c] font-bold' : 'text-gray-400'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border ${step >= 1 ? 'bg-[#d1410c] text-white border-[#d1410c]' : 'border-gray-300'}`}>1</span>
                  Contact Information
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <div className={`flex items-center gap-2 whitespace-nowrap ${step >= 2 ? 'text-[#d1410c] font-bold' : 'text-gray-400'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border ${step >= 2 ? 'bg-[#d1410c] text-white border-[#d1410c]' : 'border-gray-300'}`}>2</span>
                  Payment
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <div className={`flex items-center gap-2 whitespace-nowrap ${step >= 3 ? 'text-[#d1410c] font-bold' : 'text-gray-400'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border ${step >= 3 ? 'bg-[#d1410c] text-white border-[#d1410c]' : 'border-gray-300'}`}>3</span>
                  Review
                </div>
              </div>

              {/* Step 1: Contact Info */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <User className="w-6 h-6 text-[#d1410c]" /> Contact Information
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700">First Name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          name="firstName"
                          value={contactInfo.firstName}
                          onChange={handleContactChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                          placeholder="Jane"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700">Last Name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          name="lastName"
                          value={contactInfo.lastName}
                          onChange={handleContactChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div className="space-y-4 mb-8">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700">Email Address <span className="text-red-500">*</span></label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                          <input
                            type="email"
                            name="email"
                            value={contactInfo.email}
                            onChange={handleContactChange}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                            placeholder="jane@example.com"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-gray-700">Confirm Email <span className="text-red-500">*</span></label>
                        <input
                          type="email"
                          name="confirmEmail"
                          value={contactInfo.confirmEmail}
                          onChange={handleContactChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3 mb-8">
                      <Info className="w-5 h-5 text-[#3d5af1] flex-shrink-0" />
                      <p className="text-sm text-[#3d5af1] leading-tight">
                        We'll send your tickets to this email address. Make sure it's correct!
                      </p>
                    </div>

                    <button
                      onClick={nextStep}
                      className="w-full bg-[#d1410c] text-white font-bold py-3 rounded-lg hover:bg-[#b83509] transition-all transform active:scale-95 shadow-lg shadow-orange-200"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <CreditCard className="w-6 h-6 text-[#d1410c]" /> Payment Method
                      </h2>
                      <div className="flex gap-2">
                        <div className="w-8 h-5 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-[8px] font-bold text-gray-400">VISA</div>
                        <div className="w-8 h-5 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-[8px] font-bold text-gray-400">MC</div>
                        <div className="w-8 h-5 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-[8px] font-bold text-gray-400">AE</div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="p-4 border-2 border-[#d1410c] rounded-xl flex items-center gap-4 bg-orange-50/50">
                        <div className="w-5 h-5 rounded-full border-4 border-[#d1410c] bg-white" />
                        <span className="font-bold text-gray-900">Credit or Debit Card</span>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-sm font-bold text-gray-700">Card Number</label>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                            <input
                              type="text"
                              name="cardNumber"
                              value={paymentInfo.cardNumber}
                              onChange={handlePaymentChange}
                              maxLength={19}
                              placeholder="0000 0000 0000 0000"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="col-span-1 space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Expiration</label>
                            <input
                              type="text"
                              name="expiry"
                              value={paymentInfo.expiry}
                              onChange={handlePaymentChange}
                              placeholder="MM/YY"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                            />
                          </div>
                          <div className="col-span-1 space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">CVV</label>
                            <div className="relative">
                              <Lock className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                              <input
                                type="text"
                                name="cvv"
                                value={paymentInfo.cvv}
                                onChange={handlePaymentChange}
                                placeholder="123"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                              />
                            </div>
                          </div>
                          <div className="col-span-1 space-y-1.5">
                            <label className="text-sm font-bold text-gray-700">Zip Code</label>
                            <input
                              type="text"
                              name="zip"
                              value={paymentInfo.zip}
                              onChange={handlePaymentChange}
                              placeholder="00000"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d1410c] focus:border-[#d1410c] outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-gray-100">
                        <button
                          onClick={prevStep}
                          className="flex-1 bg-white border border-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Back
                        </button>
                        <button
                          onClick={nextStep}
                          className="flex-[2] bg-[#d1410c] text-white font-bold py-3 rounded-lg hover:bg-[#b83509] transition-all shadow-lg"
                        >
                          Continue to Review
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-[#d1410c]" /> Review Order
                    </h2>

                    <div className="space-y-6">
                      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-2">Order Information</h3>
                        <p className="text-sm text-gray-600">Tickets will be sent to: <span className="font-bold text-gray-900">{contactInfo.email}</span></p>
                        <p className="text-sm text-gray-600 mt-1">Payment: <span className="font-bold text-gray-900">Card ending in {paymentInfo.cardNumber.slice(-4) || 'XXXX'}</span></p>
                      </div>

                      <div className="space-y-4">
                        <p className="text-xs text-gray-500 leading-relaxed">
                          By clicking "Place Order", I accept the Eventbrite Terms of Service and acknowledge the Privacy Policy. 
                          I agree that Eventbrite may share my information with the event organizer.
                        </p>
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-gray-100">
                        <button
                          onClick={prevStep}
                          disabled={isProcessing}
                          className="flex-1 bg-white border border-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                        >
                          Back
                        </button>
                        <button
                          onClick={handlePlaceOrder}
                          disabled={isProcessing}
                          className="flex-[2] bg-[#d1410c] text-white font-bold py-3 rounded-lg hover:bg-[#b83509] transition-all shadow-lg flex items-center justify-center gap-2"
                        >
                          {isProcessing ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Processing...
                            </>
                          ) : (
                            `Place Order — ${totalPrice === 0 ? 'Free' : `$${totalPrice.toFixed(2)}`}`
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column - Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-3 mb-6">
                    {Object.entries(quantities).map(([tid, qty]) => {
                      if ((qty as number) === 0) return null;
                      const ticket = tickets.find((t: TicketType) => t.id === tid);
                      return (
                        <div key={tid} className="flex justify-between text-sm">
                          <span className="text-gray-600">{qty} x {ticket?.name}</span>
                          <span className="font-medium text-gray-900">{ticket?.price === 0 ? 'Free' : `$${((ticket?.price || 0) * (qty as number)).toFixed(2)}`}</span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="flex justify-between font-bold text-lg text-gray-900 pt-4 border-t border-dashed border-gray-200">
                    <span>Total</span>
                    <span>{totalPrice === 0 ? 'Free' : `$${totalPrice.toFixed(2)}`}</span>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h4 className="text-sm font-bold text-gray-900 mb-2 truncate" title={eventTitle}>{eventTitle}</h4>
                  <p className="text-xs text-gray-500">{location.state.eventDate || 'Date TBD'}{location.state.eventTime ? ` at ${location.state.eventTime}` : ''}</p>
                  <p className="text-xs text-gray-500 mt-1 truncate">{location.state.eventVenue || location.state.eventLocation || 'Location TBD'}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-400">© 2023 Eventbrite. Powered by Antigravity.</p>
        </div>
      </footer>
    </div>
  );
};

export default CheckoutPage;
