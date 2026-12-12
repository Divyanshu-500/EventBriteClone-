import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const Invoice: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen font-sans text-[#1e0a3c]">
      <DashboardNavbar />
      <div className="flex pt-16">
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 md:ml-[60px] pt-6 px-4 md:px-6 pb-6 overflow-auto">
          <div className="w-full md:ml-12">

            {/* Header Title */}
            <h1 className="text-[32px] md:text-[54px] font-[800] text-[#2E1A47] mb-2 tracking-tight px-2 md:px-0" style={{ fontFamily: "'Poppins', sans-serif" }}>Finance</h1>

            {/* Top Navigation Tabs */}
            <nav className="flex space-x-4 md:space-x-8 mb-8 overflow-x-auto whitespace-nowrap px-2 md:px-0 scrollbar-hide">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/organizations/payouts'); }}
                className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors"
              >
                Payouts
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/organizations/charges-and-credits'); }}
                className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors"
              >
                Charges &amp; Credits
              </a>
              <a
                href="#"
                className="py-4 text-[#3659e3] border-b-[3px] border-[#3659e3] font-semibold text-[15px]"
              >
                Invoices
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); navigate('/organizations/finance-settings'); }}
                className="py-4 text-[#6f7287] hover:text-[#1e0a3c] font-medium text-[15px] transition-colors"
              >
                Settings
              </a>
            </nav>

            {/* Info Banner */}
            <div className="flex items-center gap-3 bg-[#f3f4f7] border border-[#eeeff2] rounded-md px-5 py-3 text-[#39364f] text-[14px] font-medium mb-10 -translate-y-3 md:translate-x-6 mx-2 md:mx-0">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                <circle cx="10" cy="10" r="9" stroke="#6f7287" strokeWidth="1.5" />
                <rect x="9.25" y="8.5" width="1.5" height="6" rx="0.75" fill="#6f7287" />
                <rect x="9.25" y="5.5" width="1.5" height="1.5" rx="0.75" fill="#6f7287" />
              </svg>
              You have no invoices.
            </div>

            {/* Invoice FAQ Section */}
            <div className="w-full -translate-y-9 md:translate-x-6 px-2 md:px-0" style={{ fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif' }}>
              <h2 className="text-[25px] font-bold text-[#1e0a3c] mb-2">Invoice FAQ</h2>

              {/* Q1 */}
              <div className="mb-4">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-0">
                  I thought the attendee/ticket buyer was paying the fee. Why did I receive this invoice?
                </h3>
                <p className="text-[13px] font-normal leading-[22px] text-[#334155]">
                  We sent you this invoice to collect the Eventbrite Service Fees paid by your attendees for the tickets you sold. When using a third-party payment processor (such as PayPal, Google Checkout, or Authorize.net) or an offline payment method, you receive all payments directly into your account. This includes the Eventbrite Service Fee that your attendees paid (whether the fees were passed on to
                  your attendee or included in the ticket price).{' '}
                  <a href="#" className="text-[#2563EB] hover:underline">Learn more about Eventbrite's invoicing system</a>
                </p>
              </div>

              {/* Q2 */}
              <div className="mb-4">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-0">When is my payment due?</h3>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155]">
                  Your payment is due within 30 days of the invoice date. The invoice due date is displayed next to the Pay Now button when viewing your invoice on the{' '}
                  <a href="#" className="text-[#2563EB] hover:underline">invoices section of My Account</a>.
                </p>
              </div>

              {/* Q3 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">
                  What do the terms in the invoice section of my account mean?
                </h3>
                <ul className="list-disc list-outside text-[13px] font-normal leading-[22px] text-[#334155] space-y-1 ml-4 pr-4">
                  <li>Ticket Sales refers to the total amount of sales processed through Eventbrite for a given invoice or event. This number does not include Eventbrite Fees.</li>
                  <li>Eventbrite Fee is a small service fee we charge for every ticket you sell. See our fee structure <a href="#" className="text-[#2563EB] hover:underline">here</a>.</li>
                  <li>Invoice Period is the timeframe for which you are being invoiced. Eventbrite sends an invoice at the beginning of each month for fees collected in the previous month.</li>
                  <li>Price is the amount of money that you as the event organizer will receive per ticket. It does not include Eventbrite Fees.</li>
                  <li>Payment Received refers to the amount of money paid by the attendee for an order. This number factors in the ticket price, quantity per ticket, Eventbrite Fee, and Tax (if applicable).</li>
                  <li>Taxes Collected is the total amount of taxes collected for all orders within an event.</li>
                  <li>Tax refers to the amount of tax charged for a given order. This column only appears when tax has been enabled for an event within your account. See info about charging tax <a href="#" className="text-[#2563EB] hover:underline">here</a>.</li>
                </ul>
              </div>

              {/* Q4 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">
                  How do I see the itemized fees for all of my orders?
                </h3>
                <p className="text-[13px] font-normal leading-[22px] text-[#334155]">
                  Click on the invoice number to see invoice details for your event.
                </p>
              </div>

              {/* Q5 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">
                  Can I pay my invoice with my credit/debit card or directly from my bank account?
                </h3>
                <p className="text-[13px] font-normal leading-[22px] text-[#334155]">
                  You can pay online using your credit card, debit card, or PayPal account.
                </p>
              </div>

              {/* Q6 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">
                  If I don't want to pay this invoice online, can I send you a check in the mail?
                </h3>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155]">
                  If you collected payment in US dollars for your event, you can pay by check. For events in all other currencies, you must pay online.
                </p>
                <p className="text-[14px] font-bold leading-[22px] text-[#334155] mt-2">
                  For events in US dollars, please make checks payable to 'Eventbrite' with the invoice number and/or your account email address on the check, and include a print out of your invoice. Mail to:
                </p>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155] mt-1">
                  Eventbrite, Inc<br />
                  P.O. Box 204845<br />
                  Dallas, TX 75320-4845
                </p>
              </div>

              {/* Q7 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">Can I pay all of my invoices at once?</h3>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155]">
                  If you pay online, you can't pay all of your invoices at once. You'll have to process each invoice separately. If you pay by check, you can write one check for all of your invoices for the full amount. Please
                  include the invoice numbers and/or your account email address on your check and a print out of your invoices, then follow the instructions to pay by check.
                </p>
              </div>

              {/* Q8 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">
                  I already sent in a check payment for an invoice. Why did I receive this invoice notification?
                </h3>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155]">
                  It takes about 10 business days from the time Eventbrite receives your check for your account to be updated. If you sent your payment for this invoice to us, you can disregard this notice. You'll receive an
                  email confirmation from our billing department when we've received and processed your check payment.
                </p>
              </div>

              {/* Q9 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">
                  What happens if I refund a transaction after I pay my invoice?
                </h3>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155]">
                  If you refund an order after the invoice has been generated for that month, a fee credit will automatically be applied to the next invoice we issue. If you have no future invoices, reply to this email for
                  assistance.
                </p>
              </div>

              {/* Q10 */}
              <div className="mb-6">
                <h3 className="text-[19px] font-semibold leading-[28px] text-[#1E293B] mb-2">How often will I receive an invoice?</h3>
                <p className="text-[14px] font-normal leading-[22px] text-[#334155]">
                  Eventbrite sends an invoice at the beginning of each month for fees collected in the previous month. There's no recurring monthly, set-up, or hidden charges. If you don't owe any fees, you won't receive
                  an invoice.{' '}
                  <a href="#" className="text-[#2563EB] hover:underline">Learn more about Eventbrite's fees</a>
                </p>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Invoice;
