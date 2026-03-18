import React, { useState, useEffect, useRef } from 'react'

const WA = '917032210654'
const WAURL = `https://wa.me/${WA}?text=${encodeURIComponent('Hello! I need CCTV installation service.')}`

const SERVICES = [
  { icon: '📷', title: 'CCTV Installation', desc: 'Professional HD/4K CCTV camera installation for homes and businesses. Indoor & outdoor cameras.' },
  { icon: '🔧', title: 'CCTV Maintenance & Repair', desc: 'Quick diagnosis and repair of faulty cameras, DVR/NVR systems, and cable faults.' },
  { icon: '📡', title: 'Wireless CCTV Setup', desc: 'Wire-free WiFi camera installation. No drilling needed — perfect for rented properties.' },
  { icon: '🏢', title: 'Office Security Systems', desc: 'Complete office surveillance with multi-camera setup, access control and 24/7 monitoring.' },
  { icon: '🏠', title: 'Home Security Cameras', desc: 'Protect your family with affordable HD cameras covering every entry point of your home.' },
  { icon: '💿', title: 'DVR/NVR Setup', desc: 'Setup and configuration of 4CH, 8CH, 16CH recorders with remote viewing on mobile.' },
  { icon: '🌐', title: 'IP Camera Installation', desc: 'High-resolution IP cameras with PoE switches for large premises and warehouses.' },
  { icon: '📱', title: 'Remote Mobile Viewing', desc: 'Watch your cameras live on your phone from anywhere. We configure all apps for you.' },
  { icon: '📋', title: 'CCTV AMC Service', desc: 'Annual Maintenance Contract — scheduled checkups, cleaning, and priority repair support.' },
]

const BRANDS = ['Hikvision', 'Dahua', 'CP Plus', 'Honeywell', 'Bosch', 'Samsung', 'Axis', 'Sony']

const AREAS = ['Malakpet', 'Dilsukhnagar', 'LB Nagar', 'Uppal', 'Nagole', 'Kothapet', 'Chaderghat', 'Saidabad', 'Santosh Nagar', 'Himayatnagar', 'Banjara Hills', 'Jubilee Hills', 'Secunderabad', 'Kukatpally', 'Gachibowli', 'Hitech City']

const WHY = [
  { icon: '🏅', title: 'Certified Engineers', desc: '10+ years experienced CCTV installation experts handling all brands and systems.' },
  { icon: '⚡', title: 'Same Day Service', desc: 'Call before noon and get your CCTV installed the same day in most Hyderabad areas.' },
  { icon: '🛡️', title: '2 Year Warranty', desc: 'All installations come with 2-year service warranty and free follow-up visits.' },
  { icon: '💰', title: 'Best Price Guarantee', desc: 'Transparent pricing with no hidden charges. Free site survey before any work.' },
]

const TESTIMONIALS = [
  { name: 'Suresh K.', loc: 'Malakpet', stars: 5, text: 'Installed 8 cameras in my shop in just 4 hours. Excellent work quality and very professional team!' },
  { name: 'Lakshmi R.', loc: 'LB Nagar', stars: 5, text: 'Home CCTV setup was perfect. They configured mobile viewing for all family members. Very helpful!' },
  { name: 'Mohammed A.', loc: 'Dilsukhnagar', stars: 5, text: 'Best price for CP Plus cameras in Hyderabad. AMC service is very prompt and reliable.' },
  { name: 'Kavitha S.', loc: 'Banjara Hills', stars: 5, text: 'Wireless camera installation without any mess. Highly recommend TTS CCTV for home security!' },
]

// Unsplash free images - security/CCTV themed
const HERO_BG = 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1600&q=80'
const CCTV_IMGS = [
  'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80',
]

