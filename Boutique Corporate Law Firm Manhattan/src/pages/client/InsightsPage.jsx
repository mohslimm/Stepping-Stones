import { motion } from 'framer-motion';
import { Calendar, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackgroundBeams, SpotlightCard, KineticText } from '../../components/KineticPrimitives';

const EASE = [0.16, 1, 0.3, 1];

const InsightsPage = () => {
  const articles = [
    {
      type: 'LEGAL BRIEF',
      title: 'AI in the Boardroom: Navigating Fiduciary Duties in the Age of LLMs',
      date: 'Feb 12, 2026',
      excerpt: 'As corporations integrate foundation models into core decision-making, boards must recognize the shifting landscape of fiduciary oversight and IP liability.',
    },
    {
      type: 'MARKET UPDATE',
      title: '2026 Regulatory Forecast: SEC Cross-Border Disclosure Mandates',
      date: 'Jan 28, 2026',
      excerpt: 'A comprehensive deep-dive into the upcoming regulatory shifts affecting institutional fund formation, private credit, and IPO timelines.',
    },
    {
      type: 'WHITE PAPER',
      title: 'The Resilience of Cross-Border M&A Amidst Geopolitical Volatility',
      date: 'Jan 15, 2026',
      excerpt: 'How boutique deal teams navigate CFIUS and European antitrust reviews to deliver certainty of closing for sovereign and private equity sponsors.',
    },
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
        <div className="container" style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: '10px' }}>Editorial &amp; Briefings</p>
            <h1 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', marginBottom: '12px' }}>
              <KineticText text="Insights" />
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '560px' }}>
              Thought leadership at the intersection of corporate law, AI governance, and global capital markets.
            </p>
          </div>
          <Link to="/contact" className="btn-secondary">
            Subscribe to Briefings
          </Link>
        </div>
      </motion.section>

      <div className="container" style={{ padding: '56px 1.5rem 88px', display: 'grid', gridTemplateColumns: 'minmax(0, 1.9fr) minmax(280px, 1fr)', gap: '40px', alignItems: 'start', position: 'relative', zIndex: 2 }}>
        <div style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h2 className="eyebrow">Latest Editorial</h2>
          {articles.map((art, idx) => (
            <SpotlightCard
              key={idx}
              spotlightColor="rgba(197, 160, 89, 0.14)"
              style={{ borderRadius: '14px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}
            >
              <article style={{ padding: '28px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--gold-400)', letterSpacing: '0.12em' }}>{art.type}</span>
                  <span style={{ color: 'var(--text-muted)' }}>|</span>
                  <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Calendar size={12} /> {art.date}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '14px', lineHeight: 1.3, color: 'var(--text-primary)' }}>{art.title}</h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.7 }}>{art.excerpt}</p>
                <Link to="/practice-detail" style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--gold-400)', display: 'inline-flex', alignItems: 'center', gap: '8px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Read Briefing <ArrowRight size={15} />
                </Link>
              </article>
            </SpotlightCard>
          ))}
        </div>

        <aside style={{ position: 'sticky', top: '96px' }}>
          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '32px', border: '1px solid var(--border-gold)', borderRadius: '16px' }}>
            <h4 className="eyebrow" style={{ marginBottom: '26px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <TrendingUp size={16} color="#c5a059" /> Market Indicators
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Global M&amp;A Volume (YoY)</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#4ade80' }}>+14.2%</div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Cross-Border AI Deal Flow</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold-400)' }}>+28.6%</div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Delaware Chancery Velocity</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>Elevated</div>
              </div>
            </div>
            <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Data provided for informational purposes only. Consult with Vanguard &amp; Shield counsel prior to strategic transactions.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default InsightsPage;
