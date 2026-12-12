import { Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-12" style={{ backgroundColor: '#1E0A3C' }}>
      {/* Main grid */}
      <div className="px-6 md:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded flex items-center justify-center font-black text-white text-lg" style={{ backgroundColor: '#D1410C' }}>
              E
            </div>
            <span className="text-white font-extrabold text-base tracking-tight">EventAdmin</span>
          </div>
          <p className="text-sm font-semibold leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
            A powerful admin panel for managing events, organizers, users, and platform analytics — all in one place.
          </p>
          <div className="flex items-center gap-2 pt-1">
            {[Twitter, Linkedin, Github].map((Icon) => (
              <a
                key={Icon.displayName}
                href="#"
                className="w-8 h-8 rounded flex items-center justify-center transition-colors"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#D1410C'; e.currentTarget.style.color = '#fff' }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>Quick Links</p>
          <ul className="space-y-2">
            {['Dashboard', 'Events', 'Users', 'Organizers', 'Analytics', 'Payments'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-sm font-semibold transition-colors"
                  style={{ color: 'rgba(255,255,255,0.65)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#D1410C'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>Support</p>
          <ul className="space-y-2">
            {['Help Center', 'Documentation', 'API Reference', 'Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-sm font-semibold transition-colors"
                  style={{ color: 'rgba(255,255,255,0.65)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#D1410C'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>Contact Us</p>
          <ul className="space-y-3">
            {[
              { icon: Mail,   text: 'support@eventadmin.in' },
              { icon: Phone,  text: '+91 98765 43210' },
              { icon: MapPin, text: '42 MG Road, Bengaluru, Karnataka 560001' },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2 text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.65)' }}>
                <Icon size={14} className="mt-0.5 shrink-0" style={{ color: '#D1410C' }} />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.35)' }}>
          © {year} EventAdmin. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {['Privacy', 'Terms', 'Cookies'].map((l) => (
            <a key={l} href="#" className="text-xs font-semibold transition-colors" style={{ color: 'rgba(255,255,255,0.35)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#D1410C'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
            >
              {l}
            </a>
          ))}
        </div>
        <p className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.35)' }}>v1.0.0</p>
      </div>
    </footer>
  )
}
