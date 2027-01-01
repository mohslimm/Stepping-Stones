import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, MapPin, Info, Phone, LogIn } from 'lucide-react';
import './Navbar.css';

export const ApexWingEmblem = ({ size = 38 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Desert Apex Aerodynamic Shield Emblem"
  >
    {/* Carbon Obsidian & Titanium aerodynamic shield */}
    <path
      d="M22 3L39 9.5L35.5 27.5L22 41L8.5 27.5L5 9.5L22 3Z"
      fill="#07080d"
      stroke="#e4e4e7"
      strokeWidth="1.5"
    />
    {/* Champagne Gold racing wing / chevron */}
    <path
      d="M11.5 16L22 11.5L32.5 16L22 25.5L11.5 16Z"
      fill="#d4af37"
    />
    {/* Brushed Titanium twin aero blades */}
    <path
      d="M13 24L22 31.5L31 24"
      stroke="#e4e4e7"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.5 29L22 34L27.5 29"
      stroke="#d4af37"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" style={{ color: '#e4e4e7', whiteSpace: 'nowrap' }}>
          <ApexWingEmblem size={38} />
          <span style={{ whiteSpace: 'nowrap' }}>
            DESERT <span className="neon-text">APEX</span>
          </span>
        </Link>
        
        <nav className="navbar-links">
          <Link to="/fleet" className={`nav-link ${isActive('/fleet') ? 'active' : ''}`}>
            <Car size={18} /> Fleet
          </Link>
          <Link to="/lifestyle" className={`nav-link ${isActive('/lifestyle') ? 'active' : ''}`}>
            <MapPin size={18} /> Lifestyle
          </Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
            <Info size={18} /> About
          </Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>
            <Phone size={18} /> Contact
          </Link>
        </nav>

        <div className="navbar-actions">
          <Link to="/admin" className="btn-outline admin-login-btn" style={{ whiteSpace: 'nowrap' }}>
            <LogIn size={18} /> Agent Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
