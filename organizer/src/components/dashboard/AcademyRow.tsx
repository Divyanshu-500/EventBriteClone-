import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AcademyRow: React.FC = () => {
  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: 0, letterSpacing: '-0.5px' }}>Level up your skills at Eventbrite Academy</h2>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F8F7FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronLeft size={20} color="rgb(111, 114, 135)" />
          </button>
          <button style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F8F7FA', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ChevronRight size={20} color="rgb(111, 114, 135)" />
          </button>
        </div>
      </div>
      <a href="#" style={{ fontSize: '14px', color: '#3659e3', textDecoration: 'none', fontWeight: 600, display: 'inline-block', marginBottom: '24px' }}>Visit Eventbrite Academy</a>

      <div style={{
        display: 'flex',
        gap: '16px',
        overflowX: 'auto',
        paddingBottom: '16px', // space for scrollbar or shadow
        msOverflowStyle: 'none', 
        scrollbarWidth: 'none', 
      }}>
        <CourseCard title="Create Tickets" duration="23 min" description="This quick video shows you how to create different ticket types for your next..." />
        <CourseCard title="Getting Paid via Eventbrite" duration="7 min" description="This course will walk you through how to add a payout method to get paid with Eventbrite Payment Processing." />
        <CourseCard title="Order Confirmation" duration="14 min" description="Communicate essential details about things like parking, checking in at the event, things to bring, and more." />
        <CourseCard title="Refund Policy" duration="5 min" description="Learn how to clearly state your refund policy to save time and headache." />
      </div>
    </div>
  );
};

const CourseCard: React.FC<{ title: string, duration: string, description: string }> = ({ title, duration, description }) => {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #eeeff2',
      borderRadius: '8px',
      display: 'flex',
      flexDirection: 'column',
      minWidth: '240px',
      flexShrink: 0
    }}>
      <div style={{ height: '140px', background: '#f8f7fa', borderTopLeftRadius: '8px', borderTopRightRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Placeholder for vector illustration */}
        <div style={{ color: 'rgb(111, 114, 135)', fontSize: '12px' }}>[Illustration]</div>
      </div>
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'rgb(111, 114, 135)', letterSpacing: '0.5px' }}>📺 COURSE</span>
          <span style={{ fontSize: '11px', fontWeight: 500, color: 'rgb(111, 114, 135)' }}>{duration}</span>
        </div>
        <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'rgb(30, 10, 60)', margin: '0 0 8px 0', lineHeight: '20px' }}>{title}</h3>
        <p style={{ fontSize: '12px', color: 'rgb(111, 114, 135)', margin: '0 0 16px 0', lineHeight: '18px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {description}
        </p>
        <div style={{ marginTop: 'auto' }}>
          <a href="#" style={{ color: '#3659e3', fontSize: '13px', fontWeight: 600, textDecoration: 'none' }}>View course</a>
        </div>
      </div>
    </div>
  );
};

export default AcademyRow;
