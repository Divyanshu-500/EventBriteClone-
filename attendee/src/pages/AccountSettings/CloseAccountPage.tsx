import React from 'react';

const CloseAccountPage: React.FC = () => {
  const radioOptions = [
    "I do not host events",
    "The pricing is too high",
    "The pricing is confusing",
    "I do not recall signing up for Eventbrite",
    "The product is too difficult to use",
    "The product lacks the necessary features",
    "I chose a different solution",
    "Other (Please explain)"
  ];

  return (
    <div className="max-w-4xl lg:ml-8 px-4 md:px-8 pt-12 pb-12 overflow-hidden">
      <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Close Account</h1>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-8" />

      <p className="text-[13.5px] text-black mb-2 leading-relaxed">
        Thank you for using Eventbrite Events. If there is anything we can do to keep you with us, please <a href="#" className="text-blue-600 hover:underline">let us know</a>.
      </p>

      <p className="text-[13.5px] text-black mb-4 font-medium">
        Please take a moment to let us know why you are leaving:
      </p>

      <div className="space-y-2 mb-4 pl-1">
        {[
          "I do not host events",
          "The pricing is confusing",
          "The pricing is too high",
          "The product is too difficult to use",
          "I chose a different solution",
          "I do not recall signing up for Eventbrite",
          "The product lacks the necessary features",
          "Other (Please explain)"
        ].map((option, index) => (
          <div key={index} className="flex items-center gap-3">
            <input
              type="radio"
              name="reason"
              id={`reason-${index}`}
              className="w-3.5 h-3.5 accent-blue-600 cursor-pointer"
            />
            <label htmlFor={`reason-${index}`} className="text-[13.5px] text-black cursor-pointer">
              {option}
            </label>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <textarea
          className="w-full max-w-2xl border border-[#dbdae3] rounded-[2px] px-3 py-1.5 text-[13.5px] outline-none focus:border-[#39364f] min-h-[40px]"
          placeholder=""
        />
      </div>

      <div className="pt-2 space-y-3">
        <p className="text-[13.5px] text-black font-medium">
          Please enter "CLOSE" to confirm that you wish to close your account
        </p>

        <div className="flex items-center gap-12">
          <label className="text-[13.5px] text-black font-medium">Type "CLOSE":</label>
          <input
            type="text"
            className="border border-[#dbdae3] rounded-[2px] px-3 py-1.5 w-72 text-[13.5px] outline-none focus:border-[#39364f]"
          />
        </div>

        <button
          className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-bold py-2 px-10 rounded-[4px] text-[14px] mt-4 uppercase tracking-wide transition-colors"
        >
          Close Account
        </button>
      </div>
    </div>
  );
};

export default CloseAccountPage;
