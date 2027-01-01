import { AnimatePresence, motion } from 'framer-motion';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ScrollProgressBar } from '../KineticPrimitives';

export const SunHorizonEmblem = ({ className = 'w-10 h-10', light = false }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="24"
      cy="24"
      r="21"
      stroke={light ? '#ffffff' : '#1e3a8a'}
      strokeWidth="1.5"
      fill={light ? 'rgba(255, 255, 255, 0.06)' : 'rgba(30, 58, 138, 0.04)'}
    />
    {/* Sunset Ochre Half-Sun */}
    <path
      d="M14 25C14 19.477 18.477 15 24 15C29.523 15 34 19.477 34 25H14Z"
      fill="#d97706"
    />
    {/* Sun Rays */}
    <path
      d="M24 10V12.5M14.1 14.1L15.9 15.9M33.9 14.1L32.1 15.9"
      stroke="#d97706"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    {/* Cobalt Sea Horizon & Waves */}
    <path
      d="M10 27.5H38"
      stroke={light ? '#ffffff' : '#1e3a8a'}
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M13 31.5C16.5 30.2 20 30.2 24 31.5C28 32.8 31.5 32.8 35 31.5"
      stroke={light ? '#93c5fd' : '#1e3a8a'}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M17 35.5C20 34.5 28 34.5 31 35.5"
      stroke={light ? '#93c5fd' : '#1e3a8a'}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const ClientLayout = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-espresso">
      <ScrollProgressBar color="#d97706" />
      <nav className="fixed w-full z-50 glass-light border-b border-navy/15 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <SunHorizonEmblem className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
                <div>
                  <span className="text-2xl font-serif text-navy font-semibold leading-none block">Sol y Mar</span>
                  <span className="text-ochre block text-[11px] tracking-[0.22em] uppercase font-sans font-bold mt-1">
                    Elite Brokers
                  </span>
                </div>
              </Link>
            </div>

            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/collection" className="text-sm font-semibold tracking-wide text-espresso/85 hover:text-navy transition-colors">
                The Collection
              </Link>
              <Link to="/journal" className="text-sm font-semibold tracking-wide text-espresso/85 hover:text-navy transition-colors">
                Journal
              </Link>
              <Link to="/atelier" className="text-sm font-semibold tracking-wide text-espresso/85 hover:text-navy transition-colors">
                The Atelier
              </Link>
              <Link
                to="/contact"
                className="text-sm font-semibold tracking-wide bg-navy text-white px-6 py-2.5 rounded-sm hover:bg-ochre transition-all duration-300 hover-lift"
              >
                Schedule Viewing
              </Link>
              <Link to="/admin/login" className="text-xs font-semibold text-navy/70 hover:text-navy transition-colors">
                Broker Portal
              </Link>
            </div>

            <button
              className="md:hidden text-navy p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-navy/10 px-6 py-5 space-y-4 shadow-lg">
            <Link to="/collection" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-espresso hover:text-navy">The Collection</Link>
            <Link to="/journal" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-espresso hover:text-navy">Journal</Link>
            <Link to="/atelier" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold text-espresso hover:text-navy">The Atelier</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="block text-sm font-semibold bg-navy text-white text-center py-2.5 rounded-sm">Schedule Viewing</Link>
            <Link to="/admin/login" onClick={() => setMobileOpen(false)} className="block text-xs font-semibold text-navy/75 pt-2 border-t border-navy/10">Broker Portal</Link>
          </div>
        )}
      </nav>

      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-navy text-white/90 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <SunHorizonEmblem className="w-10 h-10" light />
              <div>
                <h3 className="font-serif text-2xl text-white leading-none">Sol y Mar Elite Brokers</h3>
                <span className="text-[11px] tracking-[0.2em] uppercase text-amber-300 font-sans font-bold mt-1 block">
                  Balearic &amp; Mediterranean
                </span>
              </div>
            </Link>
            <p className="text-sm font-normal text-white/80 max-w-sm leading-relaxed">
              Curating the finest Mediterranean living. Exclusive, off-market access to Balearic islands and Costa del Sol coastal estates.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-white mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/collection" className="hover:text-amber-300 transition-colors">The Collection</Link></li>
              <li><Link to="/journal" className="hover:text-amber-300 transition-colors">Balearic Journal</Link></li>
              <li><Link to="/atelier" className="hover:text-amber-300 transition-colors">The Atelier</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>Port de Sóller &amp; Marbella</li>
              <li>concierge@solymar.es</li>
              <li>+34 952 000 000</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/75">
          <p>&copy; {new Date().getFullYear()} Sol y Mar Elite Brokers. All rights reserved.</p>
          <p className="text-amber-300/90 uppercase tracking-widest font-semibold">Discreet Coastal Luxury</p>
        </div>
      </footer>
    </div>
  );
};

export default ClientLayout;
