import React from 'react';
import { Link } from 'react-router-dom';

export const WellingtonCrest = ({ size = 44 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Wellington Heritage Heraldic Crest"
  >
    {/* Outer heraldic shield */}
    <path
      d="M24 4L40 9.5V22.5C40 33.2 32.8 40.8 24 44C15.2 40.8 8 33.2 8 22.5V9.5L24 4Z"
      fill="#0d261c"
      stroke="#b89246"
      strokeWidth="1.6"
    />
    {/* Inner double-line crest border */}
    <path
      d="M24 7.5L36.5 11.8V22.3C36.5 31 30.8 37.3 24 40.1C17.2 37.3 11.5 31 11.5 22.3V11.8L24 7.5Z"
      stroke="rgba(244, 239, 230, 0.35)"
      strokeWidth="1"
    />
    {/* Crown / Coronet three-point flourish */}
    <path
      d="M17 15.5L20 12L24 15L28 12L31 15.5H17Z"
      fill="#b89246"
    />
    {/* Heraldic chevron & W monogram */}
    <path
      d="M15.5 20L19.5 30.5L24 22.5L28.5 30.5L32.5 20"
      stroke="#f4efe6"
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <circle cx="24" cy="34.5" r="1.4" fill="#b89246" />
  </svg>
);

const Header = () => {
  return (
    <header
      className="heritage-bg-green"
      style={{
        padding: '1.25rem 0',
        borderBottom: '1px solid rgba(184, 146, 70, 0.35)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--bg-cream)' }}>
          <WellingtonCrest size={44} />
          <div>
            <h2 style={{ color: '#f4efe6', margin: 0, fontSize: '1.45rem', letterSpacing: '2.5px', fontWeight: 600 }}>
              WELLINGTON HERITAGE
            </h2>
            <p style={{ fontSize: '0.75rem', fontStyle: 'italic', color: '#d4b36a', letterSpacing: '1px', margin: 0 }}>
              Mayfair • London
            </p>
          </div>
        </Link>
        <nav>
          <ul style={{ display: 'flex', listStyle: 'none', gap: '2rem', margin: 0, padding: 0, alignItems: 'center' }}>
            <li><Link to="/discovery" style={{ color: '#f4efe6', fontSize: '0.9rem', letterSpacing: '0.06em' }}>Services</Link></li>
            <li><Link to="/insights" style={{ color: '#f4efe6', fontSize: '0.9rem', letterSpacing: '0.06em' }}>Insights</Link></li>
            <li><Link to="/about" style={{ color: '#f4efe6', fontSize: '0.9rem', letterSpacing: '0.06em' }}>Trust</Link></li>
            <li><Link to="/contact" style={{ color: '#f4efe6', fontSize: '0.9rem', letterSpacing: '0.06em' }}>Inquiry</Link></li>
            <li>
              <Link
                to="/admin"
                style={{
                  border: '1px solid var(--accent-gold)',
                  padding: '0.55rem 1.15rem',
                  color: '#f4efe6',
                  backgroundColor: 'rgba(184, 146, 70, 0.14)',
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                Office Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
