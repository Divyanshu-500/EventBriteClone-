import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const AccountSettingsLayout: React.FC = () => {
  const [isAccountOpen, setIsAccountOpen] = useState(true);
  const [isDeveloperOpen, setIsDeveloperOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Aggressively hide global footer when this layout is active
  useEffect(() => {
    const style = document.createElement('style');
    style.id = 'hide-global-footer-style';
    style.innerHTML = `
      footer:not(.account-settings-footer) { 
        display: none !important; 
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      const el = document.getElementById('hide-global-footer-style');
      if (el) el.remove();
    };
  }, []);

  const accountLinks = [
    { label: 'Contact Info', path: 'contact-info' },
    { label: 'Change Email', path: 'change-email' },
    { label: 'Password', path: 'password' },
    { label: 'Credit/Debit Cards', path: 'credit-cards' },
    { label: 'Linked Accounts', path: 'linked-accounts' },
    { label: 'Communication Preferences', path: 'communication-preferences' },
    { label: 'Close Account', path: 'close-account' },
    { label: 'Personal Data', path: 'personal-data' },
  ];

  const developerLinks = [
    { label: 'API Keys', path: 'api-keys' },
    { label: 'Webhooks', path: 'webhooks' },
  ];

  const allLinks = [...accountLinks, ...developerLinks];
  const activeLabel = allLinks.find(link => location.pathname.includes(link.path))?.label || 'Account Settings';

  const SidebarContent = () => (
    <nav className="flex flex-col bg-gray-50 h-full">
      <div 
        onClick={() => setIsAccountOpen(!isAccountOpen)}
        className="px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors group select-none"
      >
        <h2 className="text-[13px] font-bold text-gray-900 tracking-tight">Account</h2>
        <ChevronDown className={`w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${!isAccountOpen ? '-rotate-90' : ''}`} />
      </div>
      
      {isAccountOpen && accountLinks.map((link) => (
        <NavLink
          key={link.path}
          to={`/account-settings/${link.path}`}
          onClick={() => setIsMobileMenuOpen(false)}
          className={({ isActive }) =>
            `text-left px-8 py-3 text-[13px] font-medium transition-colors border-l-[3px] ${
              isActive
                ? 'text-gray-900 bg-white border-[#d1410c] shadow-sm' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-transparent'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
      
      <div className="mt-8 border-t border-gray-200">
        <div 
          onClick={() => setIsDeveloperOpen(!isDeveloperOpen)}
          className="px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors group select-none"
        >
          <span className="text-[13px] font-bold text-gray-900 tracking-tight">Developer links</span>
          <ChevronDown className={`w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${!isDeveloperOpen ? '-rotate-90' : ''}`} />
        </div>
      </div>
      
      {isDeveloperOpen && developerLinks.map((link) => (
        <NavLink
          key={link.path}
          to={`/account-settings/${link.path}`}
          onClick={() => setIsMobileMenuOpen(false)}
          className={({ isActive }) =>
            `text-left px-8 py-3 text-[13px] font-medium transition-colors border-l-[3px] ${
              isActive
                ? 'text-gray-900 bg-white border-[#d1410c] shadow-sm' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-transparent'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );

  const Footer = () => (
    <footer className="account-settings-footer bg-[#1e0a3d] text-white/80 pt-4 pb-6 px-6 mt-auto">
      <div className="max-w-[1300px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-4">
          <div className="text-[14px] font-normal whitespace-nowrap opacity-70">
            © 2026 Eventbrite
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-[14px] font-medium">
              {['About', 'Blog', 'Help', 'Careers', 'Press', 'Impact', 'Investors', 'Security', 'Developers', 'Status'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">{item}</a>
                  <span className="w-[3px] h-[3px] rounded-full bg-white/20" />
                </div>
              ))}
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-[14px] font-medium mt-1">
              {['Terms', 'Privacy', 'Accessibility', 'Cookies'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">{item}</a>
                  <span className="w-[3px] h-[3px] rounded-full bg-white/20" />
                </div>
              ))}
              <a href="#" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Manage Cookie Preferences</a>
            </div>
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-white transition-all group border border-white/10 px-3 py-1.5 rounded hover:bg-white/5">
            <span className="text-[13px] font-semibold opacity-90">United States</span>
            <ChevronDown className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-white overflow-hidden">
      <div className="lg:hidden sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-gray-900" /> : <Menu className="w-6 h-6 text-gray-900" />}
          </button>
          <span className="text-sm font-bold text-gray-900">{activeLabel}</span>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-16 overflow-y-auto">
          <SidebarContent />
        </div>
      )}

      <aside className="hidden lg:flex w-72 bg-gray-50 border-r border-gray-200 flex-col pt-4 overflow-y-auto sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-white">
        <div className="flex-1 overflow-y-auto flex flex-col">
          <main className="flex-1 pb-0">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default AccountSettingsLayout;
