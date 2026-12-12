import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const FONT = "'Founders Grotesk R', -apple-system, 'system-ui', Roboto, 'Helvetica Neue', Helvetica, Tahoma, Arial, sans-serif";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // Bypass authentication and navigate to the dashboard
      navigate('/dashboard');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: "url('/assets/background-login image.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          background: '#ffffff',
          borderRadius: '2px',
          padding: '48px 48px',
          boxSizing: 'border-box',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          textAlign: 'center',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'inline-block', marginBottom: '32px' }}>
          <svg width="120" height="28" viewBox="0 0 156 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g fill="#ff500f">
              <path d="M19.827 19.6136C19.827 18.2185 19.1857 16.974 18.1822 16.1573L10.2164 9.94629C10.0845 9.84531 10.2191 9.64069 10.3653 9.72219L13.4761 11.4645C14.8862 12.2546 16.6684 11.7975 17.5231 10.4255C18.4231 8.97814 17.9474 7.07197 16.4691 6.21898L11.9029 3.58027C11.7586 3.49613 11.8649 3.27645 12.0216 3.33757L14.1191 4.17728C14.1245 4.17905 14.1732 4.19677 14.1927 4.20385C14.4159 4.2818 14.6541 4.32432 14.9039 4.32432C16.0421 4.32432 16.9757 3.42438 17.0563 2.35437C17.1609 0.96903 16.1006 0 14.8357 0H5.13922C3.89472 0 2.84863 1.01775 2.86546 2.25959C2.87343 2.91949 3.16928 3.50853 3.63253 3.91244C3.98153 4.21625 5.15694 5.15694 5.71586 5.60337C5.81595 5.68309 5.75926 5.84252 5.63171 5.84252H3.69099C1.65018 5.85492 0 7.51308 0 9.55566C0 10.5885 0.421625 11.523 1.10278 12.1953L12.3379 22.8732C13.1333 23.6146 14.1997 24.069 15.3734 24.069C17.834 24.069 19.827 22.0733 19.827 19.6136Z" />
              <text x="26" y="24" fontFamily={FONT} fontSize="28" fontWeight="800" fill="#ff500f" letterSpacing="-1px">eventbrite</text>
            </g>
          </svg>
        </Link>

        {/* Heading */}
        <h1
          style={{
            fontSize: '32px',
            fontWeight: 800,
            color: 'rgb(30, 10, 60)',
            margin: '0 0 32px 0',
            lineHeight: '40px',
            textAlign: 'left',
          }}
        >
          Welcome!<br/>What's your email?
        </h1>

        {/* Content */}
        <form onSubmit={handleContinue} style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
          {/* Input field */}
          <div style={{ position: 'relative' }}>
            <label style={{
              position: 'absolute',
              top: '-8px',
              left: '12px',
              background: '#fff',
              padding: '0 4px',
              fontSize: '12px',
              color: '#3659e3',
              fontWeight: 600,
            }}>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #3659e3',
                borderRadius: '2px',
                fontSize: '15px',
                fontFamily: FONT,
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              height: '52px',
              background: '#d1410c',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 600,
              fontFamily: FONT,
              cursor: 'pointer',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Continue
          </button>
        </form>

        {/* Separator */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '32px 0', color: 'rgb(111, 114, 135)', fontSize: '13px' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgb(238, 237, 242)' }}></div>
          <span style={{ padding: '0 16px' }}>Or sign in with</span>
          <div style={{ flex: 1, height: '1px', background: 'rgb(238, 237, 242)' }}></div>
        </div>

        <p style={{ fontSize: '12px', color: 'rgb(111, 114, 135)', lineHeight: '18px', margin: '0 0 32px 0', textAlign: 'center' }}>
          By clicking Continue or the Apple, Google, or Facebook icons, you agree to Eventbrite's <a href="#" style={{ color: '#3659e3', textDecoration: 'none' }}>Terms of Service</a> and <a href="#" style={{ color: '#3659e3', textDecoration: 'none' }}>Privacy Policy</a>.
        </p>

        {/* Social Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '48px' }}>
          <button
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid rgb(238, 237, 242)',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgb(111, 114, 135)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgb(238, 237, 242)')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#000" d="M16 14.6c-.02-3.88 3.16-5.74 3.3-5.83-1.8-2.63-4.59-2.98-5.56-3.03-2.38-.24-4.63 1.4-5.84 1.4-1.2 0-3.08-1.38-5.04-1.34-2.54.04-4.88 1.47-6.18 3.73-2.64 4.58-.68 11.37 1.88 15.08 1.25 1.8 2.72 3.82 4.67 3.74 1.87-.08 2.58-1.22 4.84-1.22 2.25 0 2.92 1.22 4.88 1.18 2.01-.04 3.3-1.86 4.53-3.66 1.43-2.09 2.01-4.11 2.04-4.22-.05-.02-3.5-1.34-3.52-5.4zM14.07 4.19c1.03-1.25 1.72-2.99 1.53-4.71-1.48.06-3.3 1-4.37 2.26-.95 1.11-1.78 2.9-1.54 4.59 1.66.13 3.34-.89 4.38-2.14z"/></svg>
          </button>
          <button
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid rgb(238, 237, 242)',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgb(111, 114, 135)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgb(238, 237, 242)')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          </button>
          <button
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              border: '1px solid rgb(238, 237, 242)',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgb(111, 114, 135)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgb(238, 237, 242)')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </button>
        </div>

        <a href="#" style={{ fontSize: '13px', color: '#3659e3', textDecoration: 'none', fontWeight: 500 }}>
          Need help finding your tickets?
        </a>

      </div>
    </div>
  );
};

export default Login;
