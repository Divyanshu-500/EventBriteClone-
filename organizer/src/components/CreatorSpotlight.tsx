import React from 'react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const CreatorSpotlight: React.FC = () => {
  return (
    <section
      style={{
        width: '100%',
        background: '#f5f5f0',
        fontFamily: FONT,
        display: 'flex',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 1440 × 744 content box */}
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
          position: 'relative',
        }}
      >
        {/* Left: text — vertically centred */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <h2
            style={{
              fontSize: '48px',
              fontWeight: 700,
              color: 'rgb(22, 23, 25)',
              margin: 0,
              lineHeight: '63px',
              letterSpacing: '-0.5px',
            }}
          >
            Creator Spotlight
          </h2>

          <p
            style={{
              fontSize: '21px',
              fontWeight: 400,
              color: 'rgb(22, 23, 25)',
              margin: 0,
              lineHeight: '28px',
              maxWidth: '480px',
            }}
          >
            Discover how DJ Prashant makes music, community, and connection on the dance floor
          </p>

          {/* CTA row — max-width 279px so buttons don't stretch */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginTop: '8px',
              maxWidth: '279px',
            }}
          >
            <button
              style={{
                padding: '12px 20px',
                borderRadius: '999px',
                border: 'none',
                background: 'rgb(22, 23, 25)',
                color: '#ffffff',
                fontSize: '16px',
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
              Read DJ Prashant's story
            </button>
            <button
              style={{
                padding: '12px 20px',
                borderRadius: '999px',
                border: 'none',
                background: '#D0D1CE',
                color: 'rgb(22, 23, 25)',
                fontSize: '16px',
                fontWeight: 500,
                fontFamily: FONT,
                cursor: 'pointer',
                lineHeight: '20px',
                whiteSpace: 'nowrap',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
            >
              View other stories
            </button>
          </div>
        </div>

        {/* Right: image 648×648, 48px from top of section */}
        <div
          style={{
            flexShrink: 0,
            width: '648px',
            height: '648px',
            marginTop: '48px',
            alignSelf: 'flex-start',
            borderRadius: '16px',
            overflow: 'hidden',
          }}
        >
          <img
            src="/assets/image-5.webp"
            alt="DJ Prashant performing live"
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

export default CreatorSpotlight;