import { Link } from 'react-router-dom';

const ArtDecoLotusFooterLogo = () => (
  <svg
    width="38"
    height="38"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    <path d="M20 4V11M11 8L15 14M29 8L25 14M5 17L12 19M35 17L28 19" stroke="#e2ada0" strokeWidth="1.35" strokeLinecap="round" />
    <path d="M20 12C16.5 18 16.5 24.5 20 29C23.5 24.5 23.5 18 20 12Z" stroke="#fdfaf7" strokeWidth="1.4" fill="#e2ada0" fillOpacity="0.22" />
    <path d="M20 29C14 27 10 22 9 16.5C13.5 17.5 17 22 20 29Z" stroke="#fdfaf7" strokeWidth="1.3" />
    <path d="M20 29C26 27 30 22 31 16.5C26.5 17.5 23 22 20 29Z" stroke="#fdfaf7" strokeWidth="1.3" />
    <path d="M11 33H29M15 36H25" stroke="#e2ada0" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#0f4c5c', color: '#fdfaf7', padding: '4rem 0', marginTop: 'auto', borderTop: '3px solid #c08476' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem' }}>
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
            <ArtDecoLotusFooterLogo />
            <div>
              <h2 style={{ fontFamily: 'var(--font-header)', letterSpacing: '0.18em', color: '#fdfaf7', margin: 0 }}>AURA</h2>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#e2ada0', fontWeight: 600 }}>Aesthetics • Miami</span>
            </div>
          </div>
          <p style={{ color: 'rgba(253, 250, 247, 0.85)', fontSize: '0.92rem', maxWidth: '340px' }}>
            Elevating aesthetics with Art Deco precision and regenerative science. Based in Brickell, Miami.
          </p>
        </div>
        
        <div style={{ flex: '1 1 200px' }}>
          <h4 style={{ marginBottom: '1.25rem', color: '#e2ada0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.14em', fontWeight: 600 }}>Clinic Hours</h4>
          <p style={{ color: 'rgba(253, 250, 247, 0.85)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Mon - Fri: 9:00 AM - 7:00 PM</p>
          <p style={{ color: 'rgba(253, 250, 247, 0.85)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Sat: 10:00 AM - 4:00 PM</p>
          <p style={{ color: 'rgba(253, 250, 247, 0.85)', fontSize: '0.9rem' }}>Sun: Closed</p>
        </div>

        <div style={{ flex: '1 1 200px' }}>
          <h4 style={{ marginBottom: '1.25rem', color: '#e2ada0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.14em', fontWeight: 600 }}>Connect</h4>
          <p style={{ color: 'rgba(253, 250, 247, 0.85)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Instagram @aura.miami</p>
          <p style={{ color: 'rgba(253, 250, 247, 0.85)', fontSize: '0.9rem' }}>info@auramedspa.com</p>
        </div>
      </div>
      <div className="container" style={{ borderTop: '1px solid rgba(253, 250, 247, 0.16)', marginTop: '3rem', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'rgba(253, 250, 247, 0.72)' }}>
        <p>&copy; {new Date().getFullYear()} Aura Aesthetics. All rights reserved.</p>
        <div>
          <Link to="/admin" style={{ color: '#e2ada0', textDecoration: 'underline', textUnderlineOffset: '4px' }}>Staff Portal</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
