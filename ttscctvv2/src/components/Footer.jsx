import React from 'react'
import { Link } from 'react-router-dom'

const SOCIALS = {
  facebook:  'https://facebook.com/ttscctvhyd',
  instagram: 'https://www.instagram.com/ttscctvsecuritysystems/',
  linkedin:  'https://linkedin.com/company/ttscctvhyd',
  twitter:   'https://twitter.com/ttscctvhyd',
  youtube:   'https://youtube.com/@ttscctvhyd',
  gmail:     'mailto:info.ttscs@gmail.com',
}

const SI = ({ href, label, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
    style={{ width: 38, height: 38, borderRadius: '8px', background: 'rgba(65,165,215,0.08)', border: '1px solid rgba(65,165,215,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8aacb8', transition: 'all 0.25s' }}
    onMouseEnter={e => { e.currentTarget.style.background='rgba(65,165,215,0.2)'; e.currentTarget.style.borderColor='#41a5d7'; e.currentTarget.style.color='#41a5d7'; e.currentTarget.style.transform='translateY(-3px)' }}
    onMouseLeave={e => { e.currentTarget.style.background='rgba(65,165,215,0.08)'; e.currentTarget.style.borderColor='rgba(65,165,215,0.15)'; e.currentTarget.style.color='#8aacb8'; e.currentTarget.style.transform='translateY(0)' }}
  >{children}</a>
)

const SERVICES = ['CCTV Installation','Wireless CCTV Setup','DVR/NVR Setup','IP Camera Install','Home Security','Office Security','CCTV Repair','AMC Service']
const AREAS = ['Malakpet','Dilsukhnagar','LB Nagar','Uppal','Kothapet','Saidabad','Banjara Hills','Jubilee Hills','Hitech City','Gachibowli','Kukatpally','Secunderabad']

export default function Footer() {
  return (
    <footer style={{ background: '#050a0c', color: '#8aacb8', paddingTop: '0' }}>
      <div style={{ height: '2px', background: 'linear-gradient(90deg, #0a424f, #41a5d7, #c0392b, #0a424f)' }} />
      <div className="container" style={{ paddingTop: '50px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '36px', paddingBottom: '44px', borderBottom: '1px solid rgba(65,165,215,0.1)' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <img src="/logo.png" alt="TTS CCTV" style={{ width: 60, height: 60, objectFit: 'contain', background: 'transparent' }} />
              <div>
                <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '18px', color: 'white', letterSpacing: '1px' }}>TTS <span style={{ color: '#41a5d7' }}>CCTV</span></div>
                <div style={{ fontSize: '10px', color: '#8aacb8', letterSpacing: '1.5px' }}>SECURITY SYSTEMS</div>
              </div>
            </div>
            <p style={{ fontSize: '13px', lineHeight: 1.75, color: '#6a8a98', marginBottom: '18px' }}>Professional CCTV installation & security solutions across Hyderabad. Trusted by 43,800+ homes & businesses.</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <SI href={SOCIALS.facebook} label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></SI>
              <SI href={SOCIALS.instagram} label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></SI>
              <SI href={SOCIALS.linkedin} label="LinkedIn"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg></SI>
              <SI href={SOCIALS.twitter} label="X"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></SI>
              <SI href={SOCIALS.youtube} label="YouTube"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#050a0c"/></svg></SI>
              <SI href={SOCIALS.gmail} label="Email"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></SI>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '18px', paddingBottom: '8px', borderBottom: '2px solid #c0392b', display: 'inline-block', letterSpacing: '1px' }}>OUR SERVICES</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {SERVICES.map(s => <li key={s} style={{ fontSize: '13px', color: '#6a8a98', display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ color: '#41a5d7', fontSize: '16px' }}>›</span>{s}</li>)}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '18px', paddingBottom: '8px', borderBottom: '2px solid #c0392b', display: 'inline-block', letterSpacing: '1px' }}>SERVICE AREAS</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {AREAS.map(a => <span key={a} style={{ fontSize: '12px', padding: '4px 10px', background: 'rgba(10,66,79,0.5)', border: '1px solid rgba(65,165,215,0.15)', borderRadius: '100px', color: '#8aacb8' }}>{a}</span>)}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '18px', paddingBottom: '8px', borderBottom: '2px solid #c0392b', display: 'inline-block', letterSpacing: '1px' }}>CONTACT</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { icon: '📍', text: 'Shop No: 3, 20/2 RT MCH Colony, Malakpet, Hyderabad – 500036, Telangana' },
                { icon: '📞', text: '+91 70322 10654', href: 'tel:+917032210654' },
                { icon: '💬', text: 'WhatsApp Us', href: 'https://wa.me/917032210654' },
                { icon: '✉️', text: 'info.ttscs@gmail.com', href: 'mailto:info.ttscs@gmail.com' },
                { icon: '🕐', text: 'Mon–Sun: 9:00 AM – 8:00 PM' },
              ].map(({ icon, text, href }) => (
                <div key={text} style={{ display: 'flex', gap: '10px', fontSize: '13px', color: '#6a8a98' }}>
                  <span style={{ flexShrink: 0, fontSize: '14px' }}>{icon}</span>
                  {href ? <a href={href} style={{ color: '#6a8a98', transition: 'color 0.2s' }} onMouseEnter={e=>e.target.style.color='#41a5d7'} onMouseLeave={e=>e.target.style.color='#6a8a98'}>{text}</a> : <span>{text}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 0', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '12px', color: '#3a5a68' }}>© {new Date().getFullYear()} TTS CCTV Security Systems. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to="/privacy-policy" style={{ fontSize: '12px', color: '#3a5a68' }} onMouseEnter={e=>e.target.style.color='#41a5d7'} onMouseLeave={e=>e.target.style.color='#3a5a68'}>Privacy Policy</Link>
            <Link to="/terms-conditions" style={{ fontSize: '12px', color: '#3a5a68' }} onMouseEnter={e=>e.target.style.color='#41a5d7'} onMouseLeave={e=>e.target.style.color='#3a5a68'}>Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
