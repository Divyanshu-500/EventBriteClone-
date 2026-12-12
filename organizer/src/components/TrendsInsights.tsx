import React from 'react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

interface Article {
  image: string;
  alt: string;
  heading: string;
  description: string;
  cta: string;
}

const articles: Article[] = [
  {
    image: '/assets/8.1',
    alt: 'Crowd at a live event',
    heading: 'How to Sell Tickets: A Guidebook for Event Organizers',
    description: "Eventbrite's community of event creators sold 284 million tickets in 2022. Want to know how?",
    cta: 'Discover how to host a sold-out event',
  },
  {
    image: '/assets/8.2',
    alt: 'Three smiling event community members',
    heading: '9 Insider Tips for Building Your Events Community',
    description: `Event creators who sustain thriving communities often start from scratch. It's a mixture of strategies, programming, dedication, and guts that make steady growth — and significant impact — possible.`,
    cta: 'See how to build your community',
  },
  {
    image: '/assets/8.3',
    alt: 'Colourful event theme decorations',
    heading: '104 Event Themes + Real Examples to Inspire Your Next Event',
    description: "Not feeling creative? Here's a laundry list of event theme ideas to adopt or alter for your next event.",
    cta: 'Explore creative event themes',
  },
];

const TrendsInsights: React.FC = () => {
  return (
    <section
      style={{
        width: '100%',
        background: '#f5f5f0',
        fontFamily: FONT,
        display: 'flex',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '48px',
        boxSizing: 'border-box',
      }}
    >
      {/* White inner card 1440×656 */}
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          height: '656px',
          background: '#ffffff',
          borderRadius: '16px',
          boxSizing: 'border-box',
          paddingLeft: '48px',
          paddingRight: '48px',
          paddingTop: '48px',
          paddingBottom: '48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: 'rgb(61, 63, 67)',
              margin: 0,
              lineHeight: '20px',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            Eventbrite All Access
          </p>
          <h2
            style={{
              fontSize: '36px',
              fontWeight: 700,
              color: 'rgb(22, 23, 25)',
              margin: 0,
              lineHeight: '44px',
              letterSpacing: '-0.3px',
            }}
          >
            Trends and insights from industry experts
          </h2>
        </div>

        {/* Cards row */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '24px',
            width: '100%',
            alignItems: 'flex-start',
          }}
        >
          {articles.map((article, idx) => (
            <div
              key={idx}
              style={{
                width: '432px',
                height: '425px',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0px',
                boxSizing: 'border-box',
              }}
            >
              {/* Image 432×216 */}
              <div
                style={{
                  width: '100%',
                  height: '216px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                <img
                  src={article.image}
                  alt={article.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
              </div>

              {/* Heading box 432×53 */}
              <div
                style={{
                  width: '100%',
                  minHeight: '53px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginTop: '16px',
                }}
              >
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'rgb(22, 23, 25)',
                    margin: 0,
                    lineHeight: '26px',
                    letterSpacing: '-0.1px',
                  }}
                >
                  {article.heading}
                </h3>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: '14px',
                  fontWeight: 400,
                  color: 'rgb(61, 63, 67)',
                  margin: '12px 0 0 0',
                  lineHeight: '22px',
                }}
              >
                {article.description}
              </p>

              {/* CTA */}
              <a
                href="#"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '16px',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'rgb(22, 23, 25)',
                  textDecoration: 'none',
                  lineHeight: '20px',
                  transition: 'opacity 0.2s ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
              >
                {article.cta}
                <span style={{ fontSize: '16px', lineHeight: '1' }}>›</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendsInsights;