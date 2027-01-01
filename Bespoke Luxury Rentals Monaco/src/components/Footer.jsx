import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, PhoneCall, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-container">
          <div className="footer-brand-col">
            <h3 className="footer-brand-title" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M5 17L9 9L16 14L23 9L27 17H5Z"
                  stroke="#faf9f6"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <circle cx="16" cy="7" r="1.5" fill="#0284c7" />
                <path
                  d="M4 22.5C7 20.5 10 20.5 13 22.5C16 24.5 19 24.5 22 22.5C24.5 20.8 26.5 20.8 28 22"
                  stroke="#0284c7"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M6 26.5C8.5 25 11 25 13.5 26.5C16 28 18.5 28 21 26.5C23 25.2 24.8 25.2 26 26"
                  stroke="#faf9f6"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
              <span>Riviera Royale</span>
            </h3>
            <p className="footer-brand-desc">
              Bespoke luxury rentals tailored for the world's most discerning travelers. Experience Mediterranean elegance.
            </p>
            <div className="footer-trust-badge">
              <ShieldCheck size={20} className="badge-icon" />
              <span>Members of Elite Luxury Travel</span>
            </div>
          </div>
          
          <div className="footer-links-col">
            <h4 className="footer-col-title">Explore</h4>
            <Link to="/discovery" className="footer-link">Property Discovery</Link>
            <Link to="/lifestyle" className="footer-link">Lifestyle Guide</Link>
            <Link to="/trust" className="footer-link">Trust & History</Link>
          </div>

          <div className="footer-contact-col">
            <h4 className="footer-col-title">VIP Concierge</h4>
            <a href="tel:+37712345678" className="footer-contact">
              <PhoneCall size={18} /> +377 12 34 56 78
            </a>
            <a href="mailto:concierge@rivieraroyale.mc" className="footer-contact">
              <Mail size={18} /> concierge@rivieraroyale.mc
            </a>
            <p className="footer-availability">Available 24/7 for our esteemed guests</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-container">
          <p className="footer-copyright">&copy; {new Date().getFullYear()} Riviera Royale Monaco. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
