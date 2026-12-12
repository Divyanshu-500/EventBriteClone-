import React from 'react';
import Sidebar from '../components/Sidebar';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import { Search, List as ListIcon, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';

import CollectionsTab from '../components/events/CollectionsTab';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const Events: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<'events' | 'collections'>('collections');
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: FONT }}>
      <DashboardNavbar />
      <Sidebar />
      
      <main style={{ 
        marginLeft: '72px', 
        marginTop: '64px',
        padding: '48px',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Header */}
          <h1 style={{ fontSize: '44px', fontWeight: 800, color: 'rgb(30, 10, 60)', margin: '0 0 24px 0', letterSpacing: '-0.5px' }}>
            Events
          </h1>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid #eeeff2', marginBottom: '40px' }}>
            <button 
              onClick={() => setActiveTab('events')}
              style={{
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'events' ? '2px solid #3659e3' : '2px solid transparent',
              color: activeTab === 'events' ? '#3659e3' : 'rgb(111, 114, 135)',
              padding: '0 0 12px 0',
              fontWeight: 600,
              fontSize: '15px',
              fontFamily: FONT,
              cursor: 'pointer',
              transition: 'color 0.2s, border-bottom 0.2s'
            }}>Events</button>
            <button 
              onClick={() => setActiveTab('collections')}
              style={{
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'collections' ? '2px solid #3659e3' : '2px solid transparent',
              color: activeTab === 'collections' ? '#3659e3' : 'rgb(111, 114, 135)',
              padding: '0 0 12px 0',
              fontWeight: 600,
              fontSize: '15px',
              fontFamily: FONT,
              cursor: 'pointer',
              transition: 'color 0.2s, border-bottom 0.2s'
            }}>Collections</button>
          </div>

          {activeTab === 'events' ? (
            <>

          {/* Action Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              
              {/* Search */}
              <div style={{ position: 'relative', width: '280px' }}>
                <Search size={16} color="rgb(111, 114, 135)" style={{ position: 'absolute', left: '16px', top: '12px' }} />
                <input 
                  type="text" 
                  placeholder="Search events" 
                  style={{
                    width: '100%',
                    height: '40px',
                    padding: '0 16px 0 44px',
                    border: '1px solid rgb(210, 214, 223)',
                    borderRadius: '4px',
                    fontSize: '14px',
                    fontFamily: FONT,
                    outline: 'none',
                    color: 'rgb(30, 10, 60)'
                  }}
                />
              </div>

              {/* View Toggle */}
              <div style={{ display: 'flex', border: '1px solid rgb(210, 214, 223)', borderRadius: '999px', overflow: 'hidden', height: '40px', alignItems: 'center', padding: '2px', background: '#fff' }}>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: '#3659e3', color: '#fff',
                  border: 'none', borderRadius: '999px',
                  padding: '4px 16px', height: '34px',
                  fontSize: '14px', fontWeight: 600, fontFamily: FONT, cursor: 'pointer'
                }}>
                  <ListIcon size={16} /> List
                </button>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: 'transparent', color: 'rgb(30, 10, 60)',
                  border: 'none', borderRadius: '999px',
                  padding: '4px 16px', height: '34px',
                  fontSize: '14px', fontWeight: 600, fontFamily: FONT, cursor: 'pointer'
                }}>
                  <CalendarIcon size={16} /> Calendar
                </button>
              </div>

              {/* All events Dropdown */}
              <button style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                height: '40px', padding: '0 16px',
                background: '#4b4d63', color: '#fff', // Match screenshot: the dropdown is a dark blue/grey
                border: 'none', borderRadius: '999px',
                fontSize: '14px', fontWeight: 600, fontFamily: FONT, cursor: 'pointer'
              }}>
                All events <ChevronDown size={16} />
              </button>
            </div>

            {/* Create Event Button */}
            <button style={{
              height: '44px',
              padding: '0 24px',
              background: '#d1410c',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: 600,
              fontFamily: FONT,
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.opacity='0.9'}
            onMouseLeave={e => e.currentTarget.style.opacity='1'}
            >
              Create Event
            </button>
          </div>

          {/* Empty State */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '32px' }}>
            <div style={{ width: '120px', height: '120px', background: '#f8f7fa', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="14" width="48" height="40" rx="4" fill="#fff" stroke="rgb(111, 114, 135)" strokeWidth="3" />
                <path d="M16 8v10M48 8v10" stroke="rgb(111, 114, 135)" strokeWidth="3" strokeLinecap="round" />
                <rect x="8" y="26" width="48" height="3" fill="rgb(111, 114, 135)" />
                <path d="M14 34h6v6h-6zM24 34h6v6h-6zM34 34h6v6h-6zM44 34h6v6h-6zM14 44h6v6h-6zM24 44h6v6h-6z" fill="#D2D6DF" />
                <path d="M34 44h6v6h-6z" fill="#3659e3" />
                <path d="M44 44h6v6h-6z" fill="#ff500f" />
              </svg>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'rgb(111, 114, 135)' }}>No events to show</h3>
          </div>
            </>
          ) : (
            <CollectionsTab />
          )}

        </div>
      </main>
    </div>
  );
};

export default Events;
