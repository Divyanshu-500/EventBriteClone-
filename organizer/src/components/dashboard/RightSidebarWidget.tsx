import React from 'react';
import { Compass } from 'lucide-react';

const RightSidebarWidget: React.FC = () => {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eeeff2',
      borderRadius: '8px',
      padding: '24px',
    }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#f8f7fa', padding: '4px 8px', borderRadius: '4px', marginBottom: '16px' }}>
        <Compass size={14} color="#3659e3" />
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgb(30, 10, 60)' }}>Get discovered</span>
      </div>
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'rgb(30, 10, 60)', margin: '0 0 12px 0' }}>Set up your organizer profile</h3>
      <p style={{ fontSize: '14px', color: 'rgb(111, 114, 135)', margin: '0 0 16px 0', lineHeight: '20px' }}>
        A complete profile can increase discovery of your event on search engines, highlight your brand, and build trust with attendees.
      </p>
      <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#3659e3', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
        Set up your profile →
      </a>
    </div>
  );
};
export default RightSidebarWidget;
