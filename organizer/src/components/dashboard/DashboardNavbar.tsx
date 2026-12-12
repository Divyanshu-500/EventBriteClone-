import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, ChevronDown, Calendar, ChevronRight, X, Edit2, Wand2, Eye } from 'lucide-react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

interface DashboardNavbarProps {
  showEventActions?: boolean;
}

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({ 
  showEventActions = false, 
}) => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '64px',
        background: '#fff',
        borderBottom: '1px solid #eeeff2',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        boxSizing: 'border-box',
        fontFamily: FONT,
      }}>
        {/* Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <svg width="120" height="28" viewBox="0 0 156 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g fill="#ff500f">
              <path d="M19.827 19.6136C19.827 18.2185 19.1857 16.974 18.1822 16.1573L10.2164 9.94629C10.0845 9.84531 10.2191 9.64069 10.3653 9.72219L13.4761 11.4645C14.8862 12.2546 16.6684 11.7975 17.5231 10.4255C18.4231 8.97814 17.9474 7.07197 16.4691 6.21898L11.9029 3.58027C11.7586 3.49613 11.8649 3.27645 12.0216 3.33757L14.1191 4.17728C14.1245 4.17905 14.1732 4.19677 14.1927 4.20385C14.4159 4.2818 14.6541 4.32432 14.9039 4.32432C16.0421 4.32432 16.9757 3.42438 17.0563 2.35437C17.1609 0.96903 16.1006 0 14.8357 0H5.13922C3.89472 0 2.84863 1.01775 2.86546 2.25959C2.87343 2.91949 3.16928 3.50853 3.63253 3.91244C3.98153 4.21625 5.15694 5.15694 5.71586 5.60337C5.81595 5.68309 5.75926 5.84252 5.63171 5.84252H3.69099C1.65018 5.85492 0 7.51308 0 9.55566C0 10.5885 0.421625 11.523 1.10278 12.1953L12.3379 22.8732C13.1333 23.6146 14.1997 24.069 15.3734 24.069C17.834 24.069 19.827 22.0733 19.827 19.6136Z" />
              <text x="26" y="24" fontFamily={FONT} fontSize="28" fontWeight="800" fill="#ff500f" letterSpacing="-1px">eventbrite</text>
            </g>
          </svg>
        </Link>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          
          {showEventActions ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginRight: '16px' }}>
               <button 
                 onClick={() => window.open('/events/preview', '_blank')}
                 style={{
                   display: 'flex',
                   alignItems: 'center',
                   gap: '8px',
                   color: '#39364f',
                   background: 'transparent',
                   border: 'none',
                   padding: '8px 12px',
                   borderRadius: '4px',
                   fontWeight: 700,
                   fontSize: '13px',
                   cursor: 'pointer',
                   fontFamily: FONT,
                   transition: 'background 0.2s'
                 }}
                 className="hover:bg-[#f8f7fa]"
               >
                 <Eye size={18} color="#6f7287" strokeWidth={2.5} />
                 <span>Preview Your Event</span>
               </button>

               <button style={{
                 color: '#39364f',
                 background: 'transparent',
                 border: 'none',
                 padding: '8px 12px',
                 borderRadius: '4px',
                 fontWeight: 700,
                 fontSize: '13px',
                 cursor: 'pointer',
                 fontFamily: FONT,
                 transition: 'background 0.2s'
               }} className="hover:bg-[#f8f7fa]">
                 Publish
               </button>

               <button style={{
                 display: 'flex',
                 alignItems: 'center',
                 gap: '6px',
                 color: '#39364f',
                 background: 'transparent',
                 border: 'none',
                 padding: '8px 12px',
                 borderRadius: '4px',
                 fontWeight: 700,
                 fontSize: '13px',
                 cursor: 'pointer',
                 fontFamily: FONT,
                 transition: 'background 0.2s'
               }} className="hover:bg-[#f8f7fa]">
                 More <ChevronDown size={14} color="#6f7287" />
               </button>
            </div>
          ) : (
            /* Create Dropdown Wrapper */
            <div 
              style={{ position: 'relative' }}
              onMouseEnter={() => setIsCreateOpen(true)}
              onMouseLeave={() => setIsCreateOpen(false)}
            >
              <button style={{
                height: '40px',
                padding: '0 16px',
                border: '1px solid #d1410c',
                borderRadius: '999px',
                background: 'transparent',
                color: '#d1410c',
                fontWeight: 600,
                fontSize: '14px',
                fontFamily: FONT,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '18px', lineHeight: 1 }}>+</span> Create
              </button>

              {/* Dropdown Menu */}
              {isCreateOpen && (
                <div style={{ position: 'absolute', right: 0, top: '100%', paddingTop: '8px', zIndex: 1010 }}>
                  <div style={{
                    width: '240px',
                    background: '#fff',
                    borderRadius: '12px',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    border: '1px solid #eeeff2',
                    padding: '8px 0'
                  }}>
                    <button 
                      onClick={() => {
                        setIsCreateOpen(false);
                        setIsModalOpen(true);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                        color: '#1e0a3c',
                        fontFamily: FONT
                      }}
                      className="hover:bg-[#f8f7fa]"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Calendar size={18} color="#6f7287" />
                        <span style={{ fontWeight: 600, fontSize: '14px' }}>Event</span>
                      </div>
                      <ChevronRight size={16} color="#6f7287" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <button style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Bell color="#4b4d63" size={20} />
          </button>

          <button style={{
            height: '40px',
            padding: '4px 12px 4px 4px',
            border: '1px solid #eeeff2',
            borderRadius: '999px',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            fontFamily: FONT,
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: '#3659e3',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 600,
            }}>
              Aa
            </div>
            <span style={{ fontSize: '14px', color: '#1e0a3c', fontWeight: 500 }}>aaditya basisth</span>
            <ChevronDown color="#4b4d63" size={16} />
          </button>
        </div>
      </nav>

      {/* Creation Modal */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)',
          padding: '16px',
          fontFamily: FONT
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '768px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
            position: 'relative'
          }}>
            <button 
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                padding: '8px',
                background: 'transparent',
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                color: '#6b7280',
                transition: 'background 0.2s'
              }}
              className="hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            
            <div style={{ padding: '48px 32px 64px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, textAlign: 'center', color: '#1e0a3c', marginBottom: '48px' }}>How do you want to build your event?</h2>
              
              <div style={{ display: 'flex', gap: '24px', maxWidth: '672px', margin: '0 auto' }}>
                {/* Scratch Card */}
                <button 
                  onClick={() => {
                    setIsModalOpen(false);
                    window.location.href = '/manage/events/create';
                  }}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    border: '2px solid #eeeff2',
                    borderRadius: '12px',
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    background: '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  className="hover:border-[#3659e3] hover:shadow-lg group"
                >
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#f8f7fa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px',
                    transition: 'background 0.2s'
                  }} className="group-hover:bg-[#e8ecfa]">
                    <Edit2 size={24} color="#3659e3" style={{ transform: 'rotate(-90deg)' }} />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e0a3c', marginBottom: '12px' }}>Start from scratch</h3>
                  <p style={{ fontSize: '14px', color: '#6f7287', lineHeight: 1.6 }}>Add all your event details, create new tickets, and set up recurring events</p>
                </button>

                {/* AI Card */}
                <button 
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    border: '2px solid #eeeff2',
                    borderRadius: '12px',
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    background: '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  className="hover:border-[#3659e3] hover:shadow-lg group"
                >
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#f8f7fa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '24px',
                    transition: 'background 0.2s'
                  }} className="group-hover:bg-[#e8ecfa]">
                    <Wand2 size={24} color="#3659e3" />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e0a3c', marginBottom: '12px' }}>Create my event faster with AI</h3>
                  <p style={{ fontSize: '14px', color: '#6f7287', lineHeight: 1.6 }}>Answer a few quick questions to generate an event that's ready to publish almost instantly</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DashboardNavbar;
