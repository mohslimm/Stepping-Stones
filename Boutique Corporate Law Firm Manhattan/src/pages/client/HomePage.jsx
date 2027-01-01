import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ShieldCheck, Scale, Landmark, FileText, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  KineticText,
  LuxuryMarquee,
  NumberTicker,
  BorderBeamCard,
  SpotlightCard,
  ParallaxLayer,
  BackgroundBeams,
  InfiniteMovingCards,
} from '../../components/KineticPrimitives';

const CLIENT_MESSAGES = [
  {
    quote: 'Vanguard & Shield closed our $2.4B cross-border infrastructure acquisition three weeks ahead of schedule with zero regulatory surprises.',
    name: 'Henrik Lindqvist',
    role: 'General Counsel, NordicGrid Holdings',
  },
  {
    quote: 'Their Delaware Chancery litigators turned an existential earnout dispute into a decisive summary judgment in under 90 days.',
    name: 'Claire Beaumont',
    role: 'Managing Partner, Meridian Growth Equity',
  },
  {
    quote: 'Unmatched precision on AI foundation-model licensing and board governance. Direct senior partner access at every hour.',
    name: 'David K. Thorne',
    role: 'Chief Legal Officer, Vertex Compute',
  },
  {
    quote: 'Discreet, surgical, and commercially relentless. They protect enterprise value like few Wall Street firms can.',
    name: 'Sophia Al-Mansoor',
    role: 'Board Chair, Sovereign Horizon Capital',
  },
];

const EASE = [0.16, 1, 0.3, 1];

const PRACTICES = [
  {
    id: 'ma',
    code: '01',
    title: 'Mergers & Acquisitions',
    icon: Landmark,
    shortDesc: 'Cross-border acquisitions, leveraged buyouts, and strategic carve-outs engineered for speed and certainty.',
    scope: 'Buy-side & Sell-side M&A, Joint Ventures, Special Committee Advisory, Antitrust Clearance',
    mandateExample: '$2.4B Cross-Border AI Infrastructure Acquisition — Lead Counsel',
    timeline: '4–12 Weeks Execution',
  },
  {
    id: 'ip',
    code: '02',
    title: 'Intellectual Property & AI',
    icon: ShieldCheck,
    shortDesc: 'Defending foundational patents, proprietary models, and high-value technology licensing agreements.',
    scope: 'Patent Strategy, AI Data & Licensing, Trade Secret Litigation, IP Diligence',
    mandateExample: '$840M Enterprise SaaS Portfolio IP Structuring & Defense',
    timeline: 'Rapid Injunctive Readiness',
  },
  {
    id: 'sec',
    code: '03',
    title: 'Securities & Capital Markets',
    icon: Scale,
    shortDesc: 'Navigating SEC filings, private placements, and institutional fund formation with zero regulatory friction.',
    scope: 'Reg D / 144A Offerings, Institutional Fund Governance, SEC Enforcement Defense',
    mandateExample: '$1.1B Growth Equity Fund Formation & Regulatory Clearance',
    timeline: 'Continuous Compliance SLA',
  },
  {
    id: 'lit',
    code: '04',
    title: 'Commercial Litigation',
    icon: FileText,
    shortDesc: 'Trial-ready advocacy in Delaware Chancery, federal courts, and international arbitration tribunals.',
    scope: 'Shareholder Disputes, Breach of Fiduciary Duty, Cross-Border Arbitration',
    mandateExample: 'Favorable Summary Judgment in $620M Post-Closing Earnout Dispute',
    timeline: '24/7 Rapid Response',
  },
];

const REPRESENTATIVE_MANDATES = [
  { value: '$2.4B', sector: 'AI Infrastructure M&A', role: 'Lead Transaction Counsel', year: '2026' },
  { value: '$1.1B', sector: 'Institutional Fund Formation', role: 'Regulatory & Tax Structuring', year: '2026' },
  { value: '$620M', sector: 'Delaware Chancery Litigation', role: 'Lead Trial Advocacy', year: '2025' },
];

