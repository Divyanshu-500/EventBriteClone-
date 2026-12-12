import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FONT_FAMILY =
  "-apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const styles = {
  nav: {
    height: '64px',
    width: '100%',
    background: '#FFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    boxSizing: 'border-box' as const,
    position: 'sticky' as const,
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid #eeeff2',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
    lineHeight: '0',
  },
  brandMark: {
    width: '17px',
    height: '20px',
    display: 'block',
  },
  brandText: {
    fontFamily: FONT_FAMILY,
    fontSize: '16px',
    fontWeight: 800,
    lineHeight: '20px',
    fontStyle: 'normal',
    color: '#ff500f',
    width: '80px',
    height: '16px',
    display: 'inline-flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  link: (hovered: boolean, width: string): React.CSSProperties => ({
    fontFamily: FONT_FAMILY,
    fontSize: '15px',
    fontWeight: 800,
    lineHeight: '20px',
    fontStyle: 'normal',
    color: 'rgb(22, 23, 25)',
    textDecoration: 'none',
    letterSpacing: 'normal',
    WebkitFontSmoothing: 'antialiased' as const,
    width,
    height: '40px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box' as const,
    borderRadius: '999px',
    background: hovered ? '#e4e4e7' : 'transparent',
    transition: 'background 0.15s ease',
    flexShrink: 0,
  }),
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  buttonBase: {
    fontFamily: FONT_FAMILY,
    fontSize: '15px',
    fontWeight: 800,
    lineHeight: '20px',
    fontStyle: 'normal',
    height: '40px',
    padding: '0 24px',
    boxSizing: 'border-box' as const,
    borderRadius: '999px',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    cursor: 'pointer',
    letterSpacing: 'normal',
    WebkitFontSmoothing: 'antialiased' as const,
    transition: 'filter 0.2s ease',
  },
  buttonLight: {
    background: '#dbdde1',
    color: '#000000',
  },
  buttonDark: {
    background: '#111111',
    color: '#ffffff',
  },
};

const NAV_LINKS: { label: string; width: string }[] = [
  { label: 'Features', width: '113px' },
  { label: 'Event Types', width: '139px' },
  { label: 'Resources', width: '126px' },
  { label: 'Pricing', width: '100px' },
];

const Navbar: React.FC = () => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.brand} aria-label="Organizer home">
          <img
            src="/assets/eb-logo.svg"
            alt="Eventbrite mark"
            style={styles.brandMark}
          />
          <span style={styles.brandText}>Organizer</span>
        </Link>

        <div style={styles.links} aria-label="Primary navigation">
          {NAV_LINKS.map(({ label, width }) => (
            <a
              key={label}
              href="#"
              style={styles.link(hoveredLink === label, width)}
              onMouseEnter={() => setHoveredLink(label)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <div style={styles.actions}>
        <a
          href="#"
          style={{ ...styles.buttonBase, ...styles.buttonLight }}
        >
          Contact Sales
        </a>
        <Link
          to="/login"
          style={{ ...styles.buttonBase, ...styles.buttonDark }}
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
