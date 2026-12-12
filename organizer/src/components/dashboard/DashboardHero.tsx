import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Pencil } from 'lucide-react';

const DashboardHero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div style={{ marginBottom: '40px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: '0 0 24px 0', letterSpacing: '-0.5px' }}>
        Hello there, Aaditya
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Card 1 */}
        <div style={{
          background: '#fff',
          borderRadius: '8px',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          border: '1px solid #eeeff2',
        }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F8F7FA', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Pencil color="#3659e3" size={20} />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'rgb(30, 10, 60)', margin: '0 0 8px 0' }}>Start from scratch</h3>
          <p style={{ fontSize: '14px', color: 'rgb(111, 114, 135)', margin: '0 0 24px 0', lineHeight: '20px' }}>
            Add all your event details, create new tickets, and set up recurring events
          </p>
          <button 
            onClick={() => navigate('/manage/events/create')}
            style={{
              height: '44px',
              padding: '0 24px',
              background: 'transparent',
              border: '2px solid rgb(210, 214, 223)',
              borderRadius: '4px',
              color: 'rgb(30, 10, 60)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Create event
          </button>
        </div>

        {/* Card 2 */}
        <div style={{
          background: '#F8F7FA', 
          borderRadius: '8px',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          border: '1px solid #eeeff2',
        }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Sparkles color="#3659e3" size={20} />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'rgb(30, 10, 60)', margin: '0 0 8px 0' }}>Create my event faster with AI</h3>
          <p style={{ fontSize: '14px', color: 'rgb(111, 114, 135)', margin: '0 0 24px 0', lineHeight: '20px' }}>
            Answer a few quick questions to generate an event that's ready to publish almost instantly
          </p>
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
            Create with AI
          </button>
        </div>
      </div>
    </div>
  );
};
export default DashboardHero;
