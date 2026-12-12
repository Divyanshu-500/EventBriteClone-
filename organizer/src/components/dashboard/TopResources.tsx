import React from 'react';

const TopResources: React.FC = () => {
  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>Top resources for you</h2>
      <a href="#" style={{ fontSize: '14px', color: '#3659e3', textDecoration: 'none', fontWeight: 600, display: 'inline-block', marginBottom: '24px' }}>Visit Eventbrite Blog</a>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        <ResourceCard title="Digital Marketing Guide for Events" />
        <ResourceCard title="Safety Playbook for Events" />
        <ResourceCard title="10 Best Ways to Market and Sell Out Your Event" />
      </div>
    </div>
  );
};

const ResourceCard: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eeeff2',
      borderRadius: '8px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '200px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <div style={{ width: '20px', height: '20px', background: '#ff500f', borderRadius: '4px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '10px', left: 0, right: 0, height: '10px', background: '#fff' }}></div>
        </div>
        <span style={{ fontSize: '11px', fontWeight: 600, color: 'rgb(111, 114, 135)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Eventbrite<br/>Marketing Experts</span>
      </div>
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'rgb(30, 10, 60)', margin: '0 0 auto 0', lineHeight: '24px' }}>{title}</h3>
      <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#3659e3', fontSize: '13px', fontWeight: 600, textDecoration: 'none', marginTop: '24px' }}>
        Read article
      </a>
    </div>
  );
};

export default TopResources;
