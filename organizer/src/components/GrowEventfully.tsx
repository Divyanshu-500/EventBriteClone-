import React from 'react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const GrowEventfully: React.FC = () => {
  return (
    <section
      style={{
        width: '100%',
        background: '#f5f5f0',
        fontFamily: FONT,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxSizing: 'border-box',
      }}
    >
      {/* ── Support & Resources section ── */}
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingLeft: '48px',
          paddingRight: '48px',
          paddingTop: '64px',
          paddingBottom: '64px',
          boxSizing: 'border-box',
        }}
      >
        <h2
          style={{
            fontSize: '40px',
            fontWeight: 500,
            color: 'rgb(22, 23, 25)',
            margin: '0 0 40px 0',
            lineHeight: '48px',
            letterSpacing: '-0.3px',
            textAlign: 'center',
          }}
        >
          Support and resources for event organizers
        </h2>

        {/* 2 resource cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '24px',
            width: '100%',
          }}
        >
          {/* Academy Card */}
          <div
            style={{
              flex: 1,
              background: '#FFFFFF',
              borderRadius: '8px',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
            }}
          >
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 500,
                color: 'rgb(22, 23, 25)',
                margin: '0 0 12px 0',
                lineHeight: '32px',
              }}
            >
              Eventbrite Academy
            </h3>
            <p
              style={{
                fontSize: '16px',
                fontWeight: 400,
                color: 'rgb(61, 63, 67)',
                margin: '0 0 24px 0',
                lineHeight: '24px',
              }}
            >
              Learn the ins & outs of event promotion and management to help you take your events to the next level
            </p>
            <a
              href="#"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '15px',
                fontWeight: 600,
                color: 'rgb(22, 23, 25)',
                textDecoration: 'none',
                lineHeight: '20px',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
            >
              Event Organizer Training
              <span style={{ fontSize: '16px', lineHeight: '1' }}>›</span>
            </a>
          </div>

          {/* Help Center Card */}
          <div
            style={{
              flex: 1,
              background: '#FFFFFF',
              borderRadius: '8px',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              boxSizing: 'border-box',
            }}
          >
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 500,
                color: 'rgb(22, 23, 25)',
                margin: '0 0 12px 0',
                lineHeight: '32px',
              }}
            >
              Eventbrite Help Center
            </h3>
            <p
              style={{
                fontSize: '16px',
                fontWeight: 400,
                color: 'rgb(61, 63, 67)',
                margin: '0 0 24px 0',
                lineHeight: '24px',
              }}
            >
              Easily access answers, tutorials, guides, and FAQs in Eventbrite's Help Center to effectively navigate and use the platform
            </p>
            <a
              href="#"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '15px',
                fontWeight: 600,
                color: 'rgb(22, 23, 25)',
                textDecoration: 'none',
                lineHeight: '20px',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
            >
              Get support
              <span style={{ fontSize: '16px', lineHeight: '1' }}>›</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Grow Eventfully: 744px tall, 48px padding each side ── */}
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          height: '744px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: '48px',
          paddingRight: '48px',
          boxSizing: 'border-box',
          gap: '48px',
        }}
      >
        {/* Left text — flex: 1 so it fills remaining space after 648px image */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '16px',
            minWidth: 0,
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
            Grow eventfully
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
            Explore all the built-in tools you need to start, run, and grow your business with events.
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

        {/* Right image: 648×648, flush top via alignSelf */}
        <div
          style={{
            width: '648px',
            height: '648px',
            flexShrink: 0,
            alignSelf: 'flex-start',
            marginTop: '48px',
            borderRadius: '16px',
            overflow: 'hidden',
          }}
        >
          <img
            src="/assets/10.webp"
            alt="People smiling and socializing"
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
  );
};

export default GrowEventfully;