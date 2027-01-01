import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Navbar.css';

const ArtDecoLotusLogo = ({ inverted = false }) => {
  const primary = inverted ? '#fdfaf7' : '#0f4c5c';
  const accent = inverted ? '#e2ada0' : '#c08476';
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* Art Deco Sunburst Rays */}
      <path d="M20 4V11M11 8L15 14M29 8L25 14M5 17L12 19M35 17L28 19" stroke={accent} strokeWidth="1.35" strokeLinecap="round" />
      {/* Geometric Lotus Petals */}
      <path d="M20 12C16.5 18 16.5 24.5 20 29C23.5 24.5 23.5 18 20 12Z" stroke={primary} strokeWidth="1.4" fill={accent} fillOpacity="0.22" />
      <path d="M20 29C14 27 10 22 9 16.5C13.5 17.5 17 22 20 29Z" stroke={primary} strokeWidth="1.3" />
      <path d="M20 29C26 27 30 22 31 16.5C26.5 17.5 23 22 20 29Z" stroke={primary} strokeWidth="1.3" />
      {/* Art Deco Base Arch */}
      <path d="M11 33H29M15 36H25" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ArtDecoLotusLogo />
          <div>
            <div style={{ fontFamily: 'var(--font-heading, Marcellus, serif)', fontSize: '1.5rem', letterSpacing: '0.15em', lineHeight: 1.1, color: '#0f4c5c' }}>AURA</div>
            <span>Aesthetics</span>
          </div>
        </Link>
        
        <div className="desktop-menu">
          <Link to="/treatments" className="nav-link">Treatments</Link>
          <Link to="/lifestyle" className="nav-link">Lifestyle</Link>
          <Link to="/about" className="nav-link">Our Experts</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/contact" className="btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
            Book Consultation
          </Link>
        </div>

        <button className="mobile-toggle" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="mobile-menu glass-panel">
          <Link to="/treatments" className="nav-link">Treatments</Link>
          <Link to="/lifestyle" className="nav-link">Lifestyle</Link>
          <Link to="/about" className="nav-link">Our Experts</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/contact" className="btn-primary" style={{ padding: '0.75rem', marginTop: '1rem', textAlign: 'center' }}>
            Book Consultation
          </Link>
          <Link to="/admin" className="nav-link" style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            Staff Portal
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
