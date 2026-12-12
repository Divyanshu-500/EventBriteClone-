import React from 'react';
import { Puzzle, MessageCircleMore, Megaphone } from 'lucide-react';

const CollectionsTab: React.FC = () => {
  return (
    <div className="w-full font-['Founders_Grotesk_R',sans-serif]">
      {/* Hero Section */}
      <section className="max-w-[1240px] mx-auto pt-10 pb-28 px-0 flex flex-col lg:flex-row items-center justify-between gap-16 relative">
        <div className="flex-1 max-w-lg z-10">
          <h2 className="text-[44px] leading-tight font-extrabold text-[#1e0a3c] mb-4 tracking-tight">
            Grow with collections
          </h2>
          <p className="text-lg text-[#39364f] mb-8 font-medium max-w-[400px] leading-relaxed">
            Help attendees find more of what they love by creating collections of your related events.
          </p>
          <button className="bg-[#d1410c] hover:bg-[#ff500f] transition-colors text-white px-8 py-3 rounded-[4px] font-semibold text-[15px]">
            Build a collection
          </button>
        </div>

        {/* Hero Illustration */}
        <div className="flex-[1.2] relative h-[500px] w-full flex items-center justify-center">
          <img src="/assets/events-1.png" alt="Grow with collections" className="w-full max-w-[600px] object-contain drop-shadow-sm" />
        </div>
      </section>

      {/* Breakout full-width wrapper: Features Section */}
      {/* We use margin negative trick to make this visually full width inside a padded container, or simply structure it to be raw wide. Assuming the parent container allows it. */}
      {/* Wait, the parent `main` in Events.tsx has `padding: 48px`, so we must offset it. */}
      {/* `w-[calc(100%+96px)] -ml-[48px]` handles the left/right padding! */}
      <section className="w-[calc(100vw-72px)] relative left-[50%] right-[50%] -ml-[50vw] ml-[calc(-50vw+36px)] bg-[#f8f7fa] py-[100px] overflow-hidden">
        <div className="max-w-[1240px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-20 px-12">
           
           {/* Left illustrations */}
           <div className="flex-1 relative h-[500px] w-full flex items-center justify-center">
              <img src="/assets/events-2.png" alt="Group your events features" className="w-full max-w-[600px] object-contain drop-shadow-sm" />
           </div>

           {/* Right features */}
           <div className="flex-[0.8] flex flex-col gap-10">
              <div className="flex gap-4 items-start">
                 <div className="mt-1">
                    <Puzzle size={28} className="text-[#39364f]" strokeWidth={1.5} />
                 </div>
                 <div>
                    <h3 className="text-[20px] font-bold text-[#1e0a3c] mb-2">Group your events</h3>
                    <p className="text-[14px] text-[#39364f] leading-relaxed">Organize your events into collection pages, and make it easy for attendees to find what they're looking for.</p>
                 </div>
              </div>
              
              <div className="flex gap-4 items-start">
                 <div className="mt-1">
                    <MessageCircleMore size={28} className="text-[#39364f]" strokeWidth={1.5} />
                 </div>
                 <div>
                    <h3 className="text-[20px] font-bold text-[#1e0a3c] mb-2">Drive attendee engagement</h3>
                    <p className="text-[14px] text-[#39364f] leading-relaxed">Create branded pages for your collections, and engage more deeply with your audience.</p>
                 </div>
              </div>

              <div className="flex gap-4 items-start">
                 <div className="mt-1">
                    <Megaphone size={28} className="text-[#39364f]" strokeWidth={1.5} />
                 </div>
                 <div>
                    <h3 className="text-[20px] font-bold text-[#1e0a3c] mb-2">Grow your audience</h3>
                    <p className="text-[14px] text-[#39364f] leading-relaxed">Promote all the events in your collection with one link or social ad campaign.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer CTA section */}
      <section className="w-[calc(100vw-72px)] relative left-[50%] right-[50%] -ml-[50vw] ml-[calc(-50vw+36px)] bg-white py-24 flex flex-col items-center justify-center border-t border-[#eeeff2]">
         <h2 className="text-[28px] font-bold text-[#1e0a3c] mb-6">Ready to get started?</h2>
         <button className="bg-[#d1410c] hover:bg-[#ff500f] transition-colors text-white px-8 py-3 rounded-[4px] font-semibold text-[15px]">
            Build a collection
         </button>
      </section>

    </div>
  );
};

export default CollectionsTab;
