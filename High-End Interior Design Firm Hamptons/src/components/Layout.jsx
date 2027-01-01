import { AnimatePresence, motion } from 'framer-motion';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Mail, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ScrollProgressBar } from './KineticPrimitives';

export const ArchitecturalArchEmblem = ({ className = 'w-9 h-9', light = false }) => (
  <svg
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer Architectural Portal */}
    <path
      d="M8 38V19C8 11.268 14.268 5 22 5C29.732 5 36 11.268 36 19V38"
      stroke={light ? '#f6f1ea' : '#2c241e'}
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    {/* Inner Brushed Sand Arch */}
    <path
      d="M14 38V20C14 15.582 17.582 12 22 12C26.418 12 30 15.582 30 20V38"
      stroke="#a47e53"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    {/* Central Plinth / Keystone */}
    <line
      x1="22"
      y1="12"
      x2="22"
      y2="38"
      stroke={light ? 'rgba(246,241,234,0.45)' : 'rgba(44,36,30,0.35)'}
      strokeWidth="1.25"
    />
    <path
      d="M5 38H39"
      stroke={light ? '#f6f1ea' : '#2c241e'}
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-travertine text-espresso">
      <ScrollProgressBar color="#a47e53" />
      <header
        style={{ zIndex: 9990 }}
        className={`fixed w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-travertine/95 backdrop-blur-md shadow-sm py-3.5 text-espresso border-b border-sand/20'
            : 'bg-gradient-to-b from-espresso/75 via-espresso/45 to-transparent py-5 text-white'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className={`flex items-center gap-3 group ${isScrolled ? 'text-espresso' : 'text-white'}`}>
            <ArchitecturalArchEmblem className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" light={!isScrolled} />
            <span className="text-xl md:text-2xl font-serif tracking-widest uppercase">
              Salt &amp; Light{' '}
              <span className={isScrolled ? 'text-sand-dark' : 'text-[#d8b78e]'}>Interiors</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center uppercase text-xs tracking-widest font-semibold">
            <Link to="/portfolio" className="hover:text-sand transition-colors">Portfolio</Link>
            <Link to="/journal" className="hover:text-sand transition-colors">Journal</Link>
            <Link to="/about" className="hover:text-sand transition-colors">About</Link>
            <Link to="/contact" className="hover:text-sand transition-colors">Contact</Link>
            <Link
              to="/admin"
              className={`px-4 py-2 border transition-all rounded-8 whitespace-nowrap shrink-0 ${
                isScrolled
                  ? 'border-espresso text-espresso hover:bg-espresso hover:text-travertine'
                  : 'border-[#d8b78e] text-white hover:bg-sand hover:border-sand'
              }`}
            >
              Studio Login
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden p-1 ${isScrolled ? 'text-espresso' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-travertine text-espresso border-t border-sand/25 shadow-xl py-8 px-6 flex flex-col space-y-6 items-center uppercase text-sm tracking-widest font-semibold">
            <Link to="/portfolio" className="hover:text-sand-dark">Portfolio</Link>
            <Link to="/journal" className="hover:text-sand-dark">Journal</Link>
            <Link to="/about" className="hover:text-sand-dark">About</Link>
            <Link to="/contact" className="hover:text-sand-dark">Contact</Link>
            <Link to="/admin" className="px-5 py-2 bg-espresso text-travertine rounded-8">Studio Login</Link>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-espresso text-travertine py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <ArchitecturalArchEmblem className="w-9 h-9" light />
              <h3 className="text-xl font-serif tracking-widest uppercase text-travertine">
                Salt &amp; Light Interiors
              </h3>
            </Link>
            <p className="text-travertine/80 max-w-sm mb-8 font-normal leading-relaxed">
              Crafting timeless, travertine-and-linen spaces that harmonize with the coastal architecture of the Hamptons.
            </p>
            <div className="flex space-x-4">
              <a href="https://mohamedslimani.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#d8b78e] hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <Link to="/contact" aria-label="Email Studio" className="text-[#d8b78e] hover:text-white transition-colors">
                <Mail size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-widest text-[#d8b78e]">The Studio</h4>
            <ul className="space-y-3.5 text-sm text-travertine/80">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/journal" className="hover:text-white transition-colors">Journal</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-6 uppercase tracking-widest text-[#d8b78e]">Connect</h4>
            <ul className="space-y-3.5 text-sm text-travertine/80">
              <li className="flex items-center space-x-2"><MapPin size={16} className="text-[#d8b78e]" /> <span>East Hampton, NY</span></li>
              <li className="flex items-center space-x-2"><Mail size={16} className="text-[#d8b78e]" /> <span>studio@saltandlight.com</span></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-travertine/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs uppercase tracking-widest text-travertine/65">
          <p>© {new Date().getFullYear()} Salt &amp; Light Interiors. All Rights Reserved.</p>
          <p>Privacy Policy | Terms of Service</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
