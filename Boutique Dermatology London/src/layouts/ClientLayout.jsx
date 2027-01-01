import { motion } from 'framer-motion';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { ScrollProgressBar } from '../components/KineticPrimitives';

function BotanicalEmblem({ inverted = false }) {
  const strokeColor = inverted ? '#f7f6f2' : '#1e3a2f';
  const accentColor = inverted ? '#f59e0b' : '#b45309';
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="36" height="36" stroke={strokeColor} strokeWidth="1.25" />
      <path d="M20 7V33" stroke={accentColor} strokeWidth="1.4" />
      <path d="M20 14C14 14 11 18 11 23C15.5 23 18.5 20 20 14Z" stroke={strokeColor} strokeWidth="1.3" fill={accentColor} fillOpacity="0.15" />
      <path d="M20 14C26 14 29 18 29 23C24.5 23 21.5 20 20 14Z" stroke={strokeColor} strokeWidth="1.3" fill={accentColor} fillOpacity="0.15" />
      <circle cx="20" cy="10.5" r="1.5" fill={accentColor} />
      <path d="M13 30H27" stroke={strokeColor} strokeWidth="1.1" />
    </svg>
  );
}

export default function ClientLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Discovery', href: '/discovery' },
    { name: 'The Skin Journal', href: '/journal' },
    { name: 'Trust & About', href: '/trust' },
    { name: 'Contact', href: '/contact' },
  ];

  const currentPath = location.pathname;

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar color="#b45309" />
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b text-foreground border-foreground/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-3.5 group">
                <BotanicalEmblem />
                <div className="font-serif text-xl sm:text-2xl tracking-wide uppercase leading-none text-foreground">
                  Harley Street Skin
                  <span className="block text-[11px] font-sans tracking-[0.25em] text-primary font-semibold mt-1">
                    Bespoke
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 items-center">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={clsx(
                    'text-sm uppercase tracking-wider transition-colors duration-300 font-medium',
                    currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href))
                      ? 'text-primary'
                      : 'text-foreground/80 hover:text-primary'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Link 
                to="/contact" 
                className="ml-4 bg-primary text-background px-6 py-2 uppercase tracking-wider text-sm font-semibold hover:bg-primary-hover transition-colors duration-300"
              >
                Book Assessment
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                className="text-foreground hover:text-primary transition-colors focus:outline-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-foreground/10 absolute w-full left-0 top-20 shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={clsx(
                    'block px-3 py-4 text-base uppercase tracking-wider font-medium border-b border-foreground/5',
                    currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href))
                      ? 'text-primary'
                      : 'text-foreground hover:text-primary bg-background/50'
                  )}
                >
                  <div className="flex justify-between items-center">
                    {item.name}
                    <ChevronRight size={16} className="text-foreground/30" />
                  </div>
                </Link>
              ))}
              <div className="mt-6 px-3">
                 <Link 
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)} 
                  className="block w-full text-center bg-primary text-background px-6 py-4 uppercase tracking-wider text-sm font-semibold"
                >
                  Book Assessment
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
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
      <footer className="bg-foreground text-background py-16 border-t border-foreground/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3.5 mb-5">
              <BotanicalEmblem inverted />
              <h2 className="font-serif text-2xl tracking-wide uppercase text-background leading-none">
                Harley Street Skin
                <span className="block text-[11px] font-sans tracking-[0.25em] text-[#f59e0b] font-semibold mt-1.5">
                  Bespoke
                </span>
              </h2>
            </div>
            <p className="max-w-md text-background/90 font-light leading-relaxed">
              London's premier destination for bespoke dermatology. 
              Where classic British elegance meets the frontier of modern clinical science.
            </p>
          </div>
          
          <div>
            <h3 className="font-serif uppercase tracking-widest mb-6 text-[#f59e0b] text-sm">Contact</h3>
            <ul className="space-y-3 text-background/90 font-light">
              <li>112 Harley Street</li>
              <li>Marylebone, London</li>
              <li>W1G 7JQ</li>
              <li className="pt-4 hover:text-[#fbbf24] transition-colors cursor-pointer">enquiries@harleyskinbespoke.com</li>
              <li className="hover:text-[#fbbf24] transition-colors cursor-pointer">+44 (0) 20 7123 4567</li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif uppercase tracking-widest mb-6 text-[#f59e0b] text-sm">Legal</h3>
            <ul className="space-y-3 text-background/90 font-light">
              <li className="hover:text-[#fbbf24] transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#fbbf24] transition-colors cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-[#fbbf24] transition-colors cursor-pointer">CQC Registration</li>
              <li className="pt-6">
                <Link to="/admin" className="text-xs uppercase tracking-widest text-background/75 hover:text-[#fbbf24] transition-colors underline underline-offset-4">
                  Clinic Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
