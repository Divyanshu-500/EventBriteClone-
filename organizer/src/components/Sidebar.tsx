import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Calendar,
  Receipt,
  Megaphone,
  BarChart2,
  Landmark,
  Settings,
  LayoutGrid,
  HelpCircle
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <aside
      style={{
        position: 'fixed',
        left: 0,
        top: '64px',
        bottom: 0,
        width: '60px',
        backgroundColor: '#F8F7FA', // very light grey theme matching Eventbrite
        borderRight: '1px solid #eeeff2',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '24px 0',
        zIndex: 1000,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', flex: 1, alignItems: 'center' }}>

        {/* Nav Links */}
        <NavItem to="/dashboard" active={path === '/dashboard'} icon={<Home color={path === '/dashboard' ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path === '/dashboard' ? 2.5 : 2} />} label="Home" />
        <NavItem to="/events" active={path === '/events' || path.startsWith('/manage/events')} icon={<Calendar color={path === '/events' || path.startsWith('/manage/events') ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path === '/events' || path.startsWith('/manage/events') ? 2.5 : 2} />} label="Events" />
        <NavItem to="/organizations/orders" active={path === '/organizations/orders'} icon={<Receipt color={path === '/organizations/orders' ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path === '/organizations/orders' ? 2.5 : 2} />} label="Orders" />
        <NavItem to="/marketing" active={path === '/marketing'} icon={<Megaphone color={path === '/marketing' ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path === '/marketing' ? 2.5 : 2} />} label="Marketing" />
        <NavItem to="/reporting" active={path === '/reporting'} icon={<BarChart2 color={path === '/reporting' ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path === '/reporting' ? 2.5 : 2} />} label="Reporting" />
        <NavItem to="/organizations/payouts" active={path.startsWith('/organizations/payouts')} icon={<Landmark color={path.startsWith('/organizations/payouts') ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path.startsWith('/organizations/payouts') ? 2.5 : 2} />} label="Finance" />
        <NavItem to="/organizations/info" active={path === '/organizations/info'} icon={<Settings color={path === '/organizations/info' ? "#ffffff" : "#6f7287"} size={22} strokeWidth={path === '/organizations/info' ? 2.5 : 2} />} label="Settings" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'center', marginBottom: '16px' }}>
        <NavItem to="#" active={false} icon={<LayoutGrid color="#6f7287" size={22} />} label="Apps" />
        <NavItem to="#" active={false} icon={<HelpCircle color="#6f7287" size={22} />} label="Help" />
      </div>
    </aside>
  );
};

const NavItem: React.FC<{ to: string, active: boolean, icon: React.ReactNode, label: string }> = ({ to, active, icon, label }) => {
  return (
    <div style={{ position: 'relative' }} className="group">
      <Link
        to={to}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          backgroundColor: active ? '#3659e3' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={(e) => { if (!active) e.currentTarget.style.opacity = '0.7'; }}
        onMouseLeave={(e) => { if (!active) e.currentTarget.style.opacity = '1'; }}
      >
        {icon}
      </Link>
      <div
        className="absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-white text-[#1e0a3c] text-[13px] font-bold py-1.5 px-3 rounded shadow-[0_2px_8px_rgba(0,0,0,0.15)] opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 border border-[#eeeff2]"
      >
        {label}
      </div>
    </div>
  );
};

export default Sidebar;
