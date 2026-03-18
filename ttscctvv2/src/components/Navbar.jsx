import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Logo = () => (
  <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <img src="/logo.png" alt="TTS CCTV" style={{ width: 52, height: 52, objectFit: 'contain', background: 'transparent', flexShrink: 0 }} />
    <div>
      <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '18px', color: 'white', lineHeight: 1.1, letterSpacing: '1px' }}>
        TTS <span style={{ color: '#41a5d7' }}>CCTV</span>
      </div>
      <div style={{ fontSize: '10px', color: '#8aacb8', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Security Systems</div>
    </div>
  </Link>
)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/privacy-policy', label: 'Privacy' },
  { to: '/terms-conditions', label: 'Terms' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 900)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [loc])

  // On mobile: always solid. On desktop: transparent until scrolled
  const issolidBg = scrolled || isMobile

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: issolidBg ? 'rgba(7,12,14,0.97)' : 'transparent',
      backdropFilter: issolidBg ? 'blur(16px)' : 'none',
      borderBottom: issolidBg ? '1px solid rgba(65,165,215,0.15)' : 'none',
      transition: 'all 0.3s',
      padding: isMobile ? '8px 0' : (scrolled ? '8px 0' : '16px 0'),
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Logo />

        {/* REC indicator — always visible */}

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', position: 'absolute', left: '50%', transform: 'translateX(-50%)', marginBottom:'20px' }}>
          <span className="rec-dot" />
          <span style={{ fontSize: '11px', color: '#e74c3c', fontFamily: 'Rajdhani', fontWeight: 600, letterSpacing: '2px' }}>REC</span>
        </div>


        {/* Desktop Nav */}
        {!isMobile && (
          <nav style={{ display: 'flex', gap: '4px', alignItems: 'center', marginLeft: 'auto' }}>
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to} style={{
                padding: '8px 14px', borderRadius: '6px', fontSize: '14px', fontWeight: '500',
                fontFamily: 'Rajdhani', letterSpacing: '0.5px',
                color: loc.pathname === to ? '#41a5d7' : '#c0cdd2',
                background: loc.pathname === to ? 'rgba(65,165,215,0.1)' : 'transparent',
                border: loc.pathname === to ? '1px solid rgba(65,165,215,0.3)' : '1px solid transparent',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { if (loc.pathname !== to) e.target.style.color = 'white' }}
                onMouseLeave={e => { if (loc.pathname !== to) e.target.style.color = '#c0cdd2' }}
              >{label}</Link>
            ))}
            <a href="tel:+917032210654" style={{
              marginLeft: '10px', padding: '10px 20px',
              background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
              color: 'white', borderRadius: '6px', fontWeight: '700',
              fontFamily: 'Rajdhani', fontSize: '15px', letterSpacing: '0.5px',
              transition: 'transform 0.2s', boxShadow: '0 4px 16px rgba(192,57,43,0.4)'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >📞 +91 70322 10654</a>
          </nav>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button onClick={() => setOpen(!open)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: '8px', display: 'flex', alignItems: 'center' }}>
            {open
              ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            }
          </button>
        )}
      </div>

      {/* <style>{`
  @media (max-width: 900px) {       
    .rec-indicator {
      margin-bottom: 20px !important;
      margin-left: -190px !important;
    }
  }
`}</style> */}

      {/* Mobile dropdown menu */}
      {isMobile && open && (
        <div style={{ background: 'rgba(7,12,14,0.99)', padding: '12px 24px 20px', borderTop: '1px solid rgba(65,165,215,0.15)' }}>
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} style={{
              display: 'block', padding: '13px 0',
              color: loc.pathname === to ? '#41a5d7' : '#c0cdd2',
              fontSize: '17px', fontFamily: 'Rajdhani', fontWeight: 600,
              letterSpacing: '0.5px',
              borderBottom: '1px solid rgba(255,255,255,0.05)'
            }}>{label}</Link>
          ))}
          <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
            <a href="tel:+917032210654" style={{
              flex: 1, padding: '12px', background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
              color: 'white', borderRadius: '8px', fontWeight: '700',
              textAlign: 'center', fontSize: '16px', fontFamily: 'Rajdhani'
            }}>📞 Call</a>
            <a href="https://wa.me/917032210654" target="_blank" rel="noopener noreferrer" style={{
              flex: 1, padding: '12px', background: '#25D366',
              color: 'white', borderRadius: '8px', fontWeight: '700',
              textAlign: 'center', fontSize: '16px', fontFamily: 'Rajdhani'
            }}>💬 WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  )
}
