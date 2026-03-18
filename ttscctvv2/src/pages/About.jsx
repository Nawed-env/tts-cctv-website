import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div style={{ paddingTop: '80px', background: '#070c0e' }}>
      <section style={{ background: 'linear-gradient(135deg, #070c0e, #0a1a1f)', padding: '80px 0 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(65,165,215,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(65,165,215,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
          <img src="/logo.png" alt="TTS CCTV" style={{ width: 100, height: 100, objectFit: 'contain', margin: '0 auto 20px', background: 'transparent' }} />
          <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px', fontFamily: 'Rajdhani' }}>● ABOUT US</div>
          <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(32px, 5vw, 56px)', color: 'white', marginBottom: '16px' }}>TTS CCTV Security Systems</h1>
          <p style={{ color: '#6a8a98', fontSize: '16px', maxWidth: '560px', margin: '0 auto' }}>Hyderabad's trusted security camera experts since 2014</p>
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '80px' }} className="about-grid">
            <div>
              <div style={{ color: '#41a5d7', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px', fontFamily: 'Rajdhani' }}>OUR STORY</div>
              <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(26px, 3vw, 38px)', color: 'white', marginBottom: '20px' }}>Built on Security &amp; Trust</h2>
              <p style={{ fontSize: '15px', color: '#6a8a98', lineHeight: 1.85, marginBottom: '14px' }}>TTS CCTV Security Systems, the security division of Tech Team Store, was established with one goal — to make professional CCTV surveillance affordable and accessible for every home and business in Hyderabad.</p>
              <p style={{ fontSize: '15px', color: '#6a8a98', lineHeight: 1.85, marginBottom: '14px' }}>Based in Malakpet, we have grown to serve 1500+ cities across Hyderabad, installing 43,800+ cameras for homes, shops, offices, warehouses, and residential complexes.</p>
              <p style={{ fontSize: '15px', color: '#6a8a98', lineHeight: 1.85 }}>We are authorized installers for top brands including Hikvision, Dahua, CP Plus, and Honeywell. Every installation comes with a 2-year service warranty and free follow-up support.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[['43,800+','Installations'],['1500+','Cities Served'],['10+','Years Exp'],['2 Years','Warranty'],['All Brands','Supported'],['Free','Survey']].map(([n,l]) => (
                <div key={l} style={{ textAlign: 'center', padding: '20px', background: 'rgba(10,66,79,0.2)', borderRadius: '12px', border: '1px solid rgba(65,165,215,0.12)' }}>
                  <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '24px', color: '#41a5d7' }}>{n}</div>
                  <div style={{ fontSize: '12px', color: '#6a8a98', marginTop: '4px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Values */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(26px, 3vw, 38px)', color: 'white' }}>Our Values</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px', marginBottom: '80px' }}>
            {[
              { icon: '🎯', title: 'Precision Installation', desc: 'Every camera positioned for maximum coverage. No blind spots, no compromises.' },
              { icon: '🔒', title: 'Privacy First', desc: 'We follow all legal guidelines for camera placement. Your privacy and security both matter.' },
              { icon: '💪', title: 'Reliable Support', desc: '24/7 phone support for all our customers. We are there when you need us most.' },
              { icon: '🌟', title: 'Customer First', desc: 'Free site surveys, transparent pricing, and guaranteed satisfaction on every job.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ background: 'rgba(10,66,79,0.15)', border: '1px solid rgba(65,165,215,0.1)', borderRadius: '12px', padding: '26px', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.background='rgba(65,165,215,0.08)'; e.currentTarget.style.borderColor='rgba(65,165,215,0.3)' }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(10,66,79,0.15)'; e.currentTarget.style.borderColor='rgba(65,165,215,0.1)' }}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{icon}</div>
                <h3 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '8px' }}>{title}</h3>
                <p style={{ fontSize: '13px', color: '#6a8a98', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '70px 0', background: 'linear-gradient(135deg, #0a424f, #c0392b)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(26px, 3vw, 40px)', color: 'white', marginBottom: '12px' }}>Get a Free Site Survey Today</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '28px' }}>Our engineer visits, assesses your property, and gives a free quote — no obligations.</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/917032210654" target="_blank" rel="noopener noreferrer" style={{ padding: '13px 26px', background: '#25D366', color: 'white', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '16px' }}>💬 WhatsApp Us</a>
            <Link to="/" style={{ padding: '13px 26px', background: 'rgba(255,255,255,0.15)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '8px', fontWeight: 600, fontFamily: 'Rajdhani', fontSize: '16px' }}>← Back to Home</Link>
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 900px) { .about-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  )
}
