import React from 'react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const checkItems = [
  'Flexible ticket types for in-person or online events',
  'Integrated email and social media marketing tools',
  'Secure and seamless attendee checkout',
  'Payouts before your event',
  'Detailed analytics and reporting',
];

const PublishEvents: React.FC = () => {
  return (
    <div style={{ width: '100%', fontFamily: FONT }}>

      {/* ── Top section: White background, Beige inner box ── */}
      <section
        style={{
          width: '100%',
          background: '#FFFFFF',
          display: 'flex',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '48px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '1440px',
            height: '393px',
            background: '#F5F5F0',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            paddingLeft: '48px',
            paddingRight: '48px',
            boxSizing: 'border-box',
            gap: '48px',
          }}
        >
          {/* Left */}
          <div
            style={{
              width: '648px',
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <h2
              style={{
                fontSize: '48px',
                fontWeight: 500,
                color: 'rgb(22, 23, 25)',
                margin: 0,
                lineHeight: '53px',
                letterSpacing: '-0.3px',
              }}
            >
              Publish your events for free
            </h2>
            <p
              style={{
                fontSize: '21px',
                fontWeight: 400,
                color: 'rgb(22, 23, 25)',
                margin: 0,
                lineHeight: '28px',
              }}
            >
              Reach more people on the world's largest and most trusted events marketplace. Everything you need to host standout events and earn more.
            </p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
              <button
                style={{
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'rgb(22, 23, 25)',
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: 600,
                  fontFamily: FONT,
                  cursor: 'pointer',
                  lineHeight: '20px',
                  whiteSpace: 'nowrap',
                  transition: 'opacity 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
              >
                Get started for free
              </button>
              <button
                style={{
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: '1.5px solid rgb(22, 23, 25)',
                  background: 'transparent',
                  color: 'rgb(22, 23, 25)',
                  fontSize: '15px',
                  fontWeight: 500,
                  fontFamily: FONT,
                  cursor: 'pointer',
                  lineHeight: '20px',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(22,23,25,0.06)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
              >
                Contact Sales
              </button>
            </div>
          </div>

          {/* Right checklist */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '0px',
            }}
          >
            <p
              style={{
                fontSize: '21px',
                fontWeight: 500,
                color: 'rgb(22, 23, 25)',
                margin: '0 0 16px 0',
                lineHeight: '26px',
              }}
            >
              The all-in-one toolkit to grow your events
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {checkItems.map((item, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '21px',
                    fontWeight: 400,
                    color: 'rgb(22, 23, 25)',
                    lineHeight: '26px',
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
                    <path d="M4 10l4.5 4.5 7.5-8" stroke="rgb(22,23,25)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Bottom: Hosting a large event ── */}
      <section
        style={{
          width: '100%',
          background: '#ffffff',
          display: 'flex',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '1440px',
            height: '420px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            paddingLeft: '48px',
            paddingRight: '48px',
            boxSizing: 'border-box',
            gap: '48px',
          }}
        >
          {/* Left */}
          <div
            style={{
              width: '648px',
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '16px',
            }}
          >
            <h2
              style={{
                fontSize: '48px',
                fontWeight: 500,
                color: 'rgb(22, 23, 25)',
                margin: 0,
                lineHeight: '53px',
                letterSpacing: '-0.3px',
              }}
            >
              Hosting a large or complex event?
            </h2>
            <p
              style={{
                fontSize: '21px',
                fontWeight: 400,
                color: 'rgb(22, 23, 25)',
                margin: 0,
                lineHeight: '28px',
              }}
            >
              We offer tailored plans for event pros with unique needs. Get personalized support, customized pricing, and more by partnering with our sales team.
            </p>
            <div style={{ marginTop: '8px' }}>
              <button
                style={{
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: '1.5px solid rgb(22, 23, 25)',
                  background: 'transparent',
                  color: 'rgb(22, 23, 25)',
                  fontSize: '15px',
                  fontWeight: 500,
                  fontFamily: FONT,
                  cursor: 'pointer',
                  lineHeight: '20px',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(22,23,25,0.06)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
              >
                Contact Sales
              </button>
            </div>
          </div>

          {/* Right image */}
          <div
            style={{
              width: '648px',
              height: '324px',
              flexShrink: 0,
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            <img
              src="/assets/9.webp"
              alt="People at a large event"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

    </div>
  );
};

export default PublishEvents;