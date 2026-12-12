import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Mail, Phone, MapPin, Shield, Edit3, Camera, Save,
  Bell, Lock, Globe, CheckCircle, Activity, CalendarDays, Ticket,
  Key, Monitor, Smartphone, Clock, TrendingUp, Award,
  AlertTriangle, ChevronRight, Zap, Star, Hash
} from 'lucide-react'

const stats = [
  { label: 'Events Reviewed', value: '1,284', change: '+24 this week', icon: CalendarDays, color: '#2563EB', bg: '#EFF6FF' },
  { label: 'Users Managed',   value: '8,492', change: '+138 this week', icon: User,         color: '#10B981', bg: '#ECFDF5' },
  { label: 'Tickets Handled', value: '24.6K', change: '+1.2K this week', icon: Ticket,       color: '#E85D26', bg: '#FFF7ED' },
  { label: 'Actions Taken',   value: '3,891', change: '+67 this week',  icon: Activity,     color: '#8B5CF6', bg: '#F5F3FF' },
]

const activityLog = [
  { action: 'Approved event "Sunburn Festival 2026"', time: '2 hours ago',  type: 'approve', detail: 'Mumbai · 12,000 capacity' },
  { action: 'Rejected event "Fake Concert Mumbai"',   time: '5 hours ago',  type: 'reject',  detail: 'Flagged as fraudulent' },
  { action: 'Banned user account #U-4821',            time: 'Yesterday',    type: 'ban',     detail: 'Repeated policy violations' },
  { action: 'Updated platform categories',            time: '2 days ago',   type: 'edit',    detail: 'Added 3 new subcategories' },
  { action: 'Approved organizer "BookMyShow Events"', time: '3 days ago',   type: 'approve', detail: 'Verified documents' },
  { action: 'Resolved payment dispute #P-9921',       time: '4 days ago',   type: 'edit',    detail: '₹4,500 refunded' },
]

const sessions = [
  { device: 'Chrome on macOS',  location: 'Mumbai, IN',    time: 'Active now',    icon: Monitor,     current: true  },
  { device: 'Safari on iPhone', location: 'Mumbai, IN',    time: '2 hours ago',   icon: Smartphone,  current: false },
  { device: 'Chrome on Windows',location: 'Delhi, IN',     time: '3 days ago',    icon: Monitor,     current: false },
]

const TABS = ['Overview', 'Security', 'Sessions']

const typeConfig = {
  approve: { color: '#10B981', bg: '#ECFDF5', label: 'Approved' },
  reject:  { color: '#EF4444', bg: '#FEF2F2', label: 'Rejected' },
  ban:     { color: '#F59E0B', bg: '#FFFBEB', label: 'Banned'   },
  edit:    { color: '#6B7280', bg: '#F9FAFB', label: 'Updated'  },
}

