import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import DashboardNavbar from '../../components/dashboard/DashboardNavbar';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const TABS = [
  { id: 'dashboard', label: 'Dashboard', path: '/marketing' },
  { id: 'email', label: 'Email Campaigns', path: '/marketing/email' },
  { id: 'social', label: 'Social Media', path: '/marketing/social' },
  { id: 'paid', label: 'Paid Social Ads', path: '/marketing/paid' },
  { id: 'ig', label: 'Instagram Growth', path: '/marketing/ig' },
  { id: 'promotions', label: 'Promotions', path: '/marketing/promotions' },
  { id: 'settings', label: 'Settings', path: '/marketing/settings' }
];

const PaidSocialAds: React.FC = () => {
  const [activeTab] = useState('paid');
  const [activeSubTab, setActiveSubTab] = useState('strategy');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="md:ml-[60px] mt-[64px] min-h-screen pt-4 pb-12 px-6 md:px-12">
        <div className="max-w-[1248px] w-full relative md:ml-5">
          {/* Header */}
          <h1 className="text-[32px] md:text-[54px] font-[800] text-[#2E1A47] mb-8 md:mb-12 tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>Marketing Tools</h1>

          {/* Top Tabs */}
          <div className="flex gap-4 md:gap-8 mb-12 overflow-x-auto whitespace-nowrap scrollbar-hide pb-2">
            {TABS.map((tab) => (
              <Link
                key={tab.id}
                to={tab.path}
                className={`relative pb-3 text-[16px] font-semibold transition-colors flex items-center gap-1.5 ${activeTab === tab.id
                  ? 'text-[#3659e3] border-b-2 border-[#3659e3]'
                  : 'text-[#6f7287] hover:text-[#1e0a3c]'
                  }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Inner Sub-sidebar */}
            <div className="w-full md:w-[220px] flex flex-col md:flex-col gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              <button
                onClick={() => setActiveSubTab('strategy')}
                className={`px-4 py-1.5 text-left text-[14px] font-bold whitespace-nowrap rounded-md transition-colors ${activeSubTab === 'strategy'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#f8f9fa]'
                  }`}
              >
                Strategy
              </button>
              <button
                onClick={() => setActiveSubTab('campaigns')}
                className={`px-4 py-1.5 text-left text-[14px] font-bold whitespace-nowrap rounded-md transition-colors ${activeSubTab === 'campaigns'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#f8f9fa] bg-[#f8f9fa]/50'
                  }`}
              >
                Ad Campaigns
              </button>
              <button
                onClick={() => setActiveSubTab('multi-event')}
                className={`px-4 py-1.5 text-left text-[14px] font-bold whitespace-nowrap rounded-md transition-colors ${activeSubTab === 'multi-event'
                  ? 'bg-[#3659e3] text-white shadow-sm'
                  : 'text-[#6f7287] hover:bg-[#f8f9fa] bg-[#f8f9fa]/50'
                  }`}
              >
                Multi-Event Ads
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 w-full min-h-[600px] overflow-hidden">
              <h2 className="text-[25px] font-bold text-[#110a3c] mb-3 tracking-tight -mt-3">Facebook & Instagram Ads</h2>
              <p className="text-[14px] text-black mb-7">Quickly create ads that get your event in front of more people.</p>

              <div className="mb-8 w-full max-w-[1300px]">
                <h3 className="text-[20px] font-normal text-[#110a3c] mb-1">Select your event</h3>
                <p className="text-[14px] text-[#6f7287] mb-4">We'll recommend the best campaign to run</p>

                {/* Dropdown Placeholder */}
                <div className="bg-white border border-[#dbdae3] rounded-md px-6 py-2.5 shadow-[0px_2px_4px_rgba(0,0,0,0.04),0px_1px_1px_rgba(0,0,0,0.06)] flex items-center justify-between cursor-pointer group hover:border-[#a9aab6] transition-colors">
                  <span className="text-[14px] text-[#6f7287]">Please create your event first</span>
                  <div className="flex items-center gap-4">
                    <div className="w-[1px] h-6 bg-[#eeeff2]"></div>
                    <ChevronDown className="text-[#a9aab6]" size={18} strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Analytics Illustration Section */}
              <div className="mt-12 flex flex-col lg:flex-row gap-12 lg:gap-[100px] items-start w-full max-w-[1160px]">

                {/* Left Column: Performance Graph (No bounding box) */}
                <div className="flex-1 w-full relative pt-3">
                  <style>
                    {`
                      @keyframes drawPath {
                        from { stroke-dashoffset: 2000; }
                        to { stroke-dashoffset: 0; }
                      }
                    `}
                  </style>

                  <div className="relative w-full h-[250px] md:h-[325px]">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 600 350" preserveAspectRatio="none">

                      {/* Y-axis baseline */}
                      <path d="M 13 320 L 562 320" stroke="#d3d4d9" strokeWidth="1.5" />

                      {/* X-axis ticks dividing 3 equal segments */}
                      <path d="M 13 313 L 13 320 M 196 313 L 196 320 M 379 313 L 379 320 M 562 313 L 562 320" stroke="#d3d4d9" strokeWidth="1.5" />


                      {/* The Main Curve */}
                      <path
                        d="M13.714285714285714,295C22.857142857142854,180.15625,32,65.3125,41.14285714285714,65.3125C50.285714285714285,65.3125,59.42857142857142,208.22916666666666,68.57142857142857,218.4375C77.71428571428571,228.64583333333334,86.85714285714285,233.75,95.99999999999999,233.75C105.14285714285712,233.75,114.28571428571428,233.75,123.42857142857142,233.75C132.57142857142856,233.75,141.71428571428572,233.75,150.85714285714286,233.75C160,233.75,169.14285714285714,249.0625,178.28571428571428,249.0625C187.42857142857142,249.0625,196.57142857142858,249.0625,205.71428571428572,249.0625C214.85714285714286,249.0625,224,249.0625,233.14285714285714,249.0625C242.28571428571428,249.0625,251.42857142857142,249.0625,260.57142857142856,249.0625C269.7142857142857,249.0625,278.85714285714283,249.0625,288,249.0625C297.14285714285717,249.0625,306.2857142857143,233.75,315.42857142857144,233.75C324.57142857142856,233.75,333.7142857142857,233.75,342.85714285714283,233.75C352,233.75,361.1428571428571,233.75,370.2857142857143,233.75C379.42857142857144,233.75,388.57142857142856,233.75,397.7142857142857,233.75C406.85714285714283,233.75,416,233.75,425.1428571428571,233.75C434.2857142857143,233.75,443.4285714285714,218.4375,452.57142857142856,218.4375C461.7142857142857,218.4375,470.85714285714283,218.4375,480,218.4375C489.1428571428571,218.4375,498.2857142857143,208.22916666666666,507.4285714285714,203.125C516.5714285714286,198.02083333333334,525.7142857142857,198.02083333333334,534.8571428571428,187.8125C543.9999999999999,177.60416666666666,553.1428571428571,152.08333333333331,562.2857142857142,126.5625"
                        fill="none"
                        stroke="#f05537"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ strokeDasharray: 2000, strokeDashoffset: 2000, animation: 'drawPath 2s ease-out forwards' }}
                      />

                      {/* Interactive Dots on Curve */}
                      {[
                        { x: 13.71, y: 295 }, { x: 41.14, y: 65.31 }, { x: 68.57, y: 218.44 }, { x: 96.00, y: 233.75 },
                        { x: 123.43, y: 233.75 }, { x: 150.86, y: 233.75 }, { x: 178.29, y: 249.06 }, { x: 205.71, y: 249.06 },
                        { x: 233.14, y: 249.06 }, { x: 260.57, y: 249.06 }, { x: 288.00, y: 249.06 }, { x: 315.43, y: 233.75 },
                        { x: 342.86, y: 233.75 }, { x: 370.29, y: 233.75 }, { x: 397.71, y: 233.75 }, { x: 425.14, y: 233.75 },
                        { x: 452.57, y: 218.44 }, { x: 480.00, y: 218.44 }, { x: 507.43, y: 203.13 }, { x: 534.86, y: 187.81 },
                        { x: 562.29, y: 126.56 }
                      ].map((pt, i) => (
                        <circle
                          key={i}
                          cx={pt.x} cy={pt.y}
                          r={hoveredPoint === i ? "6" : "3.5"}
                          fill="#f05537"
                          className="transition-all duration-200 cursor-pointer origin-center hover:drop-shadow-sm"
                          stroke={hoveredPoint === i ? "#fff" : "none"}
                          strokeWidth="2"
                          onMouseEnter={() => setHoveredPoint(i)}
                          onMouseLeave={() => setHoveredPoint(null)}
                        />
                      ))}
                    </svg>

                    {/* Custom HTML Tooltip mapped to SVG position */}
                    {hoveredPoint !== null && (() => {
                      const pts = [
                        { x: 13.71, y: 295 }, { x: 41.14, y: 65.31 }, { x: 68.57, y: 218.44 }, { x: 96.00, y: 233.75 },
                        { x: 123.43, y: 233.75 }, { x: 150.86, y: 233.75 }, { x: 178.29, y: 249.06 }, { x: 205.71, y: 249.06 },
                        { x: 233.14, y: 249.06 }, { x: 260.57, y: 249.06 }, { x: 288.00, y: 249.06 }, { x: 315.43, y: 233.75 },
                        { x: 342.86, y: 233.75 }, { x: 370.29, y: 233.75 }, { x: 397.71, y: 233.75 }, { x: 425.14, y: 233.75 },
                        { x: 452.57, y: 218.44 }, { x: 480.00, y: 218.44 }, { x: 507.43, y: 203.13 }, { x: 534.86, y: 187.81 },
                        { x: 562.29, y: 126.56 }
                      ];
                      const pt = pts[hoveredPoint];
                      return (
                        <div
                          className="absolute z-20 bg-[#3659e3] text-white p-4 rounded bg-opacity-95 shadow-[0px_4px_12px_rgba(0,0,0,0.15)] pointer-events-none transform -translate-x-1/2 transition-opacity duration-200 animate-in fade-in"
                          style={{
                            left: `calc(${(pt.x / 600) * 100}% )`,
                            top: `calc(${(pt.y / 350) * 100}% - 94px)`,
                            width: '260px'
                          }}
                        >
                          <h4 className="font-bold text-[14px] mb-1">Tickets are on sale</h4>
                          <p className="text-[13px] leading-tight text-white/90">On average, events sell 24% of tickets by this point.</p>

                          {/* CSS Triangle pointing down */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-t-[6px] border-t-[#3659e3] border-r-[6px] border-r-transparent"></div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Text below graph */}
                  <div className="flex flex-col md:flex-row w-full md:w-[91.5%] md:ml-[2.16%] mt-8 md:mt-2 pb-2 gap-8 md:gap-0">
                    <div className="flex-1 flex flex-col items-center text-center px-4">
                      <h4 className="text-[#f05537] font-bold text-[14px] mb-4">Early Bird</h4>
                      <p className="text-[#6f7287] text-[13px] leading-relaxed">
                        Events typically sell<br className="hidden md:block" />
                        <span className="font-bold text-[#1e0a3c]">32%</span> of their total<br className="hidden md:block" />
                        tickets in this<br className="hidden md:block" />
                        period.
                      </p>
                    </div>
                    <div className="flex-1 flex flex-col items-center text-center px-2">
                      <h4 className="text-[#f05537] font-bold text-[14px] mb-4">Halfway There</h4>
                      <p className="text-[#6f7287] text-[13px] leading-[1.6]">
                        Events typically sell <span className="font-bold text-[#1e0a3c]">35%</span> of their total<br className="hidden md:block" />
                        tickets in this period.
                      </p>
                    </div>
                    <div className="flex-1 flex flex-col items-center text-center px-4">
                      <h4 className="text-[#f05537] font-bold text-[14px] mb-4">Last Call</h4>
                      <p className="text-[#6f7287] text-[13px] leading-relaxed">
                        Events typically sell<br className="hidden md:block" />
                        <span className="font-bold text-[#1e0a3c]">34%</span> of their total<br className="hidden md:block" />
                        tickets in this<br className="hidden md:block" />
                        period.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Title + CTA Side Card */}
                <div className="w-full lg:w-[480px] flex flex-col pt-2 md:-ml-3">
                  <h3 className="text-[19px] font-medium text-[#39364f] mb-6 -mt-5">
                    The best marketing campaign to run right now
                  </h3>

                  <div className="bg-[#fafbfb] border border-[#eeeff2] rounded-lg p-6 md:p-10 mt-4 flex flex-col justify-center min-h-[300px] md:min-h-[400px] shadow-sm">
                    <h4 className="text-[36px] font-extrabold text-[#110a3c] mb-12 tracking-tight leading-[1.1]">Grow your presence on Instagram</h4>

                    <button className="bg-[#3659e3] hover:bg-[#3d69fb] text-white font-semibold text-[20px] tracking-wide px-4 py-8 rounded-[4px] transition-colors w-full">
                      Get Started →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaidSocialAds;