function AnimatedCard({ children, delay = 0 }) {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms` }}>
      {children}
    </div>
  )
}

export default function Home() {
  const [hero, setHero] = useState(false)
  const [imgErr, setImgErr] = useState({})
  useEffect(() => { setTimeout(() => setHero(true), 80) }, [])

  return (
    
    <div style={{ background: '#070c0e', overflowX: 'hidden' }}>

      {/* ══ CCTV BANNER ══ */}
      <img
        src="/LogoDesktop.png"
        alt="CCTV Installation Services"
        style={{ width: '100%', height: 'auto', display: 'block', marginTop: '100px' }}
      />
      {/* ══ HERO ══ */}
      <section className="hero-section" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: '0',paddingBottom: '200px' }}>
        {/* Background image */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={HERO_BG} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18 }} onError={e => e.target.style.display = 'none'} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(7,12,14,0.95) 40%, rgba(10,66,79,0.85) 100%)' }} />
        </div>

        {/* Grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(65,165,215,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(65,165,215,0.04) 1px, transparent 1px)', backgroundSize: '50px 50px', zIndex: 1 }} />


        <div className="container hero-container" style={{ position: 'relative', zIndex: 3, paddingTop: '17px', paddingBottom: '60px', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '60px', alignItems: 'center' }} className="hero-grid">
            {/* Left */}
            <div style={{ opacity: hero ? 1 : 0, transform: hero ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s ease' }}>
              {/* Live badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.4)', borderRadius: '100px', padding: '6px 14px', marginBottom: '22px' }}>
                <span className="rec-dot" />
                <span style={{ fontSize: '12px', color: '#e74c3c', fontFamily: 'Rajdhani', fontWeight: 700, letterSpacing: '2px' }}>LIVE SECURITY MONITORING</span>
              </div>

              <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(38px, 5.5vw, 68px)', color: 'white', lineHeight: 1.05, marginBottom: '18px' }}>
                Protect What<br />
                <span style={{ color: '#41a5d7', animation: 'glow-pulse 3s ease-in-out infinite' }}>Matters Most</span><br />
                <span style={{ color: '#c0392b' }}>24/7 Security</span>
              </h1>

              <p style={{ fontSize: '16px', color: '#8aacb8', lineHeight: 1.8, marginBottom: '32px', maxWidth: '500px' }}>
                Hyderabad's trusted CCTV installation experts. HD cameras, mobile viewing, same-day service across all areas. 43,800+ installations. 2-year warranty.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '40px' }}>
                <a href={WAURL} target="_blank" rel="noopener noreferrer"
                  style={{ padding: '14px 26px', background: '#25D366', color: 'white', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '16px', letterSpacing: '0.5px', boxShadow: '0 6px 20px rgba(37,211,102,0.35)', transition: 'transform 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >💬 Get Quote</a>
                <a href="tel:+917032210654"
                  style={{ padding: '14px 26px', background: 'linear-gradient(135deg, #c0392b, #e74c3c)', color: 'white', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '16px', letterSpacing: '0.5px', boxShadow: '0 6px 20px rgba(192,57,43,0.35)', transition: 'transform 0.2s', display: 'flex', alignItems: 'center', gap: '8px' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >📞 Call: 70322 10654</a>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', paddingTop: '20px', borderTop: '1px solid rgba(65,165,215,0.15)' }}>
                {[['43,800+', 'Installations'], ['1500+', 'Cities Covered'], ['2 Years', 'Warranty'], ['9AM–8PM', '7 Days']].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '22px', color: '#41a5d7' }}>{n}</div>
                    <div style={{ fontSize: '12px', color: '#5a7a88', marginTop: '1px' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — camera monitor UI */}
            <div style={{ opacity: hero ? 1 : 0, transform: hero ? 'translateX(0)' : 'translateX(40px)', transition: 'all 1s ease 0.3s' }} className="hero-visual">
              <div style={{ background: 'rgba(10,66,79,0.25)', border: '1px solid rgba(65,165,215,0.2)', borderRadius: '16px', padding: '20px', backdropFilter: 'blur(10px)' }}>
                {/* Monitor header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', padding: '8px 12px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px' }}>
                  <span style={{ fontFamily: 'Rajdhani', fontWeight: 600, fontSize: '13px', color: '#41a5d7', letterSpacing: '2px' }}>CCTV MONITOR</span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span className="rec-dot" style={{ width: 8, height: 8 }} />
                    <span style={{ fontSize: '11px', color: '#e74c3c', fontFamily: 'Rajdhani', letterSpacing: '1px' }}>LIVE</span>
                  </div>
                </div>
                {/* 4-grid camera view */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '12px' }}>
                  {[
                    { label: 'CAM 01 - ENTRANCE', img: '/mechanic.jpg' },
                    { label: 'CAM 02 - PARKING', img: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=300&q=70' },
                    { label: 'CAM 03 - OFFICE', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&q=70' },
                    { label: 'CAM 04 - STORE', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=70' },
                  ].map(({ label, img }) => (
                    <div key={label} style={{ position: 'relative', borderRadius: '6px', overflow: 'hidden', aspectRatio: '16/10', background: '#0a1a20' }}>
                      <img src={img} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} onError={e => { e.target.style.display = 'none' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7) 100%)' }} />
                      <div style={{ position: 'absolute', bottom: 4, left: 6, fontSize: '9px', color: '#41a5d7', fontFamily: 'Rajdhani', letterSpacing: '1px' }}>{label}</div>
                      <div style={{ position: 'absolute', top: 4, right: 6, fontSize: '9px', color: '#e74c3c', fontFamily: 'Rajdhani' }}>● REC</div>
                    </div>
                  ))}
                </div>
                {/* Status bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', background: 'rgba(0,0,0,0.4)', borderRadius: '6px' }}>
                  {['4 CAMERAS', 'HD 1080p', 'MOTION ON', 'MOBILE ✓'].map(t => (
                    <span key={t} style={{ fontSize: '10px', color: '#41a5d7', fontFamily: 'Rajdhani', letterSpacing: '1px' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS BAND ══ */}
      <section style={{ background: 'linear-gradient(135deg, #0a424f, #0d5a6e)', padding: '36px 0', borderTop: '1px solid rgba(65,165,215,0.2)', borderBottom: '1px solid rgba(65,165,215,0.2)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px,1fr))', gap: '20px', textAlign: 'center' }}>
            {[['43,800+', 'Cameras Installed'], ['1500+', 'Cities Served'], ['10+', 'Yrs Experience'], ['2 Years', 'Warranty'], ['24/7', 'Support']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '32px', color: 'white', lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginTop: '4px', letterSpacing: '0.5px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section style={{ padding: '90px 0', background: '#070c0e' }}>
        <div className="container">
          <AnimatedCard>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontFamily: 'Rajdhani' }}>● WHAT WE OFFER</div>
              <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 46px)', color: 'white', marginBottom: '14px' }}>Complete Security Solutions</h2>
              <p style={{ color: '#6a8a98', fontSize: '15px', maxWidth: '500px', margin: '0 auto' }}>From basic home cameras to enterprise-grade surveillance systems — we do it all.</p>
            </div>
          </AnimatedCard>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {SERVICES.map((s, i) => (
              <AnimatedCard key={s.title} delay={i * 55}>
                <div style={{ background: 'rgba(10,66,79,0.2)', border: '1px solid rgba(65,165,215,0.1)', borderRadius: '12px', padding: '26px 22px', height: '100%', transition: 'all 0.3s', cursor: 'default' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(10,66,79,0.4)'; e.currentTarget.style.borderColor = 'rgba(65,165,215,0.35)'; e.currentTarget.style.transform = 'translateY(-5px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,66,79,0.2)'; e.currentTarget.style.borderColor = 'rgba(65,165,215,0.1)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '12px' }}>{s.icon}</div>
                  <h3 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '17px', color: 'white', marginBottom: '8px', letterSpacing: '0.3px' }}>{s.title}</h3>
                  <p style={{ fontSize: '13px', color: '#6a8a98', lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE US ══ */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0a0f12, #0d1a1f)' }}>
        <div className="container">
          <AnimatedCard>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontFamily: 'Rajdhani' }}>● WHY CHOOSE US</div>
              <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 44px)', color: 'white' }}>The TTS CCTV Difference</h2>
            </div>
          </AnimatedCard>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {WHY.map(({ icon, title, desc }, i) => (
              <AnimatedCard key={title} delay={i * 80}>
                <div style={{ background: 'rgba(65,165,215,0.05)', border: '1px solid rgba(65,165,215,0.12)', borderRadius: '14px', padding: '30px 24px', textAlign: 'center', transition: 'all 0.3s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(65,165,215,0.1)'; e.currentTarget.style.borderColor = 'rgba(65,165,215,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(65,165,215,0.05)'; e.currentTarget.style.borderColor = 'rgba(65,165,215,0.12)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ fontSize: '40px', marginBottom: '14px' }}>{icon}</div>
                  <h3 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '18px', color: 'white', marginBottom: '10px' }}>{title}</h3>
                  <p style={{ fontSize: '13px', color: '#6a8a98', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══ BRANDS ══ */}
      <section style={{ padding: '60px 0', background: '#070c0e', borderTop: '1px solid rgba(65,165,215,0.08)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <p style={{ color: '#3a5a68', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'Rajdhani', fontWeight: 600 }}>AUTHORIZED INSTALLER FOR</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {BRANDS.map(b => (
              <div key={b} style={{ padding: '10px 22px', border: '1px solid rgba(65,165,215,0.15)', borderRadius: '8px', fontSize: '14px', fontWeight: 600, color: '#8aacb8', background: 'rgba(10,66,79,0.2)', fontFamily: 'Rajdhani', letterSpacing: '0.5px', transition: 'all 0.2s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(65,165,215,0.15)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#41a5d7' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,66,79,0.2)'; e.currentTarget.style.color = '#8aacb8'; e.currentTarget.style.borderColor = 'rgba(65,165,215,0.15)' }}
              >{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section style={{ padding: '80px 0', background: '#0a0f12' }}>
        <div className="container">
          <AnimatedCard>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontFamily: 'Rajdhani' }}>● CUSTOMER REVIEWS</div>
              <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 44px)', color: 'white' }}>What Our Customers Say</h2>
            </div>
          </AnimatedCard>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
            {TESTIMONIALS.map(({ name, loc, stars, text }, i) => (
              <AnimatedCard key={name} delay={i * 80}>
                <div style={{ background: 'rgba(10,66,79,0.2)', border: '1px solid rgba(65,165,215,0.1)', borderRadius: '14px', padding: '26px', height: '100%', transition: 'all 0.3s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(65,165,215,0.3)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(65,165,215,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(65,165,215,0.1)'; e.currentTarget.style.boxShadow = 'none' }}
                >
                  <div style={{ color: '#f0a500', fontSize: '16px', marginBottom: '12px' }}>{'★'.repeat(stars)}</div>
                  <p style={{ fontSize: '14px', color: '#8aacb8', lineHeight: 1.75, marginBottom: '18px', fontStyle: 'italic' }}>"{text}"</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '15px', color: 'white' }}>{name}</span>
                    <span style={{ fontSize: '12px', color: '#41a5d7' }}>📍 {loc}</span>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICE AREAS ══ */}
      <section style={{ padding: '70px 0', background: '#070c0e', borderTop: '1px solid rgba(65,165,215,0.08)' }}>
        <div className="container">
          <AnimatedCard>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontFamily: 'Rajdhani' }}>● COVERAGE</div>
              <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(26px, 4vw, 42px)', color: 'white', marginBottom: '10px' }}>We Cover All of Hyderabad</h2>
              <p style={{ color: '#6a8a98', fontSize: '14px' }}>CCTV installation available across all major areas</p>
            </div>
          </AnimatedCard>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {AREAS.map((a, i) => (
              <AnimatedCard key={a} delay={i * 40}>
                <div style={{ padding: '10px 18px', background: 'rgba(10,66,79,0.3)', border: '1px solid rgba(65,165,215,0.15)', borderRadius: '100px', fontSize: '13px', fontFamily: 'Rajdhani', fontWeight: 600, color: '#8aacb8', letterSpacing: '0.5px', transition: 'all 0.2s', cursor: 'default' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(65,165,215,0.15)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#41a5d7' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,66,79,0.3)'; e.currentTarget.style.color = '#8aacb8'; e.currentTarget.style.borderColor = 'rgba(65,165,215,0.15)' }}
                >📍 {a}</div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MAP & CONTACT ══ */}
      <section style={{ padding: '80px 0', background: '#0a0f12' }}>
        <div className="container">
          <AnimatedCard>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '10px', fontFamily: 'Rajdhani' }}>● FIND US</div>
              <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(26px, 4vw, 42px)', color: 'white' }}>Visit Our Store</h2>
            </div>
          </AnimatedCard>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '36px', alignItems: 'start' }} className="map-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { icon: '📍', title: 'Address', content: 'Shop No: 3, 20/2 RT MCH Colony, Malakpet, Hyderabad – 500036, Telangana, India' },
                { icon: '📞', title: 'Phone', content: '+91 70322 10654', href: 'tel:+917032210654' },
                { icon: '✉️', title: 'Email', content: 'info.ttscs@gmail.com', href: 'mailto:info.ttscs@gmail.com' },
                { icon: '🕐', title: 'Working Hours', content: 'Monday – Sunday\n9:00 AM – 8:00 PM' },
              ].map(({ icon, title, content, href }) => (
                <div key={title} style={{ display: 'flex', gap: '14px', padding: '16px', background: 'rgba(10,66,79,0.2)', borderRadius: '10px', border: '1px solid rgba(65,165,215,0.12)' }}>
                  <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #0a424f, #41a5d7)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{icon}</div>
                  <div>
                    <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '14px', color: 'white', marginBottom: '3px', letterSpacing: '0.5px' }}>{title}</div>
                    {href ? <a href={href} style={{ fontSize: '13px', color: '#41a5d7', fontWeight: 500 }}>{content}</a>
                      : <p style={{ fontSize: '13px', color: '#6a8a98', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{content}</p>}
                  </div>
                </div>
              ))}
              <a href={WAURL} target="_blank" rel="noopener noreferrer"
                style={{ padding: '15px', background: 'linear-gradient(135deg, #c0392b, #e74c3c)', color: 'white', borderRadius: '10px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '16px', textAlign: 'center', letterSpacing: '0.5px', boxShadow: '0 6px 20px rgba(192,57,43,0.35)', transition: 'transform 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >📅 Book Free Site Survey</a>
            </div>
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid rgba(65,165,215,0.2)', boxShadow: '0 8px 30px rgba(65,165,215,0.08)' }}>
              <iframe title="TTS CCTV Location"
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3807.785928417138!2d78.4986383751646!3d17.374030983510888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDIyJzI2LjUiTiA3OMKwMzAnMDQuNCJF!5e0!3m2!1sen!2sin!4v1773054083833!5m2!1sen!2sin"
                width="100%" height="400" style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA BAND ══ */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0a424f 0%, #c0392b 100%)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            <span className="rec-dot" />
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontFamily: 'Rajdhani', letterSpacing: '2px' }}>FREE SITE SURVEY AVAILABLE</span>
          </div>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 48px)', color: 'white', marginBottom: '14px' }}>Ready to Secure Your Property?</h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', marginBottom: '36px', maxWidth: '480px', margin: '0 auto 36px' }}>Call or WhatsApp us now — get a free quote and same-day installation across Hyderabad!</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={WAURL} target="_blank" rel="noopener noreferrer"
              style={{ padding: '16px 34px', background: '#25D366', color: 'white', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '17px', letterSpacing: '0.5px', boxShadow: '0 6px 20px rgba(0,0,0,0.3)', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >💬 WhatsApp Now</a>
            <a href="tel:+917032210654"
              style={{ padding: '16px 34px', background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.4)', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '17px', letterSpacing: '0.5px', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >📞 70322 10654</a>
          </div>
        </div>
      </section>


      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .hero-visual { display: block !important; }
          .map-grid { grid-template-columns: 1fr !important; }
          .corner-bracket { display: none !important; }
          .hero-container { padding-top: 90px !important; }
        }
        @media (max-width: 600px) {
          .hero-visual { padding: 16px !important; }
          .corner-bracket { display: none !important; }
          .hero-container { padding-top: 0px !important; }
        }
      `}</style>
    </div>
  )
}
