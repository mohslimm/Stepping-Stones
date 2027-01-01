import { useState, useEffect } from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, Phone, Lock, ArrowUpRight } from 'lucide-react';
import { ScrollProgressBar } from './KineticPrimitives';

const EASE = [0.16, 1, 0.3, 1];

const NAV_ITEMS = [
  { to: '/practice-areas', label: 'Practice Areas' },
  { to: '/insights', label: 'Insights' },
  { to: '/about', label: 'The Firm' },
];

const PublicLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-void)' }}>
      <ScrollProgressBar color="#c5a059" />
      {/* Top Executive Bar */}
      <div style={{ backgroundColor: '#04040a', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 1.5rem', color: 'var(--text-muted)', flexWrap: 'wrap', gap: '8px' }}
        >
          <span style={{ letterSpacing: '0.14em' }}>NEW YORK · LONDON · ZURICH</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <a href="tel:+12125550198" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
              <Phone size={12} color="#c5a059" aria-hidden="true" /> +1 (212) 555-0198
            </a>
            <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--gold-400)' }}>
              <Lock size={12} aria-hidden="true" /> Partner Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Quiet Luxury Header */}
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          background: 'rgba(6, 6, 16, 0.88)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <nav className="container" aria-label="Primary navigation" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '76px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '44px' }}>
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                border: '1px solid var(--border-gold)',
                background: 'rgba(197, 160, 89, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Shield size={20} color="#c5a059" aria-hidden="true" />
            </span>
            <div>
              <div style={{ fontFamily: 'var(--font-header)', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '0.06em', color: 'var(--text-primary)' }}>
                Vanguard <span style={{ fontStyle: 'italic', color: 'var(--gold-500)' }}>&amp; Shield</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-muted)' }}>
                Corporate Counsel LLP
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="desktop-nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--gold-400)' : 'var(--text-secondary)',
                  padding: '8px 4px',
                })}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary">
              Schedule Consultation <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              background: 'rgba(6, 6, 16, 0.96)',
              backdropFilter: 'blur(16px)',
              padding: '120px 1.5rem 2rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    minHeight: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid var(--border-subtle)',
                    fontSize: '1.25rem',
                    fontFamily: 'var(--font-header)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} color="#c5a059" />
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary"
                style={{ marginTop: '16px', width: '100%' }}
              >
                Schedule Consultation <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer style={{ backgroundColor: '#05050b', borderTop: '1px solid var(--border-subtle)', padding: '64px 0 28px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '36px', marginBottom: '48px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Shield size={20} color="#c5a059" aria-hidden="true" />
                <div style={{ fontFamily: 'var(--font-header)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                  Vanguard &amp; Shield
                </div>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                Boutique corporate counsel for global enterprises, founders, and institutional funds.
                Precision in M&amp;A, Intellectual Property, and Securities.
              </p>
            </div>
            <div>
              <h4 style={{ color: 'var(--gold-400)', marginBottom: '16px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Practice Areas
              </h4>
              <ul style={{ listStyle: 'none', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 2.1 }}>
                <li><Link to="/practice-detail">Mergers &amp; Acquisitions</Link></li>
                <li><Link to="/practice-areas">Intellectual Property</Link></li>
                <li><Link to="/practice-areas">Securities Regulation</Link></li>
                <li><Link to="/practice-areas">Commercial Litigation</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--gold-400)', marginBottom: '16px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                The Firm
              </h4>
              <ul style={{ listStyle: 'none', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 2.1 }}>
                <li><Link to="/about">Our Partners</Link></li>
                <li><Link to="/insights">Legal Briefs</Link></li>
                <li><Link to="/contact">Contact Counsel</Link></li>
                <li><Link to="/admin">Partner Portal</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--gold-400)', marginBottom: '16px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Chambers
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.8 }}>
                One World Trade Center, Suite 85<br />
                New York, NY 10007<br />
                <a href="tel:+12125550198" style={{ color: 'var(--gold-400)' }}>+1 (212) 555-0198</a>
              </p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textAlign: 'center' }}>
            &copy; {new Date().getFullYear()} Vanguard &amp; Shield Corporate Counsel LLP. All Rights Reserved. Attorney Advertising.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
