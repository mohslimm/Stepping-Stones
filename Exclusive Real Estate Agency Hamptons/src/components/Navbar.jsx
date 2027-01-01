import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CompassLighthouseEmblem = ({ accent = '#2c7a7b' }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0 group-hover:rotate-12 transition-transform duration-500 ease-out"
  >
    <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M16 2.5V6M16 26V29.5M2.5 16H6M26 16H29.5" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16 7.5L19 16L16 24.5L13 16L16 7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="16" cy="16" r="1.75" fill={accent} />
  </svg>
);

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isOverHero = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Discovery', path: '/discovery' },
    { name: 'Lifestyle', path: '/lifestyle' },
    { name: 'Trust & About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ease-out border-b ${isOverHero ? 'bg-gradient-to-b from-primary/70 to-transparent border-transparent py-8 text-background' : 'bg-background/95 backdrop-blur-xl border-primary/10 py-4 text-primary shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center">
          <Link to="/" className={`flex items-center gap-3 hover:opacity-85 transition-opacity group ${isOverHero ? 'text-background' : 'text-primary'}`}>
            <CompassLighthouseEmblem accent={isOverHero ? '#68b5b5' : '#2c7a7b'} />
            <span className="font-heading text-xl md:text-2xl tracking-wide font-semibold">East End Exclusive</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`group relative text-[11px] font-body tracking-[0.2em] uppercase transition-colors ${
                  isOverHero
                    ? (location.pathname === link.path ? 'text-accentGreen font-bold' : 'text-background/95 hover:text-accentGreen')
                    : (location.pathname === link.path ? 'text-accentBlue font-bold' : 'text-primary hover:text-accentBlue')
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-full h-px transform origin-left transition-transform duration-300 ease-out ${isOverHero ? 'bg-accentGreen' : 'bg-accentBlue'} ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className={`${isOverHero ? 'text-background hover:text-accentGreen' : 'text-primary hover:text-accentBlue'} focus:outline-none p-2`}
            >
              {isOpen ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-background/95 backdrop-blur-xl absolute w-full border-b border-primary/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.1, duration: 0.4 }}
                  key={link.name}
                  className="w-full text-center"
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="inline-block py-2 text-primary font-body uppercase tracking-[0.2em] text-xs hover:text-accentBlue transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-full h-px bg-accentBlue transform scale-x-0 group-hover:scale-x-100 transition-transform origin-center duration-300" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
