import { motion } from 'framer-motion';
import { Award, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackgroundBeams, SpotlightCard, KineticText } from '../../components/KineticPrimitives';

const EASE = [0.16, 1, 0.3, 1];

const AboutPage = () => {
  const rankings = [
    { title: 'Chambers & Partners', rank: 'Tier 1 — Corporate & M&A', year: '2026' },
    { title: 'Legal 500', rank: 'Leading Firm — Financial Services', year: '2025' },
    { title: 'Super Lawyers', rank: 'Top 100 Manhattan Counsel', year: '2026' },
  ];

  const partners = [
    { name: 'Arthur Sterling', role: 'Managing Partner, M&A', school: 'Harvard Law School', focus: 'Transnational Buyouts & Boards' },
    { name: 'Elena Vance', role: 'Head of IP & AI Governance', school: 'Stanford Law School', focus: 'Disruptive IP & Model Licensing' },
    { name: 'Julian Rhodes', role: 'Securities & Trial Counsel', school: 'Yale Law School', focus: 'SEC & Delaware Chancery' },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-void)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{ position: 'relative', padding: '72px 0 56px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-primary)' }}
      >
        <BackgroundBeams color="#c5a059" secondaryColor="#38bdf8" opacity={0.4} />
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '840px' }}>
          <p className="eyebrow" style={{ marginBottom: '12px' }}>The Firm</p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '20px' }}>
            <KineticText text="Precision. Integrity. Impact." />
          </h1>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
            Founded in 1998, Vanguard &amp; Shield provides partner-led counsel to the architects of global commerce. We maintain a deliberate boutique footprint so every mandate receives senior partner execution.
          </p>
        </div>
      </motion.section>

      <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {rankings.map((r) => (
              <SpotlightCard
                key={r.title}
                spotlightColor="rgba(197, 160, 89, 0.16)"
                style={{ borderRadius: '14px', border: '1px solid var(--border-gold)', background: 'var(--bg-surface)' }}
              >
                <div style={{ padding: '32px', textAlign: 'center' }}>
                  <Award size={28} color="#c5a059" style={{ margin: '0 auto 14px' }} />
                  <h4 style={{ fontSize: '1.15rem', marginBottom: '8px', color: 'var(--text-primary)' }}>{r.title}</h4>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--gold-400)' }}>{r.rank}</p>
                  <p style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{r.year}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 0 88px' }}>
        <div className="container">
          <div style={{ marginBottom: '40px' }}>
            <p className="eyebrow" style={{ marginBottom: '8px' }}>Senior Partners</p>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)' }}>Our Leadership</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {partners.map((p) => (
              <SpotlightCard
                key={p.name}
                spotlightColor="rgba(197, 160, 89, 0.15)"
                style={{ borderRadius: '16px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
              >
                <div style={{ height: '180px', background: 'linear-gradient(135deg, rgba(197,160,89,0.12), rgba(6,6,16,0.95))', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
                  <Users size={48} color="#c5a059" style={{ opacity: 0.45 }} />
                </div>
                <div style={{ padding: '26px' }}>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '4px', color: 'var(--text-primary)' }}>{p.name}</h3>
                  <div style={{ color: 'var(--gold-400)', fontSize: '0.76rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '18px' }}>
                    {p.role}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '22px', lineHeight: 1.7 }}>
                    <div><strong style={{ color: 'var(--text-primary)' }}>Education:</strong> {p.school}</div>
                    <div><strong style={{ color: 'var(--text-primary)' }}>Focus:</strong> {p.focus}</div>
                  </div>
                  <Link to="/contact" className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                    Request Partner Briefing <ArrowUpRight size={15} />
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
