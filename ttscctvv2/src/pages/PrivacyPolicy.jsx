import React from 'react'
import { Link } from 'react-router-dom'

const S = ({ title, children }) => (
  <div style={{ marginBottom: '32px' }}>
    <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '20px', color: 'white', marginBottom: '12px', paddingBottom: '8px', borderBottom: '2px solid #c0392b', display: 'inline-block', letterSpacing: '0.5px' }}>{title}</h2>
    <div style={{ fontSize: '14px', color: '#6a8a98', lineHeight: 1.85 }}>{children}</div>
  </div>
)

export default function PrivacyPolicy() {
  return (
    <div style={{ paddingTop: '80px', background: '#070c0e' }}>
      <section style={{ background: 'linear-gradient(135deg, #070c0e, #0a1a1f)', padding: '70px 0 50px', textAlign: 'center' }}>
        <div className="container">
          <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px', fontFamily: 'Rajdhani' }}>● LEGAL</div>
          <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(30px, 4vw, 50px)', color: 'white', marginBottom: '12px' }}>Privacy Policy</h1>
          <p style={{ color: '#6a8a98', fontSize: '14px' }}>Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </section>
      <section style={{ padding: '70px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', background: 'rgba(10,66,79,0.15)', borderRadius: '16px', padding: '50px', border: '1px solid rgba(65,165,215,0.12)' }}>
            <div style={{ fontSize: '14px', color: '#6a8a98', lineHeight: 1.85, marginBottom: '32px', padding: '18px', background: 'rgba(192,57,43,0.1)', borderRadius: '8px', border: '1px solid rgba(192,57,43,0.2)' }}>
              TTS CCTV Security Systems ("we", "our", or "us") is committed to protecting your privacy. This policy explains how we collect and use your information.
            </div>
            <S title="1. Information We Collect">
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'disc' }}>
                <li><strong style={{ color: '#8aacb8' }}>Personal Information:</strong> Name, phone number, email, and address when you contact us or book a service.</li>
                <li><strong style={{ color: '#8aacb8' }}>Property Information:</strong> Details about your premises for site survey and CCTV planning purposes.</li>
                <li><strong style={{ color: '#8aacb8' }}>Communication Data:</strong> Messages via WhatsApp, email, or phone calls for service inquiries.</li>
                <li><strong style={{ color: '#8aacb8' }}>Usage Data:</strong> Basic website analytics — no personally identifiable information collected.</li>
              </ul>
            </S>
            <S title="2. How We Use Your Information">
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'disc' }}>
                <li>To provide CCTV installation and maintenance services</li>
                <li>To communicate service updates, site visit scheduling, and billing</li>
                <li>To respond to inquiries and provide support</li>
                <li>To improve our services and website</li>
              </ul>
            </S>
            <S title="3. Data Security">
              <p>We use appropriate technical measures to protect your personal information. Your contact and property details are stored securely and accessed only by authorized staff involved in your service.</p>
            </S>
            <S title="4. CCTV & Surveillance Compliance">
              <p>All CCTV installations are carried out in compliance with Indian law. We advise customers on legal camera placement (private property only, no public spaces without permission). We are not responsible for misuse of installed systems by customers.</p>
            </S>
            <S title="5. Data Sharing">
              <p>We do not sell or share your personal data with third parties, except as required by law or to complete your installation service (e.g., authorized technician partners).</p>
            </S>
            <S title="6. Cookies">
              <p>Our website may use basic cookies to improve your experience. No personally identifiable data is collected via cookies. You can disable cookies in your browser settings.</p>
            </S>
            <S title="7. Contact Us">
              <div style={{ marginTop: '12px', padding: '18px', background: 'rgba(10,66,79,0.3)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <p style={{ color: '#8aacb8' }}><strong>TTS CCTV Security Systems</strong></p>
                <p>📍 Shop No: 3, 20/2 RT MCH Colony, Malakpet, Hyderabad – 500036</p>
                <p>📞 <a href="tel:+917032210654" style={{ color: '#41a5d7' }}>+91 70322 10654</a></p>
                <p>✉️ <a href="mailto:info.ttscs@gmail.com" style={{ color: '#41a5d7' }}>info.ttscs@gmail.com</a></p>
              </div>
            </S>
            <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(65,165,215,0.12)', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/" style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #c0392b, #e74c3c)', color: 'white', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '14px' }}>← Back to Home</Link>
              <Link to="/terms-conditions" style={{ padding: '10px 20px', border: '1px solid rgba(65,165,215,0.25)', color: '#8aacb8', borderRadius: '8px', fontWeight: 600, fontFamily: 'Rajdhani', fontSize: '14px' }}>Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
