import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Key } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  // Is transparent on home page when at top
  const isTransparent = location.pathname === '/' && !isScrolled;

  return (
    <nav className={`navbar ${isTransparent ? 'navbar-transparent' : 'navbar-solid'}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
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
              stroke="currentColor"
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
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
          <span>Riviera Royale</span>
        </Link>
        
        <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <NavLink to="/discovery" className={({isActive}) => `nav-link${isActive ? ' nav-active' : ''}`} onClick={closeMenu}>Discovery</NavLink>
          <NavLink to="/lifestyle" className={({isActive}) => `nav-link${isActive ? ' nav-active' : ''}`} onClick={closeMenu}>Lifestyle</NavLink>
          <NavLink to="/trust" className={({isActive}) => `nav-link${isActive ? ' nav-active' : ''}`} onClick={closeMenu}>Trust & About</NavLink>
          <NavLink to="/contact" className={({isActive}) => `nav-link${isActive ? ' nav-active' : ''}`} onClick={closeMenu}>Contact</NavLink>
          <NavLink to="/admin" end className="nav-link btn-host" onClick={closeMenu}>
            <Key size={16} className="btn-icon" /> Host Login
          </NavLink>
        </div>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
