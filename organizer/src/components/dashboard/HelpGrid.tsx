import React from 'react';
import { Calendar, User, Megaphone, Receipt } from 'lucide-react';

const HelpGrid: React.FC = () => {
  return (
    <div style={{ marginBottom: '64px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>How can we help?</h2>
      <a href="#" style={{ fontSize: '14px', color: '#3659e3', textDecoration: 'none', fontWeight: 600, display: 'inline-block', marginBottom: '24px' }}>Go to Help Center</a>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <HelpCard title="Creating an event" icon={<Calendar color="#3659e3" size={24} />} />
        <HelpCard title="Your account" icon={<User color="#3659e3" size={24} />} />
        <HelpCard title="Marketing an event" icon={<Megaphone color="#3659e3" size={24} />} />
        <HelpCard title="Payouts and taxes" icon={<Receipt color="#3659e3" size={24} />} />
      </div>
    </div>
  );
};

const HelpCard: React.FC<{ title: string, icon: React.ReactNode }> = ({ title, icon }) => {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eeeff2',
      borderRadius: '8px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      minHeight: '130px',
      cursor: 'pointer',
      transition: 'box-shadow 0.2s'
    }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F8F7FA', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
        {icon}
      </div>
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgb(30, 10, 60)' }}>{title}</span>
    </div>
  );
};
export default HelpGrid;
