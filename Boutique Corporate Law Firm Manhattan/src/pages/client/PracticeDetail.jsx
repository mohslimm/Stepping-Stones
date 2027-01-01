import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, User, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackgroundBeams, SpotlightCard, BorderBeamCard, KineticText } from '../../components/KineticPrimitives';

const EASE = [0.16, 1, 0.3, 1];

const PracticeDetail = () => {
  const transactions = [
    { title: 'Project Helios', value: '$4.2B', desc: 'Cross-border acquisition of European FinTech infrastructure leader.' },
    { title: 'Nexus Pharma Merger', value: '$850M', desc: 'Stock-for-stock strategic merger of clinical biotech entities.' },
    { title: 'Stellar Energy Buyout', value: '$1.5B', desc: 'Sponsor-led leveraged buyout of clean-grid transmission assets.' },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-void)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <BackgroundBeams color="#c5a059" secondaryColor="#38bdf8" opacity={0.35} />
      <div style={{ borderBottom: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)', position: 'relative', zIndex: 2 }}>
        <div className="container" style={{ padding: '18px 1.5rem' }}>
          <Link to="/practice-areas" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--gold-400)', letterSpacing: '0.1em' }}>
            <ArrowLeft size={15} /> BACK TO PRACTICE AREAS
          </Link>
        </div>
      </div>

      <motion.section
        className="container"
        style={{ padding: '56px 1.5rem 88px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start', position: 'relative', zIndex: 2 }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div>
          <p className="eyebrow" style={{ marginBottom: '12px' }}>Practice Area Depth</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', marginBottom: '26px', lineHeight: 1.05 }}>
            <KineticText text="Mergers & Acquisitions" />
          </h1>

          <div style={{ fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '48px' }}>
            <p style={{ marginBottom: '20px' }}>
              Vanguard &amp; Shield’s M&amp;A practice is the cornerstone of our firm. We represent Fortune 500 corporations, sovereign funds, and private equity sponsors in their most consequential cross-border transactions.
            </p>
            <p>
              Our Manhattan deal team combines elite regulatory foresight with boutique agility, ensuring direct senior partner accountability from term sheet to closing.
            </p>
          </div>

          <h3 className="eyebrow" style={{ marginBottom: '20px' }}>Representative Transactions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {transactions.map((t) => (
              <SpotlightCard
                key={t.title}
                spotlightColor="rgba(197, 160, 89, 0.16)"
                style={{ borderRadius: '14px', border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}
              >
                <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '6px', color: 'var(--text-primary)' }}>{t.title}</h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{t.desc}</p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ color: 'var(--gold-400)', fontFamily: 'var(--font-header)', fontWeight: 700, fontSize: '1.6rem' }}>{t.value}</div>
                    <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Deal Value</div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ padding: '28px', border: '1px solid var(--border-subtle)', borderRadius: '16px', backgroundColor: 'var(--bg-surface)' }}>
            <h4 className="eyebrow" style={{ marginBottom: '18px' }}>Lead Partner</h4>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '18px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '12px', backgroundColor: 'rgba(197, 160, 89, 0.1)', border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={28} color="#c5a059" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '2px', color: 'var(--text-primary)' }}>Arthur Sterling</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--gold-400)' }}>Managing Partner, M&amp;A</p>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', marginBottom: '18px', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
              Recognized in Chambers Tier 1 for 12 consecutive years, spearheading cross-border mandates exceeding $100B in aggregate value.
            </p>
            <Link to="/about" style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--gold-400)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              FULL LEADERSHIP BIO <ExternalLink size={12} />
            </Link>
          </div>

          <BorderBeamCard beamColor="#c5a059" background="#0d0e17" borderRadius="16px">
            <div style={{ padding: '32px' }}>
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginBottom: '12px' }}>Retain Our Counsel</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.65 }}>
                Initiate a confidential conflict check. Senior partners respond to priority inquiries within 2 business hours.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                <div style={{ fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}><CheckCircle size={14} color="#c5a059" /> Conflict Check Included</div>
                <div style={{ fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}><CheckCircle size={14} color="#c5a059" /> Encrypted Intake Desk</div>
                <div style={{ fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}><CheckCircle size={14} color="#c5a059" /> Partner-Led Mandate</div>
              </div>
              <Link to="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Initiate Confidential Intake
              </Link>
            </div>
          </BorderBeamCard>
        </aside>
      </motion.section>
    </div>
  );
};

export default PracticeDetail;
