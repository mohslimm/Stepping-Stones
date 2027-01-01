import { motion } from 'framer-motion';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ScrollProgressBar } from '../components/KineticPrimitives';
import './PublicLayout.css';

function DesertSculptEmblem({ inverted = false }) {
  const stroke = inverted ? '#faf7f2' : '#12100e';
  const sand = '#d4a373';
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="logo-emblem"
    >
      {/* Sculptural Arch & Desert Horizon */}
      <path d="M8 31V18C8 11.3726 13.3726 6 20 6C26.6274 6 32 11.3726 32 18V31" stroke={stroke} strokeWidth="1.4" />
      <path d="M13 31V19C13 15.134 16.134 12 20 12C23.866 12 27 15.134 27 19V31" stroke={sand} strokeWidth="1.35" />
      {/* Sculptural Dune Curve */}
      <path d="M5 31C11 26.5 16 26.5 21 29C25.5 31.2 30.5 29.5 35 26" stroke={sand} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="20" cy="18.5" r="2" fill={sand} />
    </svg>
  );
}

export default function PublicLayout() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="public-layout">
      <ScrollProgressBar color="#d4a373" />
      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <Link to="/" className="logo">
            <DesertSculptEmblem />
            <div className="logo-wordmark">
              <span className="logo-text">Desert Sculpt</span>
              <span className="logo-subtext">Plastic Surgery</span>
            </div>
          </Link>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
             <Link to="/discovery" className="nav-link" onClick={() => setIsMenuOpen(false)}>Procedures</Link>
             <Link to="/resources" className="nav-link" onClick={() => setIsMenuOpen(false)}>Patient Resources</Link>
             <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
             <Link to="/contact" className="btn-primary" onClick={() => setIsMenuOpen(false)}>Book Consult</Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-col">
            <div className="footer-brand">
              <DesertSculptEmblem inverted />
              <div>
                <h3 className="footer-title">Desert Sculpt</h3>
                <span className="footer-subbrand">Scottsdale • Arizona</span>
              </div>
            </div>
            <p className="footer-text">Sophisticated surgical artistry in the heart of Scottsdale.</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-subtitle">Contact</h4>
            <p className="footer-text">123 Camelback Rd, Scottsdale, AZ</p>
            <p className="footer-text">(480) 555-0199</p>
          </div>
          <div className="footer-col">
            <h4 className="footer-subtitle">Legal</h4>
            <Link to="/admin" className="footer-link">Physician Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
