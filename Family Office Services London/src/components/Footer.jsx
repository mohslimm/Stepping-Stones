import React from 'react';
import { WellingtonCrest } from './Header';

const Footer = () => {
  return (
    <footer
      className="heritage-bg-green"
      style={{
        padding: '4rem 0',
        marginTop: 'auto',
        borderTop: '1px solid rgba(184, 146, 70, 0.35)',
      }}
    >
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <WellingtonCrest size={36} />
              <h3 style={{ color: 'var(--bg-cream)', margin: 0, letterSpacing: '2px' }}>WELLINGTON</h3>
            </div>
            <p style={{ color: 'var(--bg-cream)', opacity: 0.82, fontSize: '0.9rem' }}>
              Established in London, Wellington Heritage Family Office provides bespoke wealth management and lifestyle services to families of significant legacy.
            </p>
          </div>
          <div>
            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>London Headquarters</h4>
            <p style={{ color: 'var(--bg-cream)', opacity: 0.82, fontSize: '0.9rem' }}>
              15 Berkeley Square<br />
              Mayfair, London W1J 6BQ<br />
              United Kingdom
            </p>
          </div>
          <div>
            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>Confidential Contact</h4>
            <p style={{ color: 'var(--bg-cream)', opacity: 0.82, fontSize: '0.9rem' }}>
              T: +44 (0) 20 7946 0000<br />
              E: private@wellingtonheritage.com
            </p>
          </div>
        </div>
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(244, 239, 230, 0.14)', textAlign: 'center' }}>
          <p style={{ color: 'var(--bg-cream)', opacity: 0.65, fontSize: '0.82rem' }}>
            &copy; {new Date().getFullYear()} Wellington Heritage Family Office. Strictly Confidential. Referral Only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