const HomePage = () => {
  const [selectedId, setSelectedId] = useState('ma');
  const activePractice = PRACTICES.find((p) => p.id === selectedId) || PRACTICES[0];

  return (
    <div style={{ backgroundColor: 'var(--bg-void)', color: 'var(--text-primary)' }}>
      {/* Hero Section */}
      <section
        style={{
          position: 'relative',
          minHeight: '82vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '88px 0 72px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {/* Atmospheric Manhattan Architectural Backdrop + Dark Obsidian Scrim + BackgroundBeams */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(125deg, rgba(6, 6, 16, 0.94) 18%, rgba(6, 6, 16, 0.72) 60%, rgba(6, 6, 16, 0.92) 100%), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            pointerEvents: 'none',
          }}
        />
        <BackgroundBeams color="#c5a059" secondaryColor="#38bdf8" opacity={0.55} />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.05,
            pointerEvents: 'none',
            backgroundImage:
              'linear-gradient(rgba(240,237,232,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(240,237,232,0.8) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ParallaxLayer offset={24}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              style={{ maxWidth: '820px' }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  border: '1px solid var(--border-gold)',
                  background: 'rgba(197, 160, 89, 0.08)',
                  marginBottom: '24px',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }} />
                <span className="eyebrow" style={{ fontSize: '0.65rem' }}>
                  Manhattan · Chambers Tier 1 Corporate Counsel
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.6rem, 5.8vw, 4.6rem)',
                  fontWeight: 600,
                  lineHeight: 1.03,
                  marginBottom: '24px',
                  color: 'var(--text-primary)',
                }}
              >
                <KineticText text="Unyielding Advocacy." /> <br />
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 400,
                    background: 'linear-gradient(90deg, #f0ede8 0%, #e8c77a 55%, #c5a059 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Boutique
                </span>{' '}
                Precision.
              </h1>

              <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', maxWidth: '620px', lineHeight: 1.65, marginBottom: '36px', fontWeight: 300 }}>
                Vanguard &amp; Shield advises founders, boards, and institutional sponsors on high-stakes
                mergers, regulatory strategy, and bet-the-company litigation.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <Link to="/contact" className="btn-primary">
                  Schedule Consultation <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/practice-areas" className="btn-secondary">
                  Explore Practice Areas <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Kinetic Credential Marquee */}
      <LuxuryMarquee
        items={[
          'CROSS-BORDER M&A',
          'STRATEGIC LITIGATION',
          'AI & IP GOVERNANCE',
          'NEW YORK · LONDON · ZURICH',
          'SOVEREIGN ADVISORY',
        ]}
        color="rgba(240, 237, 232, 0.78)"
        background="#04040a"
        borderColor="rgba(197, 160, 89, 0.22)"
        accentDot="#c5a059"
      />

      {/* Metrics Strip */}
      <div style={{ backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-subtle)', padding: '32px 0' }}>
        <div
          className="container"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '24px', textAlign: 'center' }}
        >
          {[
            { value: <NumberTicker value={50} prefix="$" suffix="B+" />, label: 'Closed Transaction Volume' },
            { value: 'Tier 1', label: 'Chambers & Partners' },
            { value: <NumberTicker value={98} suffix="%" />, label: 'Client Retention Rate' },
            { value: <NumberTicker value={2} prefix="< " suffix="h" />, label: 'Partner Response SLA' },
          ].map((stat) => (
            <div key={stat.label}>
              <div style={{ fontFamily: 'var(--font-header)', fontSize: '2.1rem', fontWeight: 600, color: 'var(--gold-400)', fontVariantNumeric: 'tabular-nums' }}>
                {stat.value}
              </div>
              <div className="eyebrow" style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Practice Areas & Mandate Inspector */}
      <section style={{ padding: '72px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '40px', maxWidth: '640px' }}>
            <p className="eyebrow" style={{ marginBottom: '10px' }}>Core Disciplines</p>
            <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', marginBottom: '14px' }}>
              Click a practice to inspect{' '}
              <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--gold-500)' }}>mandate scope</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            {PRACTICES.map((area, idx) => {
              const Icon = area.icon;
              const isSelected = area.id === selectedId;
              return (
                <SpotlightCard
                  key={area.id}
                  spotlightColor="rgba(197, 160, 89, 0.16)"
                  style={{
                    borderRadius: '14px',
                    border: isSelected ? '1px solid rgba(197, 160, 89, 0.65)' : '1px solid var(--border-subtle)',
                    background: isSelected ? 'rgba(197, 160, 89, 0.08)' : 'rgba(15, 15, 32, 0.6)',
                    boxShadow: isSelected ? '0 0 32px rgba(197, 160, 89, 0.12)' : 'none',
                  }}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedId(area.id)}
                    aria-pressed={isSelected}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    style={{
                      width: '100%',
                      height: '100%',
                      textAlign: 'left',
                      padding: '28px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          border: '1px solid var(--border-gold)',
                          background: 'rgba(197, 160, 89, 0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon size={18} color="#e8c77a" aria-hidden="true" />
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gold-500)' }}>
                        {area.code}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '10px', color: 'var(--text-primary)' }}>{area.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{area.shortDesc}</p>
                  </motion.button>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Active Mandate Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePractice.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <BorderBeamCard beamColor="#c5a059" background="var(--bg-surface)" borderRadius="16px">
                <div
                  style={{
                    padding: '28px 32px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '24px',
                  }}
                >
                  <div style={{ maxWidth: '680px' }}>
                    <div className="eyebrow" style={{ marginBottom: '8px' }}>
                      Active Mandate // {activePractice.title}
                    </div>
                    <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '8px' }}>
                      {activePractice.mandateExample}
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={15} color="#4ade80" aria-hidden="true" />
                      <span>{activePractice.scope} · <strong style={{ color: 'var(--gold-400)' }}>{activePractice.timeline}</strong></span>
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Link to="/practice-detail" className="btn-secondary">
                      View Practice Dossier
                    </Link>
                    <Link to="/contact" className="btn-primary">
                      Retain Counsel <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </BorderBeamCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Representative Deal Ledger */}
      <section style={{ padding: '64px 0', borderTop: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '36px' }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: '8px' }}>Deal Ledger</p>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
                Representative <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--gold-500)' }}>Mandates</span>
              </h2>
            </div>
            <Link to="/insights" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--gold-400)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              Read Legal Briefs <ArrowUpRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
            {REPRESENTATIVE_MANDATES.map((deal, idx) => (
              <SpotlightCard
                key={deal.sector}
                spotlightColor="rgba(197, 160, 89, 0.16)"
                style={{
                  borderRadius: '14px',
                  border: '1px solid var(--border-subtle)',
                  background: 'rgba(255, 255, 255, 0.02)',
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  style={{ padding: '28px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-header)', fontSize: '2.2rem', fontWeight: 600, color: 'var(--gold-400)', fontVariantNumeric: 'tabular-nums' }}>
                      {deal.value}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {deal.year}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '6px', color: 'var(--text-primary)' }}>{deal.sector}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{deal.role}</p>
                </motion.div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Counsel Endorsements & Executive Messages */}
      <section style={{ padding: '72px 0', borderTop: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.015)' }}>
        <div className="container" style={{ marginBottom: '28px' }}>
          <p className="eyebrow" style={{ marginBottom: '8px' }}>Client &amp; Board Endorsements</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
            Executive <span style={{ fontStyle: 'italic', color: 'var(--gold-500)' }}>Messages</span>
          </h2>
        </div>
        <InfiniteMovingCards
          items={CLIENT_MESSAGES}
          cardBg="rgba(12, 13, 22, 0.9)"
          borderColor="rgba(197, 160, 89, 0.25)"
          textColor="#f5f3ee"
          mutedColor="#94a3b8"
          accentColor="#c5a059"
        />
      </section>

      {/* Executive Consultation CTA */}
      <section style={{ padding: '72px 0', borderTop: '1px solid var(--border-subtle)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '680px' }}>
          <p className="eyebrow" style={{ marginBottom: '12px' }}>Private Consultation</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '18px' }}>
            Ready for <span style={{ fontStyle: 'italic', fontWeight: 400, color: 'var(--gold-500)' }}>Sophisticated</span> Counsel?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '32px', fontWeight: 300 }}>
            Direct partner access for M&amp;A structuring, regulatory defense, and confidential board advisory.
          </p>
          <Link to="/contact" className="btn-primary">
            Request Confidential Briefing <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
