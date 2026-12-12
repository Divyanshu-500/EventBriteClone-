import React from 'react';

const Checklist: React.FC = () => {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eeeff2',
      borderRadius: '8px',
      padding: '32px',
      marginBottom: '40px'
    }}>
      <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>Your checklist</h2>
      <p style={{ fontSize: '15px', color: 'rgb(30, 10, 60)', margin: '0 0 32px 0' }}>We make it easy to plan successful events. Here's how to start!</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* Active item */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #3659e3', marginTop: '2px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#3659e3' }} />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#3659e3', margin: '0 0 4px 0' }}>Create event</h4>
            <p style={{ fontSize: '13px', color: 'rgb(111, 114, 135)', margin: 0, lineHeight: '20px' }}>Publish an event, to reach millions of people on Eventbrite.</p>
          </div>
          <button style={{
            background: '#3659e3',
            color: '#fff',
            border: 'none',
            borderRadius: '999px',
            height: '36px',
            padding: '0 24px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <span style={{ fontSize: '18px', fontWeight: 400 }}>+</span> Start here
          </button>
        </div>

        {/* Inactive item 1 */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #d2d6df', marginTop: '2px' }} />
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#3659e3', margin: '0 0 4px 0' }}>Set up your organizer profile</h4>
            <p style={{ fontSize: '13px', color: 'rgb(111, 114, 135)', margin: 0, lineHeight: '20px' }}>Highlight your brand by adding your organizer name, image, and bio.</p>
          </div>
        </div>

        {/* Inactive item 2 */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #d2d6df', marginTop: '2px' }} />
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#3659e3', margin: '0 0 4px 0' }}>Add your bank account</h4>
            <p style={{ fontSize: '13px', color: 'rgb(111, 114, 135)', margin: 0, lineHeight: '20px' }}>Store it for fast, secure monthly payouts running back locally.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Checklist;
