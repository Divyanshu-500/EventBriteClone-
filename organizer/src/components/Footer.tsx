import React from 'react';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const footerColumns = [
  {
    heading: 'Event Creation',
    links: ['Sell Tickets Online', 'Event Registration Software', 'Event Payment System', 'Reserved Seating Ticketing', 'Timed Entry Ticketing'],
  },
  {
    heading: 'Event Promotion',
    links: ['Eventbrite Ads', 'Email Marketing For Events', 'TikTok Promotion'],
  },
  {
    heading: 'Event Hosting',
    links: ['Eventbrite Check-In App', 'Contactless Payments'],
  },
  {
    heading: 'All Features',
    links: ['All Eventbrite Features'],
  },
];

const footerColumns2 = [
  {
    heading: 'By Industry',
    links: ['Sell Music Tickets', 'Nightclub Management Software', 'Food & Drink Event Ticketing', 'Performing Arts Ticketing Software', 'Corporate Ticketing'],
  },
  {
    heading: 'By Use Case',
    links: ['Sell Concert Tickets Online', 'Sell Music Festival Tickets', 'Nonprofit Event Registration', 'Party Ticketing Software'],
  },
  {
    heading: 'By Seasonal Moments',
    links: ['Halloween Party Planning', "St. Patrick's Day Party Planning", 'Christmas Party Planning', "Valentine's Party Planning"],
  },
];

const footerColumns3 = [
  {
    heading: 'Learn',
    links: ['Blog', 'Resources for Event Organizers', 'How to Use Eventbrite', 'App Marketplace'],
  },
  {
    heading: 'Connect',
    links: ['Community', 'Webinars', 'Developers'],
  },
  {
    heading: 'Help & Support',
    links: ['Help', 'Contact Support'],
  },
];

const bottomLinks = ['Status', 'Terms', 'Privacy', 'Accessibility', 'Cookies', 'Manage Cookie Preferences', 'Do Not Sell or Share My Personal Information'];

const SocialIcon: React.FC<{ d: string }> = ({ d }) => (
  <a href="#" style={{
    width: '40px', height: '40px', borderRadius: '50%',
    border: '1.5px solid rgb(22,23,25)', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    color: 'rgb(22,23,25)', textDecoration: 'none',
    transition: 'background 0.2s',
  }}
    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(22,23,25,0.06)'}
    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'}
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
  </a>
);

const FooterColumn: React.FC<{ groups: { heading: string; links: string[] }[] }> = ({ groups }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', flex: 1 }}>
    {groups.map((group) => (
      <div key={group.heading} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <p style={{
          fontSize: '18px', fontWeight: 500, color: 'rgb(22,23,25)',
          lineHeight: '23px', margin: '0 0 4px 0',
        }}>
          {group.heading}
        </p>
        {group.links.map((link) => (
          <a key={link} href="#" style={{
            fontSize: '15px', fontWeight: 400, color: 'rgb(37,39,43)',
            lineHeight: '20px', textDecoration: 'none',
            transition: 'opacity 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7'}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '1'}
          >
            {link}
          </a>
        ))}
      </div>
    ))}
  </div>
);

