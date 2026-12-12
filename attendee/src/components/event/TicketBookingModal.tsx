import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Clock, CheckCircle, ChevronRight, Download, Mail, Share2, Twitter, Facebook, ArrowLeft, Ticket, Heart, CreditCard } from 'lucide-react';
import { TicketType, Event, Booking } from '../../types';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

interface TicketBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event;
  viewBooking?: Booking & { attendeeDetails: any[] };
}

const TicketBookingModal: React.FC<TicketBookingModalProps> = ({
  isOpen,
  onClose,
  event: initialEvent,
  viewBooking
}) => {
  const event = viewBooking ? {
    id: viewBooking.eventId,
    title: viewBooking.eventTitle,
    date: viewBooking.eventDate || '',
    time: viewBooking.eventTime || '',
    location: viewBooking.eventLocation || '',
    venue: viewBooking.eventVenue || '',
    image: viewBooking.eventImage || '',
    organizerName: viewBooking.organizerName || 'Organizer',
    tickets: viewBooking.tickets.map(t => ({ id: t.ticketId, name: t.ticketName, price: t.price, quantity: 100 }))
  } as Event : initialEvent;

  const tickets = (event.tickets && event.tickets.length > 0)
    ? event.tickets
    : [{ id: 'default-free', name: 'General Admission', price: 0, quantity: 100, sold: 0, isVisible: true }];

  const [step, setStep] = useState(viewBooking ? 4 : 1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(480); // 8 minutes
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(tickets.map(t => [t.id, 0]))
  );
  const [orderDetails, setOrderDetails] = useState<(Booking & { attendeeDetails: any[] }) | null>(viewBooking || null);
  const { showToast } = useToast();
  const { user, addNotification } = useAuth();
  const [attendees, setAttendees] = useState<Array<{ firstName: string, lastName: string, email: string, ticketName: string, ticketId: string }>>(
    viewBooking?.attendeeDetails || []
  );
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });

  const totalTickets = orderDetails
    ? orderDetails.tickets.reduce((a, b) => a + b.quantity, 0)
    : Object.values(quantities).reduce((a, b) => a + b, 0);
  const totalPrice = orderDetails
    ? orderDetails.totalAmount
    : tickets.reduce((sum, t) => sum + (quantities[t.id] || 0) * t.price, 0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (viewBooking) {
        setOrderDetails(viewBooking);
        setStep(4);
        setAttendees(viewBooking.attendeeDetails || []);
      } else {
        setStep(1);
        setOrderDetails(null);
      }
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, viewBooking]);

  useEffect(() => {
    if (isOpen && step === 2) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen, step]);

  if (!isOpen) return null;

  const updateQty = (id: string, delta: number) => {
    const ticket = tickets.find(t => t.id === id)!;
    const curr = quantities[id] || 0;
    const avail = ticket.quantity - (ticket.sold || 0);
    const next = Math.max(0, Math.min(curr + delta, ticket.maxPerOrder || 10, avail));
    setQuantities(prev => ({ ...prev, [id]: next }));
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleRegister = () => {
    if (step === 1) {
      if (totalTickets === 0) {
        showToast('Please select at least one ticket', 'warning');
        return;
      }

      // Initialize attendees list
      const initialAttendees: typeof attendees = [];
      Object.entries(quantities).forEach(([tid, qty]) => {
        const t = tickets.find(ticket => ticket.id === tid);
        for (let i = 0; i < qty; i++) {
          initialAttendees.push({
            firstName: i === 0 ? user?.name.split(' ')[0] || '' : '',
            lastName: i === 0 ? user?.name.split(' ').slice(1).join(' ') || '' : '',
            email: i === 0 ? user?.email || '' : '',
            ticketName: t?.name || 'General Admission',
            ticketId: tid
          });
        }
      });
      setAttendees(initialAttendees);
      setStep(2);
    } else if (step === 2) {
      const incomplete = attendees.some(a => !a.firstName || !a.lastName || !a.email);
      if (incomplete) {
        showToast('Please fill in all required fields for all tickets', 'warning');
        return;
      }
      // For paid events, show the payment form step
      if (totalPrice > 0 && !showPaymentForm) {
        setShowPaymentForm(true);
        return;
      }
      // Validate card if paid with card
      if (totalPrice > 0 && paymentMethod === 'card') {
        if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv || !cardDetails.name) {
          showToast('Please fill in all payment details', 'warning');
          return;
        }
      }
      setIsProcessing(true);
      // Simulate booking
      setTimeout(() => {
        const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
        const booking: Booking & { attendeeDetails: typeof attendees } = {
          id: orderId,
          eventId: event.id,
          eventTitle: event.title,
          eventDate: event.date,
          eventTime: event.time,
          eventLocation: event.location,
          eventVenue: event.venue,
          eventImage: event.image,
          organizerName: event.organizerName || event.organizer?.name || 'Organizer',
          userId: user?.id || 'guest',
          tickets: Object.entries(quantities)
            .filter(([_, qty]) => qty > 0)
            .map(([tid, qty]) => {
              const t = tickets.find(ticket => ticket.id === tid);
              return {
                ticketId: tid,
                ticketName: t?.name || 'General Admission',
                quantity: qty,
                price: t?.price || 0
              };
            }),
          totalAmount: totalPrice,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          attendeeDetails: attendees
        };

        // SAVE TO LOCAL STORAGE
        const existing = JSON.parse(localStorage.getItem('eb_bookings') || '[]');
        localStorage.setItem('eb_bookings', JSON.stringify([booking, ...existing]));
        addNotification('Order Confirmed', `Your tickets for "${event.title}" are secured!`, 'success');

        setOrderDetails(booking as any);
        setIsProcessing(false);
        setStep(3);
      }, 1500);
    }
  };

  const handleDownload = () => {
    showToast('Downloading your tickets...', 'success');
    setTimeout(() => {
      window.print();
    }, 1000);
  };

  const handleCancelOrder = () => {
    if (!orderDetails) return;
    // Removed window.confirm to avoid browser environment blockages
    const existing = JSON.parse(localStorage.getItem('eb_bookings') || '[]');
    const updated = existing.map((b: any) =>
      b.id === orderDetails.id ? { ...b, status: 'cancelled' } : b
    );
    localStorage.setItem('eb_bookings', JSON.stringify(updated));
    setOrderDetails({ ...orderDetails, status: 'cancelled' });
    showToast('Order cancelled successfully', 'success');
    addNotification('Order Cancelled', `Your order for "${orderDetails.eventTitle}" has been cancelled.`, 'warning');
  };

  const updateAttendee = (index: number, field: string, value: string) => {
    const newAttendees = [...attendees];
    newAttendees[index] = { ...newAttendees[index], [field]: value };
    setAttendees(newAttendees);
  };

  const handleClose = () => {
    setStep(1);
    setQuantities(Object.fromEntries((event.tickets || []).map(t => [t.id, 0])));
    setAttendees([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center pt-[64px] sm:pt-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-5xl h-full sm:h-[90vh] sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row animate-in zoom-in-95 duration-300">

        {/* Left Side - Main Content */}
        <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden border-r border-gray-100 relative">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="text-center flex-1">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 truncate px-4">{event.title}</h2>
              <p className="text-xs text-gray-500 mt-1">{event.date} • {event.time}</p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors absolute right-4 sm:right-6"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Stepper Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8">
            {step === 1 && (
              <div className="space-y-6 animate-in slide-in-from-left duration-300">
                {tickets.map(ticket => (
                  <div key={ticket.id} className="p-5 border-2 border-gray-100 rounded-2xl hover:border-blue-500/30 transition-all group">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{ticket.name}</h3>
                        <p className="text-sm font-bold text-gray-800 mt-1">
                          {ticket.price === 0 ? 'Free' : `$${ticket.price.toFixed(2)}`}
                        </p>
                        {ticket.saleEnds && (
                          <p className="text-xs text-gray-400 mt-2">Sales end on {ticket.saleEnds}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl">
                        <button
                          onClick={() => updateQty(ticket.id, -1)}
                          disabled={quantities[ticket.id] === 0}
                          className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition-all shadow-sm"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-bold text-lg">{quantities[ticket.id] || 0}</span>
                        <button
                          onClick={() => updateQty(ticket.id, 1)}
                          disabled={(quantities[ticket.id] || 0) >= (ticket.maxPerOrder || 10)}
                          className="w-10 h-10 rounded-lg bg-blue-600 border border-blue-600 flex items-center justify-center hover:bg-blue-700 text-white transition-all shadow-sm shadow-blue-200"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-4 mt-8 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                    <span>Powered by</span>
                    <span className="font-black text-gray-600 tracking-tighter">eventbrite</span>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex-1 h-px bg-gray-100" />
                    <div className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 text-sm text-gray-600">
                      <span>Language:</span>
                      <span className="font-bold flex items-center gap-1">English (US) <ChevronRight className="w-3 h-3 rotate-90" /></span>
                    </div>
                    <div className="flex-1 h-px bg-gray-100" />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && !showPaymentForm && (
              <div className="space-y-8 animate-in slide-in-from-right duration-300">
                <div className="flex items-center gap-1 justify-center py-2 bg-gray-50 rounded-lg border border-gray-100">
                  <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Time left</span>
                  <span className="text-sm font-black text-gray-900 font-mono tracking-tighter ml-1">{formatTime(timeLeft)}</span>
                </div>

                <div className="space-y-10">
                  {attendees.map((attendee, idx) => (
                    <div key={idx} className="space-y-6 pb-8 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900">Ticket {idx + 1} - {attendee.ticketName}</h3>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase">Attendee {idx + 1}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">First name <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all uppercase placeholder:normal-case"
                            value={attendee.firstName}
                            onChange={(e) => updateAttendee(idx, 'firstName', e.target.value)}
                            placeholder="First Name"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Last name <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all uppercase placeholder:normal-case"
                            value={attendee.lastName}
                            onChange={(e) => updateAttendee(idx, 'lastName', e.target.value)}
                            placeholder="Last Name"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Email address <span className="text-red-500">*</span></label>
                        <input
                          type="email"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                          value={attendee.email}
                          onChange={(e) => updateAttendee(idx, 'email', e.target.value)}
                          placeholder="Email Address"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="space-y-3 pt-4">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input type="checkbox" defaultChecked className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">Keep me updated on more events and news from this event organizer.</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input type="checkbox" className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">Send me emails about the best events happening nearby or online.</span>
                    </label>
                  </div>


                  {totalPrice > 0 && (
                    <div className="space-y-4 pt-6 mt-6">
                      <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Pay with</h3>
                      <div className="space-y-4">
                        <button
                          onClick={() => setPaymentMethod('card')}
                          className={`w-full flex items-center gap-4 p-4 border rounded-[4px] transition-colors text-left relative ${paymentMethod === 'card' ? 'border-2 border-blue-600' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                          <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-gray-900' : 'text-gray-500'}`} />
                          <span className="font-medium text-gray-900">Credit or debit card</span>
                          {paymentMethod === 'card' && <div className="absolute right-4 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-[0_0_0_1px_#2563eb]" />}
                        </button>

                        <button
                          onClick={() => setPaymentMethod('paypal')}
                          className={`w-full flex items-center gap-4 p-4 border rounded-[4px] transition-colors text-left relative ${paymentMethod === 'paypal' ? 'border-2 border-blue-600' : 'border-gray-200 hover:border-gray-300'}`}
                        >
                          <div className="w-8 h-8 flex justify-center items-center text-blue-800 font-extrabold italic text-2xl mr-4 mix-blend-multiply">
                            P<span className="text-blue-500 -ml-2 mix-blend-multiply">P</span>
                          </div>
                          <span className="font-medium text-gray-900">PayPal</span>
                          {paymentMethod === 'paypal' && <div className="absolute right-4 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-[0_0_0_1px_#2563eb]" />}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="pt-8 pb-4">
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                      By selecting {totalPrice > 0 ? 'Place Order' : 'Register'}, I agree to the <a href="#" className="text-blue-600 hover:underline hover:text-blue-800">Eventbrite Terms of Service</a>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && showPaymentForm && (
              <div className="space-y-8 animate-in slide-in-from-right duration-300">
                <div>
                  <button onClick={() => setShowPaymentForm(false)} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 mb-4">
                    <ArrowLeft className="w-4 h-4" /> Back to billing
                  </button>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">Payment</h2>
                  <p className="text-sm text-gray-500 mt-1">Total: <span className="font-bold text-gray-900">${totalPrice.toFixed(2)}</span></p>
                </div>
                {paymentMethod === 'card' ? (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Name on card <span className="text-red-500">*</span></label>
                      <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Full name as on card" value={cardDetails.name} onChange={e => setCardDetails(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Card number <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="text" className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono tracking-widest" placeholder="1234 5678 9012 3456" maxLength={19} value={cardDetails.number} onChange={e => { const v = e.target.value.replace(/\D/g, '').slice(0, 16); const fmt = v.match(/.{1,4}/g)?.join(' ') || v; setCardDetails(p => ({ ...p, number: fmt })); }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Expiry <span className="text-red-500">*</span></label>
                        <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono" placeholder="MM / YY" maxLength={7} value={cardDetails.expiry} onChange={e => { const v = e.target.value.replace(/\D/g, '').slice(0, 4); const fmt = v.length > 2 ? `${v.slice(0, 2)} / ${v.slice(2)}` : v; setCardDetails(p => ({ ...p, expiry: fmt })); }} />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">CVV <span className="text-red-500">*</span></label>
                        <input type="password" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono" placeholder="•••" maxLength={4} value={cardDetails.cvv} onChange={e => { const v = e.target.value.replace(/\D/g, '').slice(0, 4); setCardDetails(p => ({ ...p, cvv: v })); }} />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-100 rounded-xl">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <p className="text-xs text-green-700 font-medium">Your payment info is encrypted and secure.</p>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-blue-200 rounded-2xl p-8 flex flex-col items-center text-center bg-blue-50/50">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <span className="text-3xl font-extrabold italic text-blue-800">P<span className="text-blue-500 -ml-1">P</span></span>
                    </div>
                    <h3 className="font-black text-xl text-gray-900 mb-2">Continue with PayPal</h3>
                    <p className="text-sm text-gray-500 mb-4">You'll complete payment of <span className="font-bold text-gray-800">${totalPrice.toFixed(2)}</span> via PayPal.</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>256-bit SSL encrypted</span>
                    </div>
                  </div>
                )}
                <p className="text-xs text-gray-400">
                  By clicking Place Order, I agree to the <a href="#" className="text-blue-600 hover:underline">Eventbrite Terms of Service</a>
                </p>
              </div>
            )}

            {step === 3 && orderDetails && (
              <div className="space-y-8 animate-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">Thanks for your order!</h3>
                  <p className="text-gray-500 font-medium">#{orderDetails.id}</p>
                </div>

                <button
                  onClick={() => setStep(4)}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 text-lg flex items-center justify-center gap-2"
                >
                  Take me to my tickets
                </button>

                <div className="space-y-6 pt-4">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">You're going to</h4>
                  <div>
                    <h5 className="text-2xl font-black text-gray-900 leading-tight">{event.title}</h5>
                    <div className="grid grid-cols-2 gap-6 mt-6">
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">{totalTickets} ticket sent to</p>
                        <p className="text-xs font-bold text-gray-900 break-all">{attendees[0]?.email || user?.email}</p>
                        <button className="text-blue-600 text-xs font-bold mt-1 hover:underline">Change</button>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Date</p>
                        <p className="text-xs font-bold text-gray-900">{event.date} • {event.time}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1">Location</p>
                        <p className="text-xs font-bold text-gray-900">{event.venue}, {event.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 bg-blue-600 rounded-full opacity-20" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Don't miss out on events from</p>
                    <p className="text-sm font-bold text-gray-900 mt-0.5">{event.organizerName || 'SMB Children\'s Library'}</p>
                  </div>
                  <button
                    onClick={() => {
                      const orgId = event.organizer?.id || 'default-org';
                      const follows = JSON.parse(localStorage.getItem('eb_follows') || '{}');
                      const newStatus = !follows[orgId];
                      if (newStatus) follows[orgId] = true;
                      else delete follows[orgId];
                      localStorage.setItem('eb_follows', JSON.stringify(follows));
                      showToast(newStatus ? 'Following organizer' : 'Unfollowed organizer', 'success');
                      if (newStatus) {
                        addNotification('Following Organizer', `You are now following ${event.organizerName || 'the organizer'}.`, 'info');
                      }
                      setStep(s => s); // Force re-render
                    }}
                    className={`px-5 py-2 border rounded-lg text-sm font-bold transition-colors ${JSON.parse(localStorage.getItem('eb_follows') || '{}')[event.organizer?.id || 'default-org']
                        ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                        : 'border-gray-300 hover:bg-white text-gray-700'
                      }`}
                  >
                    {JSON.parse(localStorage.getItem('eb_follows') || '{}')[event.organizer?.id || 'default-org'] ? 'Following' : 'Follow'}
                  </button>
                </div>

                <div className="flex justify-center gap-6 pt-4">
                  <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Facebook className="w-5 h-5" /></button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Share2 className="w-5 h-5" /></button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Twitter className="w-5 h-5" /></button>
                  <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors"><Mail className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 4 && orderDetails && (
              <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to order
                </button>

                <div className="space-y-12">
                  {orderDetails.tickets.flatMap((t, tIdx) =>
                    Array.from({ length: t.quantity }).map((_, i) => (
                      <div key={`${t.ticketId}-${i}`} className="flex flex-col md:flex-row bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-xl shadow-gray-100/50">
                        {/* Left Side: QR & Event Info */}
                        <div className="flex-1 p-6 sm:p-8 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-dashed border-gray-200 relative">
                          <div className="w-full">
                            <img src={event.image} alt="" className="w-full h-40 object-cover rounded-2xl mb-6" />
                            <div className="flex justify-between items-start mb-4 px-2">
                              <h4 className="text-xl font-black text-gray-900 text-left leading-tight">{event.title}</h4>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => {
                                    const likes = JSON.parse(localStorage.getItem('eb_likes') || '{}');
                                    const newStatus = !likes[event.id];
                                    if (newStatus) likes[event.id] = true;
                                    else delete likes[event.id];
                                    localStorage.setItem('eb_likes', JSON.stringify(likes));
                                    showToast(newStatus ? 'Event saved' : 'Event removed from saved', 'success');
                                    if (newStatus) {
                                      addNotification('Event Saved', `You liked "${event.title}".`, 'info');
                                    }
                                    // Force re-render just for this button
                                    setStep(s => s);
                                  }}
                                  className="p-2 hover:bg-gray-100 rounded-full transition-colors flex items-center gap-1 group"
                                >
                                  <Heart className={`w-4 h-4 ${JSON.parse(localStorage.getItem('eb_likes') || '{}')[event.id] ? 'fill-red-500 text-red-500' : 'text-gray-500 group-hover:text-red-500 transition-colors'}`} />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Share2 className="w-4 h-4 text-gray-500" /></button>
                              </div>
                            </div>
                            <div className="text-left px-2 space-y-2">
                              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{event.date} • {event.time}</p>
                              <p className="text-xs text-gray-500">{event.venue} | {event.location}</p>
                            </div>
                          </div>

                          <div className="my-8 w-full flex flex-col items-center">
                            <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-inner mb-4">
                              <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=EB-${orderDetails.id}-${tIdx}-${i}`}
                                alt="QR Code"
                                className="w-32 h-32 opacity-90"
                              />
                            </div>
                            <p className="text-xs font-black text-gray-900 uppercase tracking-[0.3em]">{t.ticketName} • Ticket {i + 1} of {t.quantity}</p>
                          </div>

                          <div className="w-full space-y-3 px-4">
                            <div className="flex gap-4">
                              <button
                                onClick={handleDownload}
                                className="flex-1 bg-white border-2 border-orange-600 text-orange-600 font-black py-4 rounded-xl hover:bg-orange-50 transition-all flex items-center justify-center gap-2"
                              >
                                <Download className="w-5 h-5" /> Download tickets
                              </button>
                              <button
                                onClick={handleCancelOrder}
                                disabled={orderDetails?.status === 'cancelled'}
                                className={`flex-1 font-black py-4 rounded-xl transition-all ${orderDetails?.status === 'cancelled'
                                    ? 'bg-red-50 text-red-400 cursor-not-allowed'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                  }`}
                              >
                                {orderDetails?.status === 'cancelled' ? 'Already Cancelled' : 'Cancel Order'}
                              </button>
                            </div>
                            <button className="text-blue-600 text-xs font-bold hover:underline py-2">Contact the organizer</button>
                          </div>

                          {/* Ticket Cutout Circles */}
                          <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 bg-white md:bg-gray-50 border border-gray-100 rounded-full" />
                        </div>

                        {/* Right Side: Details */}
                        <div className="w-full md:w-80 p-8 bg-white flex flex-col">
                          <h4 className="text-2xl font-black text-blue-900 mb-8 uppercase italic tracking-tighter">{t.ticketName}</h4>

                          <div className="space-y-8 flex-1">
                            <div>
                              <p className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2">Contact Information</p>
                              <div className="space-y-4">
                                <div>
                                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">First Name</p>
                                  <p className="text-sm font-bold text-gray-800">{(orderDetails as any).attendeeDetails[tIdx * t.quantity + i]?.firstName}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Last Name</p>
                                  <p className="text-sm font-bold text-gray-800">{(orderDetails as any).attendeeDetails[tIdx * t.quantity + i]?.lastName}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Email</p>
                                  <p className="text-sm font-bold text-gray-800 break-all">{(orderDetails as any).attendeeDetails[tIdx * t.quantity + i]?.email}</p>
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Delivery Method</p>
                                  <p className="text-sm font-bold text-gray-800">eTicket</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Footer (Register Button) */}
          {(step === 1 || step === 2) && (
            <div className="p-4 sm:p-6 border-t border-gray-100 bg-white sticky bottom-0 z-10">
              <button
                onClick={handleRegister}
                disabled={isProcessing || (step === 1 && totalTickets === 0)}
                className={`w-full text-white font-bold py-3.5 rounded-[4px] transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 shadow-xl shadow-orange-200 text-lg flex items-center justify-center gap-2 ${step > 1 && totalPrice > 0 ? 'bg-[#d1410c] hover:bg-[#b83509]' : 'bg-[#d1410c] hover:bg-[#b83509]'}`}
              >
                {isProcessing ? (
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  (step > 1 && totalPrice > 0) ? 'Place Order' : 'Register'
                )}
              </button>
              <div className="mt-4 flex justify-center pb-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Powered by <span className="text-[#f05537] tracking-tight">eventbrite</span></span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side - Summary (Desktop Only, Step 1 & 2) */}
        {(step === 1 || step === 2) && (
          <div className="hidden lg:flex w-80 bg-gray-50 flex-col border-l border-gray-100 min-h-0 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-8">
              <img src={event.image} alt="" className="w-full h-40 object-cover rounded-2xl mb-8 shadow-lg shadow-gray-200" />

              <div className="space-y-6">
                <h3 className="font-bold text-gray-900 text-lg border-b border-gray-200 pb-4">Order summary</h3>

                <div className="space-y-4">
                  {Object.entries(quantities).map(([tid, qty]) => {
                    if (qty === 0) return null;
                    const t = tickets.find(ticket => ticket.id === tid);
                    return (
                      <div key={tid} className="flex justify-between text-sm animate-in fade-in slide-in-from-right duration-300">
                        <span className="text-gray-600 font-medium">{qty} x {t?.name}</span>
                        <span className="font-black text-gray-900 tracking-tighter">{t?.price === 0 ? '$0.00' : `$${((t?.price || 0) * qty).toFixed(2)}`}</span>
                      </div>
                    )
                  })}
                  {totalTickets === 0 && (
                    <p className="text-sm text-gray-400 italic">No tickets selected yet.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 border-t-2 border-dashed border-gray-200 bg-gray-50 mt-auto">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black text-gray-900 tracking-tighter">Total</span>
                <span className="text-2xl font-black text-gray-900 tracking-tighter">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TicketBookingModal;