export default function Profile() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [editMode, setEditMode]   = useState(false)
  const [name,     setName]       = useState('Divyanshu Maurya')
  const [email,    setEmail]      = useState('divyanshu @eventadmin.in')
  const [phone,    setPhone]      = useState('+91 98765 43210')
  const [location, setLocation]   = useState('Mumbai, India')
  const [bio,      setBio]        = useState('Super Admin managing the EventAdmin platform. Overseeing all events, users, and transactions across India.')
  const [prefs,    setPrefs]      = useState({ emailNotif: true, publicProfile: false, twoFactor: true, loginAlerts: true })

  const togglePref = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }))

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }} className="space-y-5">

      {/* ── Hero card ── */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        style={{ background: '#fff', borderRadius: '22px', border: '1px solid #EAECF0', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', overflow: 'hidden' }}>

        {/* Banner */}
        <div style={{ height: '130px', position: 'relative', background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 45%, #3B82F6 100%)', overflow: 'hidden' }}>
          {/* decorative circles */}
          <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: 120, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', top: 20, right: 180, width: 60, height: 60, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          {/* online badge */}
          <div style={{ position: 'absolute', top: 16, right: 20, display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', borderRadius: 99, padding: '5px 12px', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ADE80', boxShadow: '0 0 6px #4ADE80' }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>Online</span>
          </div>
        </div>

        {/* Avatar + info row */}
        <div style={{ padding: '0 28px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '-48px', flexWrap: 'wrap', gap: 12 }}>
            {/* Avatar */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'linear-gradient(135deg, #E85D26, #FF8C5A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 800, color: '#fff', border: '4px solid #fff', boxShadow: '0 6px 20px rgba(232,93,38,0.4)', letterSpacing: '0.02em' }}>
                VM
              </div>
              <button style={{ position: 'absolute', bottom: 4, right: 4, width: 28, height: 28, borderRadius: '50%', background: '#2563EB', border: '2.5px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.4)' }}>
                <Camera size={12} color="#fff" />
              </button>
            </div>

            {/* Edit button */}
            <button onClick={() => setEditMode(!editMode)} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 18px', borderRadius: '11px', border: `1.5px solid ${editMode ? '#2563EB' : '#E8EAED'}`, background: editMode ? '#2563EB' : '#fff', color: editMode ? '#fff' : '#374151', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: editMode ? '0 4px 12px rgba(37,99,235,0.3)' : '0 1px 3px rgba(0,0,0,0.06)', transition: 'all 0.2s' }}>
              {editMode ? <><Save size={13} /> Save Changes</> : <><Edit3 size={13} /> Edit Profile</>}
            </button>
          </div>

          {/* Name + meta */}
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F1117', letterSpacing: '-0.02em', margin: 0 }}>{name}</h2>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 700, background: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)', color: '#2563EB', padding: '4px 10px', borderRadius: 99, border: '1px solid #BFDBFE' }}>
                <Shield size={10} /> Super Admin
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 700, background: '#FFFBEB', color: '#D97706', padding: '4px 10px', borderRadius: 99, border: '1px solid #FDE68A' }}>
                <Star size={10} fill="#D97706" /> Verified
              </span>
            </div>
            <p style={{ fontSize: 13, color: '#6B7280', marginTop: 4 }}>divyanshu @eventadmin.in · Mumbai, India · Member since Jan 2024</p>
            <p style={{ fontSize: 13, color: '#4B5563', marginTop: 8, lineHeight: 1.6, maxWidth: 560 }}>{bio}</p>
          </div>

          {/* Quick meta pills */}
          <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            {[
              { icon: Hash,  text: 'ID: ADM-001' },
              { icon: Clock, text: 'Last login: Today, 9:41 AM' },
              { icon: Zap,   text: 'Platform v2.4.1' },
            ].map(({ icon: Icon, text }) => (
              <span key={text} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: '#6B7280', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 8, padding: '4px 10px' }}>
                <Icon size={11} /> {text}
              </span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, borderTop: '1px solid #F0F2F5', padding: '0 20px' }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '13px 18px', fontSize: 13, fontWeight: activeTab === tab ? 700 : 500, color: activeTab === tab ? '#2563EB' : '#6B7280', background: 'transparent', border: 'none', borderBottom: `2px solid ${activeTab === tab ? '#2563EB' : 'transparent'}`, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s', marginBottom: -1 }}>
              {tab}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            style={{ background: '#fff', borderRadius: '16px', border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={17} style={{ color: s.color }} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#10B981', background: '#ECFDF5', padding: '3px 7px', borderRadius: 99 }}>↑</span>
            </div>
            <p style={{ fontSize: 22, fontWeight: 800, color: '#0F1117', letterSpacing: '-0.03em' }}>{s.value}</p>
            <p style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{s.label}</p>
            <p style={{ fontSize: 11, color: '#10B981', marginTop: 4, fontWeight: 500 }}>{s.change}</p>
          </motion.div>
        ))}
      </div>

      {/* ── Tab content ── */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
          {activeTab === 'Overview' && <OverviewTab editMode={editMode} name={name} setName={setName} email={email} setEmail={setEmail} phone={phone} setPhone={setPhone} location={location} setLocation={setLocation} bio={bio} setBio={setBio} />}
          {activeTab === 'Security' && <SecurityTab prefs={prefs} togglePref={togglePref} />}
          {activeTab === 'Sessions' && <SessionsTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// ── Overview Tab ──
function OverviewTab({ editMode, name, setName, email, setEmail, phone, setPhone, location, setLocation, bio, setBio }: any) {
  const fields = [
    { label: 'Full Name',     value: name,     setter: setName,     icon: User,  type: 'text'  },
    { label: 'Email Address', value: email,    setter: setEmail,    icon: Mail,  type: 'email' },
    { label: 'Phone Number',  value: phone,    setter: setPhone,    icon: Phone, type: 'tel'   },
    { label: 'Location',      value: location, setter: setLocation, icon: MapPin,type: 'text'  },
  ]

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

      {/* Personal info + permissions */}
      <div className="xl:col-span-2 space-y-5">
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={15} style={{ color: '#2563EB' }} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117', letterSpacing: '-0.01em' }}>Personal Information</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {fields.map(({ label, value, setter, icon: Icon, type }) => (
              <div key={label}>
                <p style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{label}</p>
                <div style={{ position: 'relative' }}>
                  <Icon size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: editMode ? '#2563EB' : '#9CA3AF', transition: 'color 0.15s' }} />
                  <input type={type} value={value} onChange={e => setter(e.target.value)} disabled={!editMode}
                    style={{ width: '100%', padding: '10px 12px 10px 34px', borderRadius: 10, border: `1.5px solid ${editMode ? '#2563EB' : '#E8EAED'}`, background: editMode ? '#fff' : '#FAFBFC', fontSize: 13, color: '#0F1117', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', transition: 'all 0.15s', boxShadow: editMode ? '0 0 0 3px rgba(37,99,235,0.08)' : 'none' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Bio */}
          <div style={{ marginTop: 16 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Bio</p>
            <textarea value={bio} onChange={e => setBio(e.target.value)} disabled={!editMode} rows={3}
              style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: `1.5px solid ${editMode ? '#2563EB' : '#E8EAED'}`, background: editMode ? '#fff' : '#FAFBFC', fontSize: 13, color: '#0F1117', fontFamily: 'inherit', outline: 'none', resize: 'none', boxSizing: 'border-box', lineHeight: 1.6, transition: 'all 0.15s', boxShadow: editMode ? '0 0 0 3px rgba(37,99,235,0.08)' : 'none' }} />
          </div>
        </div>

        {/* Permissions */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={15} style={{ color: '#8B5CF6' }} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117', letterSpacing: '-0.01em' }}>Role & Permissions</p>
            <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, background: '#F5F3FF', color: '#8B5CF6', padding: '3px 10px', borderRadius: 99, border: '1px solid #DDD6FE' }}>Super Admin</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { label: 'Full Platform Access', desc: 'Unrestricted access to all modules' },
              { label: 'User Management',      desc: 'Create, edit, ban users' },
              { label: 'Event Moderation',     desc: 'Approve or reject events' },
              { label: 'Payment Oversight',    desc: 'View and manage transactions' },
              { label: 'Analytics Access',     desc: 'Full reporting & insights' },
              { label: 'Category Management',  desc: 'Manage event categories' },
            ].map(p => (
              <div key={p.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', borderRadius: 12, background: '#FAFBFC', border: '1px solid #F0F2F5' }}>
                <CheckCircle size={14} style={{ color: '#10B981', flexShrink: 0, marginTop: 1 }} />
                <div>
                  <p style={{ fontSize: 12.5, fontWeight: 600, color: '#0F1117' }}>{p.label}</p>
                  <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: achievements + activity */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Achievements */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Award size={15} style={{ color: '#D97706' }} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117', letterSpacing: '-0.01em' }}>Achievements</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Top Moderator',    desc: '500+ events reviewed',  color: '#D97706', bg: '#FFFBEB' },
              { label: 'Zero Downtime',    desc: '99.9% uptime streak',   color: '#10B981', bg: '#ECFDF5' },
              { label: 'Power User',       desc: '1000+ admin actions',   color: '#8B5CF6', bg: '#F5F3FF' },
            ].map(a => (
              <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, background: a.bg, border: `1px solid ${a.color}22` }}>
                <Star size={14} fill={a.color} style={{ color: a.color, flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 12.5, fontWeight: 700, color: '#0F1117' }}>{a.label}</p>
                  <p style={{ fontSize: 11, color: '#6B7280' }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity timeline */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={15} style={{ color: '#2563EB' }} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117', letterSpacing: '-0.01em' }}>Recent Activity</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {activityLog.map((a, i) => {
              const cfg = typeConfig[a.type as keyof typeof typeConfig]
              return (
                <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < activityLog.length - 1 ? 14 : 0, position: 'relative' }}>
                  {i < activityLog.length - 1 && <div style={{ position: 'absolute', left: 11, top: 22, bottom: 0, width: 1, background: '#F0F2F5' }} />}
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: cfg.bg, border: `2px solid ${cfg.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: cfg.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#0F1117', lineHeight: 1.4 }}>{a.action}</p>
                    <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{a.detail}</p>
                    <p style={{ fontSize: 10.5, color: '#C4C9D4', marginTop: 2 }}>{a.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Security Tab ──
function SecurityTab({ prefs, togglePref }: any) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

      {/* Password */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Key size={15} style={{ color: '#EF4444' }} />
          </div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117' }}>Change Password</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
            <div key={label}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{label}</p>
              <input type="password" placeholder="••••••••"
                style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #E8EAED', background: '#FAFBFC', fontSize: 13, color: '#0F1117', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }} />
            </div>
          ))}
          <button style={{ marginTop: 4, padding: '10px 20px', borderRadius: 10, border: 'none', background: '#2563EB', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
            Update Password
          </button>
        </div>
      </div>

      {/* Preferences */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lock size={15} style={{ color: '#2563EB' }} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117' }}>Security Preferences</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { key: 'emailNotif',    icon: Bell,          label: 'Email Notifications',  desc: 'Receive alerts via email'         },
              { key: 'publicProfile', icon: Globe,         label: 'Public Profile',        desc: 'Make your profile visible'        },
              { key: 'twoFactor',     icon: Lock,          label: 'Two-Factor Auth',       desc: 'Extra layer of security'          },
              { key: 'loginAlerts',   icon: AlertTriangle, label: 'Login Alerts',          desc: 'Alert on new device login'        },
            ].map(({ key, icon: Icon, label, desc }) => (
              <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={15} style={{ color: '#6B7280' }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#0F1117' }}>{label}</p>
                    <p style={{ fontSize: 11, color: '#9CA3AF' }}>{desc}</p>
                  </div>
                </div>
                <div onClick={() => togglePref(key)} style={{ width: 40, height: 22, borderRadius: 99, background: prefs[key] ? '#2563EB' : '#E5E7EB', position: 'relative', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0, boxShadow: prefs[key] ? '0 2px 8px rgba(37,99,235,0.3)' : 'none' }}>
                  <div style={{ position: 'absolute', top: 3, left: prefs[key] ? 21 : 3, width: 16, height: 16, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.2)', transition: 'left 0.2s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Danger zone */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1.5px solid #FEE2E2', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 20 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#DC2626', marginBottom: 12 }}>Danger Zone</p>
          <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 14, lineHeight: 1.5 }}>These actions are irreversible. Please proceed with caution.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Deactivate Account', 'Delete All Data'].map(label => (
              <button key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 10, border: '1px solid #FEE2E2', background: '#FFF5F5', color: '#DC2626', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                {label} <ChevronRight size={13} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Sessions Tab ──
function SessionsTab() {
  return (
    <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAECF0', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: 24, maxWidth: 680 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ width: 32, height: 32, borderRadius: 9, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Monitor size={15} style={{ color: '#2563EB' }} />
        </div>
        <p style={{ fontSize: 14, fontWeight: 700, color: '#0F1117' }}>Active Sessions</p>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: '#6B7280' }}>{sessions.length} devices</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {sessions.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 12, background: s.current ? '#EFF6FF' : '#FAFBFC', border: `1.5px solid ${s.current ? '#BFDBFE' : '#E5E7EB'}` }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: s.current ? '#DBEAFE' : '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <s.icon size={18} style={{ color: s.current ? '#2563EB' : '#9CA3AF' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#0F1117' }}>{s.device}</p>
                {s.current && <span style={{ fontSize: 10, fontWeight: 700, background: '#2563EB', color: '#fff', padding: '2px 7px', borderRadius: 99 }}>Current</span>}
              </div>
              <p style={{ fontSize: 11.5, color: '#6B7280', marginTop: 2 }}>{s.location} · {s.time}</p>
            </div>
            {!s.current && (
              <button style={{ fontSize: 12, fontWeight: 600, color: '#EF4444', background: '#FEF2F2', border: '1px solid #FEE2E2', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                Revoke
              </button>
            )}
          </div>
        ))}
      </div>
      <button style={{ marginTop: 16, width: '100%', padding: '10px', borderRadius: 10, border: '1.5px solid #FEE2E2', background: 'transparent', color: '#DC2626', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
        Sign out all other sessions
      </button>
    </div>
  )
}
