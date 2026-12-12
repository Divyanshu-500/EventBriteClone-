import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import { User, MoreVertical, Image as ImageIcon, ChevronDown } from 'lucide-react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

const TABS = [
  { id: 'profile', label: 'Organizer Profile' },
  { id: 'team', label: 'Team Management' },
  { id: 'ticket-fees', label: 'Ticket Fees' },
  { id: 'plan', label: 'Plan Management' },
  { id: 'apps', label: 'App Extensions' }
];

const OrganizationSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="bg-white min-h-screen text-[#1e0a3c]" style={{ fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />

      <main className="ml-[72px] mt-[64px] min-h-screen p-8 md:p-12 pb-24">
        <div className="max-w-[1000px] mx-auto w-full">
          {/* Header */}
          <div className="mb-8">
            <div className="text-[12px] font-bold uppercase tracking-wide text-[#6f7287] mb-2">AADITYA BASISTH</div>
            <h1 className="text-[44px] font-extrabold text-[#110a3c] tracking-tight leading-none mb-6">Organization Settings</h1>
            
            {/* Tabs */}
            <div className="flex gap-8 border-b border-[#eeeff2]">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-[14px] font-semibold transition-colors flex items-center ${
                    activeTab === tab.id
                      ? 'text-[#3659e3] border-b-2 border-[#3659e3]'
                      : 'text-[#6f7287] hover:text-[#1e0a3c]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-[800px]">
            {activeTab === 'profile' && (
              <>
                {/* Organizer profiles */}
                <section className="mb-14">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-2">Organizer profiles</h2>
                      <p className="text-[#6f7287] text-[14px] leading-tight">
                        Each profile describes a unique organizer and shows all of their events on one page. Having a complete profile can encourage attendees to follow you. <a href="#" className="text-[#3659e3] hover:underline">Learn more</a>
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end mb-6">
                    <button className="border border-[#dbdae3] hover:bg-[#f8f7fa] text-[#39364f] font-semibold text-[14px] px-4 py-2 rounded transition-colors">
                      Add organizer profile
                    </button>
                  </div>

                  <div className="border border-[#eeeff2] rounded p-5 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-[48px] h-[48px] bg-[#f8f7fa] rounded-full flex items-center justify-center text-[#6f7287]">
                        <User size={24} strokeWidth={1.5} />
                      </div>
                      <span className="text-[14px] text-[#1e0a3c] font-medium">Unnamed organizer</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="bg-[#d1410c] hover:bg-[#ff500f] text-white font-bold text-[14px] px-6 py-2 rounded transition-colors">
                        Edit
                      </button>
                      <button className="text-[#6f7287] hover:text-[#1e0a3c] px-2 py-1 relative right-0">
                        <MoreVertical size={20} />
                      </button>
                    </div>
                  </div>
                </section>

                {/* Organization */}
                <section>
                  <h2 className="text-[20px] font-extrabold text-[#110a3c] mb-2">Organization</h2>
                  <p className="text-[#6f7287] text-[14px] mb-8">Details that apply across your events and venues</p>

                  {/* Logo upload */}
                  <div className="w-[280px] h-[280px] bg-[#f8f7fa] border border-[#eeeff2] rounded flex flex-col items-center justify-center text-center p-8 mb-8 cursor-pointer hover:bg-[#f1f1f4] transition-colors relative">
                    <ImageIcon size={32} className="text-[#a9aab6] mb-4" strokeWidth={1.5} />
                    <h3 className="text-[16px] font-bold text-[#1e0a3c] leading-snug mb-2">Drag & drop or click to add organization logo</h3>
                    <p className="text-[#6f7287] text-[12px]">JPEG or PNG, no larger than 10MB</p>
                  </div>

                  {/* Org Name Input */}
                  <div className="mb-6 relative max-w-[500px]">
                    <div className="border border-[#dbdae3] rounded px-3 pt-5 pb-2 focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative mt-1">
                      <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none">Organization Name</label>
                      <input 
                        type="text" 
                        defaultValue="aaditya basisth"
                        className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent"
                      />
                    </div>
                    <div className="text-right text-[#6f7287] text-[12px] mt-1.5 font-medium pr-1">
                      15/50
                    </div>
                  </div>

                  {/* Country Dropdown */}
                  <div className="relative mb-8 max-w-[500px]">
                    <div className="border border-[#dbdae3] rounded focus-within:border-[#3659e3] focus-within:ring-1 focus-within:ring-[#3659e3] transition-all relative overflow-hidden flex items-center">
                      <label className="absolute top-2 left-3 text-[#6f7287] text-[12px] font-medium pointer-events-none z-10">Preferred Country</label>
                      <select defaultValue="" className="w-full text-[#1e0a3c] text-[15px] outline-none bg-transparent px-3 pt-6 pb-2 appearance-none cursor-pointer relative z-20">
                        <option value="" disabled>Select a country</option>
                        {COUNTRIES.map(country => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6f7287] pointer-events-none z-10">
                        <ChevronDown size={20} strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}
            
            {activeTab !== 'profile' && (
               <div className="py-12 text-center text-[#6f7287]">
                 <p>This section is currently being updated.</p>
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrganizationSettings;
