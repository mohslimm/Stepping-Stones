import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Fingerprint } from 'lucide-react';
import { useState } from 'react';
import {
  KineticText,
  LuxuryMarquee,
  NumberTicker,
  SpotlightCard,
  BorderBeamCard,
  ParallaxLayer,
  BackgroundBeams,
  InfiniteMovingCards,
} from '../../components/KineticPrimitives';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const Home = () => {
  const navigate = useNavigate();
  const [authenticating, setAuthenticating] = useState(false);

  const handleSecureLogin = () => {
    setAuthenticating(true);
    setTimeout(() => {
      navigate('/admin');
    }, 2000);
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '88vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '5rem 0 4rem', overflow: 'hidden' }}>

      {/* Subtle Architectural Background Image with Deep Alpine Slate Overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: -2,
        backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'saturate(0.35) contrast(1.08)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: -1,
        background: 'linear-gradient(180deg, rgba(8, 16, 18, 0.80) 0%, rgba(8, 16, 18, 0.88) 55%, #081012 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: -1,
        background: 'radial-gradient(circle at 50% 25%, rgba(16, 185, 129, 0.08) 0%, transparent 55%)',
      }} />

      <BackgroundBeams color="#10b981" secondaryColor="#d4af37" opacity={0.5} />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />

      <div className="container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginBottom: '1.75rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.45rem 1rem',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            background: 'rgba(8, 16, 18, 0.65)',
          }}
        >
          <Shield size={18} style={{ color: 'var(--accent-emerald)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', color: 'var(--accent-emerald)', textTransform: 'uppercase' }}>
            FINMA Regulated • Swiss Tier-1 Custody
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(3.25rem, 6.5vw, 5.25rem)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            lineHeight: 1.06,
            marginBottom: '1.5rem',
            color: '#f8fafc',
            textShadow: '0 10px 30px rgba(0,0,0,0.6)',
          }}
        >
          <KineticText text="Generational Wealth," />
          <br />
          <span style={{ color: '#d4af37', fontStyle: 'italic' }}>Engineered.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: '1.125rem',
            color: '#cbd5e1',
            maxWidth: '620px',
            margin: '0 auto 3.25rem',
            letterSpacing: '0.015em',
            lineHeight: 1.8,
          }}
        >
          Aegis Swiss Private Wealth operates at the nexus of heritage and highly-secure quantitative structuring. Invite-only access for elite global families.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginBottom: '4.5rem' }}
        >
          {authenticating ? (
            <div className="glass-panel" style={{
              padding: '2rem 4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
              border: '1px solid var(--accent-emerald)', boxShadow: '0 0 24px rgba(16, 185, 129, 0.25)',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', left: 0, width: '100%', height: '2px', background: 'var(--accent-emerald)', boxShadow: '0 0 10px var(--accent-emerald)', animation: 'scan 2s linear infinite' }} />
              <Fingerprint size={40} style={{ color: 'var(--accent-emerald)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', color: '#f8fafc', letterSpacing: '0.12em', fontSize: '0.85rem' }}>
                BIOMETRIC AUTHENTICATION...
              </span>
            </div>
          ) : (
            <>
              <motion.button
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleSecureLogin}
                style={{
                  padding: '1.1rem 2.5rem',
                  fontSize: '0.9rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  background: 'linear-gradient(135deg, #d4af37, #e8cc6b)',
                  color: '#081012',
                  fontWeight: 600,
                  border: 'none',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  boxShadow: '0 10px 28px rgba(212, 175, 55, 0.22)',
                }}
              >
                Secure Client Portal
              </motion.button>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.99 }}>
                <Link
                  to="/services"
                  style={{
                    padding: '1.1rem 2.5rem',
                    fontSize: '0.9rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(248, 250, 252, 0.35)',
                    background: 'rgba(8, 16, 18, 0.55)',
                    color: '#f8fafc',
                    borderRadius: '2px',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontWeight: 500,
                  }}
                >
                  Explore Mandates
                </Link>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>

      {/* Full-Width Swiss Private Wealth Marquee */}
      <div style={{ width: '100%', position: 'relative', zIndex: 10, marginBottom: '3.5rem' }}>
        <LuxuryMarquee
          items={[
            'ZURICH CUSTODY',
            'GENEVA PRIVATE BANKING',
            'SINGAPORE DESK',
            'TIER-1 RING-FENCING',
            'QUANTITATIVE ALPHA',
          ]}
          color="rgba(248, 250, 252, 0.8)"
          background="rgba(8, 16, 18, 0.78)"
          borderColor="rgba(16, 185, 129, 0.28)"
          accentDot="#10b981"
        />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        {/* Sovereign Metrics Strip */}
        <ParallaxLayer offset={16} style={{ width: '100%', maxWidth: '1020px', marginBottom: '3rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              padding: '1.75rem 2rem',
              background: 'rgba(8, 16, 18, 0.72)',
              border: '1px solid rgba(212, 175, 55, 0.24)',
              borderRadius: '4px',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.35rem', color: '#d4af37', lineHeight: 1.1 }}>
                <NumberTicker value={48.6} prefix="$" suffix="B" decimals={1} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#94a3b8', marginTop: '0.4rem' }}>
                Assets Under Custody
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.35rem', color: '#10b981', lineHeight: 1.1 }}>
                <NumberTicker value={99.9} suffix="%" decimals={1} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#94a3b8', marginTop: '0.4rem' }}>
                Client Retention
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.35rem', color: '#f8fafc', lineHeight: 1.1 }}>
                <NumberTicker value={18} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#94a3b8', marginTop: '0.4rem' }}>
                Sovereign Jurisdictions
              </div>
            </div>
          </div>
        </ParallaxLayer>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', width: '100%', maxWidth: '1020px', textAlign: 'left' }}
        >
          {[
            { label: '01 / ZURICH CUSTODY', title: 'Sovereign Asset Protection', desc: 'Multi-jurisdictional ring-fencing and Swiss Tier-1 custodial architecture for ultra-high-net-worth families.' },
            { label: '02 / QUANTITATIVE ALPHA', title: 'Bespoke Portfolio Structuring', desc: 'Asymmetric downside hedging, private credit sleeves, and tax-efficient cross-border allocation.' },
            { label: '03 / INTERGENERATIONAL', title: 'Legacy & Trust Governance', desc: 'Dedicated family office charters, succession frameworks, and private philanthropic foundations.' },
          ].map((item, idx) => {
            const cardBody = (
              <motion.div
                variants={cardVariants}
                style={{
                  padding: '2rem',
                  height: '100%',
                }}
              >
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: '#10b981', fontFamily: 'var(--font-mono)', marginBottom: '0.75rem' }}>
                  {item.label}
                </div>
                <h3 style={{ fontSize: '1.45rem', color: '#f8fafc', marginBottom: '0.7rem', fontWeight: 400, fontFamily: 'var(--font-serif)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </motion.div>
            );

            if (idx === 1) {
              return (
                <BorderBeamCard
                  key={item.label}
                  beamColor="#d4af37"
                  background="rgba(15, 27, 31, 0.92)"
                  borderRadius="4px"
                  style={{ boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)' }}
                >
                  <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.16)" style={{ height: '100%' }}>
                    {cardBody}
                  </SpotlightCard>
                </BorderBeamCard>
              );
            }

            return (
              <SpotlightCard
                key={item.label}
                spotlightColor="rgba(16, 185, 129, 0.16)"
                style={{
                  borderRadius: '4px',
                  background: 'rgba(15, 27, 31, 0.84)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(212, 175, 55, 0.28)',
                  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
                }}
              >
                {cardBody}
              </SpotlightCard>
            );
          })}
        </motion.div>

        {/* Client & Family Office Messages */}
        <div style={{ width: '100%', maxWidth: '1120px', marginTop: '5rem', textAlign: 'left' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#10b981' }}>
              Discreet Endorsements
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#f8fafc', fontWeight: 400, marginTop: '0.5rem' }}>
              Client & Family Office Messages
            </h2>
          </div>
          <InfiniteMovingCards
            items={[
              {
                quote: 'Aegis structured our cross-border Swiss custody across Zurich and Singapore with zero operational friction and institutional-grade reporting.',
                name: 'H. Von Berg',
                role: 'Principal, Alpine Industrial Family Office',
              },
              {
                quote: 'Their quantitative hedging sleeve preserved capital through two sovereign rate shocks while maintaining full daily liquidity.',
                name: 'Dr. S. Al-Mansoor',
                role: 'Managing Trustee, Geneva Private Foundation',
              },
              {
                quote: 'Rarely do you find FINMA-regulated rigor paired with bespoke generational governance. Our family charter is now future-proofed.',
                name: 'M. Lindqvist',
                role: 'Chairwoman, Nordic Maritime Holdings',
              },
              {
                quote: 'From ring-fenced custody to direct private credit co-investments, Aegis operates with the quiet precision of a sovereign desk.',
                name: 'C. De Vries',
                role: 'CIO, Benelux Multi-Family Office',
              },
            ]}
            cardBg="rgba(12, 18, 22, 0.9)"
            borderColor="rgba(16, 185, 129, 0.28)"
            accentColor="#10b981"
          />
        </div>

      </div>
    </div>
  );
};

export default Home;
