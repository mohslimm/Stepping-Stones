import { motion } from 'framer-motion';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { ScrollProgressBar } from '../components/KineticPrimitives';

const AegisEmblem = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Aegis Swiss Private Wealth Crest"
  >
    <path
      d="M22 3L38 9.5V21.5C38 31.2 31.1 38.6 22 41.5C12.9 38.6 6 31.2 6 21.5V9.5L22 3Z"
      fill="#081012"
      stroke="#d4af37"
      strokeWidth="1.5"
    />
    <path
      d="M22 6.5L34.5 11.6V21.3C34.5 29.1 29.1 35.1 22 37.6C14.9 35.1 9.5 29.1 9.5 21.3V11.6L22 6.5Z"
      stroke="rgba(16, 185, 129, 0.45)"
      strokeWidth="1"
    />
    {/* Bespoke Swiss Cross */}
    <path
      d="M20.2 14.5H23.8V19.7H29V23.3H23.8V28.5H20.2V23.3H15V19.7H20.2V14.5Z"
      fill="#f8fafc"
    />
    <circle cx="22" cy="21.5" r="1.4" fill="#10b981" />
  </svg>
);

const MainLayout = () => {
  const location = useLocation();
  return (
    <div className="page-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollProgressBar color="#10b981" />
      <header className="glass-panel" style={{ 
        position: 'sticky', top: 0, zIndex: 50, padding: '1.25rem 2rem', 
        borderBottom: '1px solid var(--border-metal)',
        borderLeft: 'none', borderRight: 'none', borderTop: 'none', borderRadius: 0
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <AegisEmblem size={40} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ 
                fontFamily: 'var(--font-serif)', fontSize: '1.35rem', letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'var(--text-pearl)', lineHeight: 1.05
              }}>Aegis Wealth</span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'var(--accent-emerald)'
              }}>Zurich • Est. 1994</span>
            </div>
          </Link>
          
          <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <Link to="/services" style={{ fontSize: '0.875rem', letterSpacing: '0.05em', color: 'var(--text-slate)' }}>Expertise</Link>
            <Link to="/insights" style={{ fontSize: '0.875rem', letterSpacing: '0.05em', color: 'var(--text-slate)' }}>The Vault</Link>
            <Link to="/trust" style={{ fontSize: '0.875rem', letterSpacing: '0.05em', color: 'var(--text-slate)' }}>Heritage</Link>
            <Link to="/contact" style={{ fontSize: '0.875rem', letterSpacing: '0.05em', color: 'var(--text-slate)' }}>Contact</Link>
          </nav>
          
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link to="/admin" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-slate)' }}>Partner Login</Link>
            <Link to="/admin" className="btn-primary">Secure Client Portal</Link>
          </div>
          
        </div>
      </header>

      <main style={{ flexGrow: 1 }}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer style={{ 
        borderTop: '1px solid var(--border-metal)', 
        padding: '4rem 0', marginTop: '4rem',
        background: 'var(--bg-obsidian-light)'
      }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          <div style={{ gridColumn: 'span 2' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
               <AegisEmblem size={34} />
               <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginBottom: 0, color: 'var(--text-pearl)' }}>Aegis Swiss Private Wealth</h4>
             </div>
             <p style={{ color: 'var(--text-slate)', fontSize: '0.875rem', maxWidth: '320px' }}>
               Bahnhofstrasse 45, 8001 Zurich, Switzerland. Generational Wealth, Engineered.
             </p>
          </div>
          <div>
            <h5 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Regulation</h5>
            <p style={{ color: 'var(--text-slate)', fontSize: '0.875rem' }}>Regulated by FINMA</p>
            <p style={{ color: 'var(--text-slate)', fontSize: '0.875rem' }}>Audit by PwC</p>
          </div>
          <div>
            <h5 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Secure Channels</h5>
            <p style={{ color: 'var(--text-slate)', fontSize: '0.875rem' }}>PGP Public Key</p>
            <p style={{ color: 'var(--text-slate)', fontSize: '0.875rem' }}>Client Protocol</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
