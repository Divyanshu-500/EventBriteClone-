import React from 'react';

const checkboxItems = {
  attending: [
    "Inspiration to help you discover events near you and updates on Eventbrite features",
    "When friends buy tickets or register for events near me",
    "When an organizer you follow announces a new event",
    "Reminders about event onsales",
    "Reminders about events I've liked"
  ],
  organizing: [
    "Important event information, feature updates, tips, trends, and offers",
    "Event sales recap",
    "Important reminders for my next event",
    "Order confirmations from my attendees"
  ]
};

const CommPrefsPage: React.FC = () => {
  return (
    <div className="max-w-4xl lg:ml-8 px-4 md:px-8 pt-12 pb-12">
      <h1 className="text-[52px] font-black text-[#1e0a3c] tracking-tight mb-2">Communication Preferences</h1>
      <div className="h-[1px] bg-[#eeedf2] w-full mb-8" />

      <div className="space-y-10">
        {/* Attending Events Section */}
        <section>
          <h2 className="text-[24px] font-bold text-black mb-4">Attending Events</h2>
          <div className="space-y-2">
            {checkboxItems.attending.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <input 
                  type="checkbox" 
                  id={`attending-${index}`}
                  defaultChecked={index !== 0}
                  className="w-4 h-4 mt-1 accent-blue-600 cursor-pointer"
                />
                <label htmlFor={`attending-${index}`} className="text-[15px] text-black cursor-pointer leading-snug font-medium">
                  {item}
                </label>
              </div>
            ))}
          </div>
        </section>

        {/* Organizing Events Section */}
        <section>
          <h2 className="text-[24px] font-bold text-black mb-4">Organizing Events</h2>
          <div className="space-y-2">
            {checkboxItems.organizing.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <input 
                  type="checkbox" 
                  id={`organizing-${index}`}
                  defaultChecked={index !== 0}
                  className="w-4 h-4 mt-1 accent-blue-600 cursor-pointer"
                />
                <label htmlFor={`organizing-${index}`} className="text-[15px] text-black cursor-pointer leading-snug font-medium">
                  {item}
                </label>
              </div>
            ))}
          </div>
        </section>

        {/* Save Button */}
        <div className="pt-6">
          <button className="bg-[#d1410c] hover:bg-[#b0370a] text-white font-semibold px-6 py-2 rounded-md text-sm shadow-sm transition-colors">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommPrefsPage;
