import React from 'react'
import { Link } from 'react-router-dom'

const S = ({ title, children }) => (
  <div style={{ marginBottom: '32px' }}>
    <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '20px', color: 'white', marginBottom: '12px', paddingBottom: '8px', borderBottom: '2px solid #c0392b', display: 'inline-block', letterSpacing: '0.5px' }}>{title}</h2>
    <div style={{ fontSize: '14px', color: '#6a8a98', lineHeight: 1.85 }}>{children}</div>
  </div>
)

export default function TermsConditions() {
  return (
    <div style={{ paddingTop: '80px', background: '#070c0e' }}>
      <section style={{ background: 'linear-gradient(135deg, #070c0e, #0a1a1f)', padding: '70px 0 50px', textAlign: 'center' }}>
        <div className="container">
          <div style={{ color: '#c0392b', fontWeight: 700, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px', fontFamily: 'Rajdhani' }}>● LEGAL</div>
          <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 'clamp(30px, 4vw, 50px)', color: 'white', marginBottom: '12px' }}>Terms & Conditions</h1>
          <p style={{ color: '#6a8a98', fontSize: '14px' }}>Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </section>
      <section style={{ padding: '70px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', background: 'rgba(10,66,79,0.15)', borderRadius: '16px', padding: '50px', border: '1px solid rgba(65,165,215,0.12)' }}>
            <div style={{ fontSize: '14px', color: '#6a8a98', lineHeight: 1.85, marginBottom: '32px', padding: '18px', background: 'rgba(192,57,43,0.1)', borderRadius: '8px', border: '1px solid rgba(192,57,43,0.2)' }}>
              By using our services or website, you agree to these Terms and Conditions. These govern services provided by TTS CCTV Security Systems, Malakpet, Hyderabad.
            </div>
            <S title="1. Services Provided">
              <p style={{ marginBottom: '10px' }}>TTS CCTV Security Systems provides:</p>
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '7px', listStyle: 'disc' }}>
                <li>CCTV camera installation (wired and wireless)</li>
                <li>DVR/NVR setup and configuration</li>
                <li>IP camera and PoE switch installation</li>
                <li>Mobile remote viewing setup</li>
                <li>CCTV maintenance, repair, and AMC services</li>
                <li>Office and home security system design</li>
              </ul>
            </S>
            <S title="2. Pricing & Payment">
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'disc' }}>
                <li>Free site survey before any paid work begins.</li>
                <li>All quotes are provided upfront — no hidden charges.</li>
                <li>50% advance payment required before installation begins.</li>
                <li>Balance due upon completion and handover.</li>
                <li>We accept cash, UPI, and bank transfers.</li>
              </ul>
            </S>
            <S title="3. Installation Warranty">
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'disc' }}>
                <li>2-year service warranty on all installations.</li>
                <li>Warranty covers labor and workmanship — not physical damage or theft of equipment.</li>
                <li>Camera and DVR/NVR warranty is governed by the manufacturer's policy.</li>
                <li>Warranty is void if equipment is tampered with or repaired by a third party.</li>
              </ul>
            </S>
            <S title="4. Customer Responsibilities">
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'disc' }}>
                <li>Customer must ensure electrical supply and internet connectivity are available at the installation site.</li>
                <li>Camera placement must comply with Indian privacy laws. Cameras should only cover your private property.</li>
                <li>TTS CCTV is not liable for any legal issues arising from improper camera placement by the customer.</li>
                <li>Customer is responsible for safeguarding DVR/NVR login credentials.</li>
              </ul>
            </S>
            <S title="5. AMC (Annual Maintenance Contract)">
              <p>AMC covers: 2 scheduled service visits per year, priority response for breakdowns, cleaning and calibration of cameras, and free labor charges for covered repairs. Parts and accessories are charged at actual cost.</p>
            </S>
            <S title="6. Limitation of Liability">
              <p>TTS CCTV's liability is limited to the value of the service provided. We are not liable for security breaches, theft, or damage that occurs despite the installation of our systems. Our systems are a deterrent and recording tool — not a guarantee of security.</p>
            </S>
            <S title="7. Cancellation Policy">
              <p>Cancellations made 24 hours before a scheduled installation are fully refundable. Cancellations after the engineer has visited the site will incur a ₹500 site survey fee.</p>
            </S>
            <S title="8. Governing Law">
              <p>These terms are governed by the laws of India. Disputes shall be resolved in the courts of Hyderabad, Telangana.</p>
            </S>
            <S title="9. Contact Us">
              <div style={{ marginTop: '12px', padding: '18px', background: 'rgba(10,66,79,0.3)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <p style={{ color: '#8aacb8' }}><strong>TTS CCTV Security Systems</strong></p>
                <p>📍 Shop No: 3, 20/2 RT MCH Colony, Malakpet, Hyderabad – 500036</p>
                <p>📞 <a href="tel:+917032210654" style={{ color: '#41a5d7' }}>+91 70322 10654</a></p>
                <p>✉️ <a href="mailto:info.ttscs@gmail.com" style={{ color: '#41a5d7' }}>info.ttscs@gmail.com</a></p>
              </div>
            </S>
            <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(65,165,215,0.12)', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/" style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #c0392b, #e74c3c)', color: 'white', borderRadius: '8px', fontWeight: 700, fontFamily: 'Rajdhani', fontSize: '14px' }}>← Back to Home</Link>
              <Link to="/privacy-policy" style={{ padding: '10px 20px', border: '1px solid rgba(65,165,215,0.25)', color: '#8aacb8', borderRadius: '8px', fontWeight: 600, fontFamily: 'Rajdhani', fontSize: '14px' }}>Privacy Policy</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
