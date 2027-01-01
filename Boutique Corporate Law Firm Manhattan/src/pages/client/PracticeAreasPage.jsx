import { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark, ShieldCheck, Scale, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackgroundBeams, SpotlightCard, BorderBeamCard, KineticText } from '../../components/KineticPrimitives';

const EASE = [0.16, 1, 0.3, 1];

const PracticeAreasPage = () => {
  const [activeTab, setActiveTab] = useState('M&A');

  const tabs = [
    { id: 'M&A', title: 'Mergers & Acquisitions', icon: Landmark },
    { id: 'IP', title: 'Intellectual Property', icon: ShieldCheck },
    { id: 'Securities', title: 'Securities & Capital Markets', icon: Scale },
    { id: 'Litigation', title: 'Commercial Litigation', icon: FileText },
  ];

  const content = {
    'M&A': {
      title: 'Strategic Mergers & Acquisitions',
      desc: 'We represent public and private corporations, sovereign sponsors, and boards of directors in cross-border acquisitions, carve-outs, and leveraged buyouts engineered for certainty.',
      features: ['Cross-Border Transactions', 'Leveraged Buyouts', 'Strategic Divestitures', 'Takeover Defense'],
      mandate: '$2.4B Cross-Border AI Infrastructure Acquisition',
    },
    'IP': {
      title: 'Intellectual Property & AI Governance',
      desc: 'Protecting foundational patents, proprietary models, and mission-critical licensing structures across global technology and life-sciences markets.',
      features: ['Patent Portfolio Strategy', 'Trade Secret Protection', 'AI & Model Licensing', 'Global IP Diligence'],
      mandate: '$840M Enterprise SaaS IP Structuring & Defense',
    },
    'Securities': {
      title: 'Securities & Capital Markets',
      desc: 'Navigating SEC filings, private placements, and institutional fund formation with disciplined regulatory foresight and zero execution friction.',
      features: ['Reg D / 144A Offerings', 'Debt & Equity Financing', 'SEC Enforcement Defense', 'Fund Governance'],
      mandate: '$1.1B Growth Equity Fund Formation & Clearance',
    },
    'Litigation': {
      title: 'Complex Commercial Litigation',
      desc: 'Trial-ready advocacy in Delaware Chancery, federal courts, and international arbitration tribunals when enterprise value is on the line.',
      features: ['Shareholder Disputes', 'Post-Closing Earnouts', 'Antitrust Defense', 'Board Investigations'],
      mandate: 'Summary Judgment in $620M Earnout Dispute',
    },
  };

  const active = content[activeTab];

  return (
    <div style={{ backgroundColor: 'var(--bg-void)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{ position: 'relative', padding: '72px 0 56px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-primary)' }}
      >
        <BackgroundBeams color="#c5a059" secondaryColor="#38bdf8" opacity={0.4} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <p className="eyebrow" style={{ marginBottom: '12px' }}>Core Disciplines</p>
          <h1 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', marginBottom: '14px' }}>
            <KineticText text="Practice Areas" />
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.05rem' }}>
            Tailored legal precision for founders, institutional sponsors, and global boards.
          </p>
        </div>
      </motion.section>

      <div className="container" style={{ padding: '56px 1.5rem 88px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px', marginBottom: '48px' }}>
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '20px 18px',
                  borderRadius: '12px',
                  backgroundColor: isSelected ? 'rgba(197, 160, 89, 0.12)' : 'var(--bg-surface)',
                  border: isSelected ? '1px solid var(--gold-500)' : '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  color: isSelected ? 'var(--gold-400)' : 'var(--text-secondary)',
                  transition: 'all 0.25s ease',
                }}
              >
                <tab.icon size={22} />
                <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                  {tab.id}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '40px', alignItems: 'center' }}>
          <BorderBeamCard beamColor="#c5a059" background="#0d0e17" borderRadius="16px">
            <div style={{ padding: '36px' }}>
              <p className="eyebrow" style={{ marginBottom: '10px' }}>Active Discipline</p>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginBottom: '18px', color: 'var(--text-primary)' }}>
                {active.title}
              </h2>
              <p style={{ fontSize: '0.98rem', marginBottom: '28px', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                {active.desc}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '28px' }}>
                {active.features.map((f) => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={15} color="#c5a059" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: '14px 16px', borderRadius: '10px', background: 'rgba(197, 160, 89, 0.08)', borderLeft: '3px solid var(--gold-500)', marginBottom: '26px', fontSize: '0.86rem', color: 'var(--gold-400)' }}>
                <strong>Representative Mandate:</strong> {active.mandate}
              </div>
              <Link to="/practice-detail" className="btn-primary">
                Detailed Briefing <ArrowRight size={16} />
              </Link>
            </div>
          </BorderBeamCard>

          <SpotlightCard spotlightColor="rgba(197, 160, 89, 0.18)" style={{ borderRadius: '16px', border: '1px solid var(--border-gold)' }}>
            <div
              style={{
                height: '420px',
                backgroundImage: 'linear-gradient(to top, rgba(6,6,16,0.85), rgba(6,6,16,0.2)), url("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '28px',
              }}
            >
              <div>
                <div className="eyebrow" style={{ marginBottom: '6px' }}>Manhattan · Chambers Tier 1</div>
                <div style={{ fontFamily: 'var(--font-header)', fontSize: '1.4rem', color: 'var(--text-primary)' }}>
                  Partner-Led Execution
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
};

export default PracticeAreasPage;
