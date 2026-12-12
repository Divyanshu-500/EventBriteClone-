import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CommunitySpotlight: React.FC = () => {
  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: 0, letterSpacing: '-0.5px' }}>Community spotlight</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F8F7FA', border: '1px solid #eeeff2', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronLeft size={20} color="rgb(111, 114, 135)" />
          </button>
          <button style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F8F7FA', border: '1px solid #eeeff2', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronRight size={20} color="rgb(111, 114, 135)" />
          </button>
        </div>
      </div>

      <div style={{
        background: '#fff',
        border: '1px solid #eeeff2',
        borderRadius: '8px',
        display: 'flex',
        overflow: 'hidden',
        minHeight: '280px'
      }}>
        {/* Community image */ }
        <div style={{ width: '300px', flexShrink: 0, display: 'flex' }}>
          <img 
            src="/assets/prashant.jpg" 
            alt="Prashant at Jai Ho! Dance Party" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>
        
        <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#ff500f', margin: '0 0 16px 0' }}>Meet Prashant</h3>
          <blockquote style={{ fontSize: '18px', fontWeight: 600, color: 'rgb(30, 10, 60)', margin: '0 0 16px 0', lineHeight: '26px' }}>
            "As someone who completely relies on people buying tickets to [our] event to get the word out, Eventbrite plays a huge part in my business."
          </blockquote>
          <p style={{ fontSize: '13px', color: 'rgb(111, 114, 135)', margin: '0 0 32px 0' }}>
            Prashant, Founder of Jai Ho! Dance Party and Bollywood Dreams Entertainment
          </p>
          <div>
            <button style={{
              height: '44px',
              padding: '0 24px',
              background: 'transparent',
              border: '2px solid rgb(210, 214, 223)',
              borderRadius: '4px',
              color: 'rgb(30, 10, 60)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Read article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CommunitySpotlight;