const Footer: React.FC = () => {
  return (
    <footer style={{
      width: '100%',
      background: '#ECEAE3',
      fontFamily: FONT,
      display: 'flex',
      justifyContent: 'center',
      boxSizing: 'border-box',
      minHeight: '833px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1440px',
        paddingLeft: '48px',
        paddingRight: '48px',
        paddingTop: '32px',
        paddingBottom: '32px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}>

        {/* ── Links grid: 1288×531 ── */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '24px',
          marginBottom: '40px',
        }}>
          <FooterColumn groups={footerColumns} />
          <FooterColumn groups={footerColumns2} />
          <FooterColumn groups={footerColumns3} />
        </div>

        {/* ── CTA buttons + social icons row ── */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '32px',
        }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button style={{
              padding: '12px 20px',
              borderRadius: '999px',
              border: 'none',
              background: 'rgb(22,23,25)',
              color: '#ffffff',
              fontSize: '15px',
              fontWeight: 500,
              fontFamily: FONT,
              cursor: 'pointer',
              lineHeight: '20px',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.opacity = '1'}
            >
              Get Started
            </button>
            <button style={{
              padding: '12px 20px',
              borderRadius: '999px',
              border: '1.5px solid rgb(22,23,25)',
              background: 'transparent',
              color: 'rgb(22,23,25)',
              fontSize: '15px',
              fontWeight: 500,
              fontFamily: FONT,
              cursor: 'pointer',
              lineHeight: '20px',
              whiteSpace: 'nowrap',
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(22,23,25,0.06)'}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'transparent'}
            >
              Contact Sales
            </button>
          </div>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* TikTok */}
            <SocialIcon d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
            {/* LinkedIn */}
            <SocialIcon d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
            {/* Instagram */}
            <SocialIcon d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            {/* X/Twitter */}
            <SocialIcon d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            {/* Facebook */}
            <SocialIcon d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{
          borderTop: '1px solid rgba(22,23,25,0.15)',
          paddingTop: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 0', alignItems: 'center' }}>
            {bottomLinks.map((link, i) => (
              <React.Fragment key={link}>
                <a href="#" style={{
                  fontSize: '15px', fontWeight: 400, color: 'rgb(37,39,43)',
                  lineHeight: '20px', textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7'}
                  onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '1'}
                >
                  {link}
                </a>
                {i < bottomLinks.length - 1 && (
                  <span style={{ margin: '0 8px', color: 'rgb(37,39,43)', fontSize: '15px' }}>·</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <p style={{ fontSize: '15px', fontWeight: 400, color: 'rgb(37,39,43)', margin: 0, lineHeight: '20px' }}>
            © 2026 Eventbrite
          </p>

          {/* Logo */}
          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="20" height="24" viewBox="0 0 20 25" fill="rgb(22,23,25)" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.827 19.6136C19.827 18.2185 19.1857 16.974 18.1822 16.1573L10.2164 9.94629C10.0845 9.84531 10.2191 9.64069 10.3653 9.72219L13.4761 11.4645C14.8862 12.2546 16.6684 11.7975 17.5231 10.4255C18.4231 8.97814 17.9474 7.07197 16.4691 6.21898L11.9029 3.58027C11.7586 3.49613 11.8649 3.27645 12.0216 3.33757L14.1191 4.17728C14.1245 4.17905 14.1732 4.19677 14.1927 4.20385C14.4159 4.2818 14.6541 4.32432 14.9039 4.32432C16.0421 4.32432 16.9757 3.42438 17.0563 2.35437C17.1609 0.96903 16.1006 0 14.8357 0H5.13922C3.89472 0 2.84863 1.01775 2.86546 2.25959C2.87343 2.91949 3.16928 3.50853 3.63253 3.91244C3.98153 4.21625 5.15694 5.15694 5.71586 5.60337C5.81595 5.68309 5.75926 5.84252 5.63171 5.84252H3.69099C1.65018 5.85492 0 7.51308 0 9.55566C0 10.5885 0.421625 11.523 1.10278 12.1953L12.3379 22.8732C13.1333 23.6146 14.1997 24.069 15.3734 24.069C17.834 24.069 19.827 22.0733 19.827 19.6136Z" />
              </svg>
              <svg width="120" height="28" viewBox="0 0 156 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="28" fontFamily={FONT} fontSize="28" fontWeight="700" fill="rgb(22,23,25)">eventbrite</text>
              </svg>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              border: '1.5px solid rgb(22,23,25)', borderRadius: '999px',
              padding: '8px 16px', cursor: 'pointer', fontSize: '15px',
              fontWeight: 500, color: 'rgb(22,23,25)', lineHeight: '20px',
            }}>
              United States
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;