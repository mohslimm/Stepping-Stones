import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Phone, Globe } from 'lucide-react';
import { useState } from 'react';

export const AndalusianArchEmblem = ({ className = 'w-10 h-10', light = false }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer Limestone / Olive Frame */}
    <rect
      x="3"
      y="3"
      width="42"
      height="42"
      rx="10"
      stroke={light ? '#faf9f6' : '#0b2420'}
      strokeWidth="1.75"
      fill={light ? 'rgba(250, 249, 246, 0.06)' : 'rgba(212, 175, 55, 0.08)'}
    />
    {/* Andalusian Horseshoe Arch */}
    <path
      d="M14 38V24C14 16.82 18.48 12 24 12C29.52 12 34 16.82 34 24V38"
      stroke={light ? '#faf9f6' : '#0b2420'}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M18 38V25C18 19.8 20.69 16.5 24 16.5C27.31 16.5 30 19.8 30 25V38"
      stroke="#d4af37"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Rising Andalusian Sun */}
    <circle cx="24" cy="24" r="3.5" fill="#d4af37" />
    <path
      d="M24 18.2V16.8M28.1 19.9L29.1 18.9M19.9 19.9L18.9 18.9"
      stroke={light ? '#d4af37' : '#9c7818'}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Threshold Line */}
    <path
      d="M11 38H37"
      stroke={light ? '#faf9f6' : '#0b2420'}
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/discovery' },
    { name: 'Lifestyle', path: '/lifestyle' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Don't show public navbar on admin routes
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <nav className="bg-white border-b border-dark-slate/10 sticky top-0 z-50 shadow-soft">
      {/* Top Bar */}
      <div className="bg-dark-slate text-warm-white py-2 px-4 hidden md:block">
        <div className="container flex justify-between items-center text-xs tracking-widest uppercase">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={12} className="text-gold" /> +34 952 840 120</span>
            <span className="flex items-center gap-2"><Globe size={12} className="text-gold" /> Golden Mile, Marbella</span>
          </div>
          <div className="flex gap-4">
            <Link to="/admin" className="hover:text-gold transition-colors flex items-center gap-2" title="Agent Login">
              <User size={12} /> Agent Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group shrink-0" style={{ textDecoration: 'none' }}>
          <AndalusianArchEmblem className="w-10 h-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-none">
            <span className="text-2xl font-header text-dark-slate block whitespace-nowrap">Alhambra Estates</span>
            <span className="text-xs tracking-widest text-terracotta uppercase font-body font-bold mt-1 block whitespace-nowrap">Marbella Brokers</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm tracking-wide uppercase font-bold whitespace-nowrap transition-colors duration-300 ${location.pathname === link.path ? 'text-terracotta' : 'text-dark-slate hover:text-terracotta'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary ml-2 shadow-soft hover-lift whitespace-nowrap shrink-0">Inquire</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-dark-slate" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-dark-slate/10 py-4 px-4 flex flex-col gap-4 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-sm tracking-wide uppercase font-bold text-dark-slate hover:text-terracotta block py-2"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsOpen(false)} className="btn-primary w-full text-center mt-2">Inquire</Link>
          <div className="mt-4 pt-4 border-t border-dark-slate/10">
            <Link to="/admin" onClick={() => setIsOpen(false)} className="text-sm tracking-wide uppercase font-bold text-dark-slate hover:text-terracotta flex items-center gap-2 py-2">
              <User size={16} /> Agent Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
