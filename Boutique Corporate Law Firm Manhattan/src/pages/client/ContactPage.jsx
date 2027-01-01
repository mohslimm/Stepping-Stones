import { motion } from 'framer-motion';
import { BackgroundBeams } from '../../components/KineticPrimitives';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Send, CheckCircle2 } from 'lucide-react';

const INPUT_STYLE = {
  padding: '14px 16px',
  border: '1px solid var(--border-subtle)',
  borderRadius: '10px',
  backgroundColor: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  fontSize: '0.92rem',
  width: '100%',
};

const LABEL_STYLE = {
  fontSize: '0.72rem',
  fontFamily: 'var(--font-mono)',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.14em',
  color: 'var(--text-secondary)',
};

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-void)', color: 'var(--text-primary)' }}>
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: -1 }}>
        <BackgroundBeams color="#c5a059" secondaryColor="#38bdf8" opacity={0.38} />
      </div>
      <motion.section style={{ padding: '64px 0 40px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-primary)' }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: '10px' }}>Confidential Intake</p>
          <motion.h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', marginBottom: '12px' }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            Consultation &amp; <span style={{ fontStyle: 'italic', color: 'var(--gold-500)' }}>Intake</span>
          </motion.h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '580px' }}>
            Secure partner communication for M&amp;A, regulatory defense, and strategic corporate mandates.
          </p>
        </div>
      </motion.section>

      <div
        className="container"
        style={{
          padding: '56px 1.5rem 80px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '48px',
          alignItems: 'start',
        }}
      >
        <aside>
          <div style={{ padding: '32px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-gold)', borderRadius: '14px' }}>
            <h3 style={{ marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.3rem' }}>
              <Lock size={18} color="#c5a059" aria-hidden="true" /> Security Notice
            </h3>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: '20px' }}>
              All communications submitted via this intake desk are handled confidentially. Submitting an inquiry does not establish an attorney-client relationship.
            </p>
            <div style={{ padding: '16px', backgroundColor: 'rgba(197, 160, 89, 0.08)', fontSize: '0.82rem', borderLeft: '3px solid var(--gold-500)', color: 'var(--text-primary)' }}>
              <strong>CONFLICT CHECK:</strong> We perform an internal conflict-of-interest review prior to substantive engagement.
            </div>
          </div>

          <div style={{ marginTop: '28px', padding: '24px', border: '1px solid var(--border-subtle)', borderRadius: '14px', backgroundColor: 'var(--bg-primary)' }}>
            <h4 className="eyebrow" style={{ marginBottom: '14px' }}>Global Headquarters</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.9 }}>
              One World Trade Center, Suite 85<br />
              New York, NY 10007<br />
              T: +1 (212) 555-0198<br />
              E: intake@vanguardshield.com
            </p>
          </div>
        </aside>

        <div style={{ padding: '32px', border: '1px solid var(--border-subtle)', borderRadius: '16px', backgroundColor: 'var(--bg-surface)' }}>
          {submitted ? (
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
              <CheckCircle2 size={42} color="#4ade80" style={{ margin: '0 auto 16px' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>Conflict Check Initiated</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.95rem' }}>
                Your confidential matter summary has been logged. A senior partner will respond within 2 business hours.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary">
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form style={{ display: 'flex', flexDirection: 'column', gap: '22px' }} onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="vs-name" style={LABEL_STYLE}>Full Name</label>
                  <input id="vs-name" type="text" required style={INPUT_STYLE} placeholder="Arthur Sterling" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="vs-entity" style={LABEL_STYLE}>Corporate Entity</label>
                  <input id="vs-entity" type="text" required style={INPUT_STYLE} placeholder="Apex Holdings LLC" />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="vs-email" style={LABEL_STYLE}>Business Email</label>
                <input id="vs-email" type="email" required style={INPUT_STYLE} placeholder="a.sterling@apexholdings.com" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="vs-matter" style={LABEL_STYLE}>Nature of Inquiry</label>
                <select id="vs-matter" style={INPUT_STYLE}>
                  <option>Mergers &amp; Acquisitions</option>
                  <option>Intellectual Property Protection</option>
                  <option>Securities &amp; Compliance</option>
                  <option>Commercial Litigation</option>
                  <option>Other / General Corporate</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="vs-desc" style={LABEL_STYLE}>Brief Description of Matter</label>
                <textarea id="vs-desc" required rows="5" style={{ ...INPUT_STYLE, resize: 'vertical' }} placeholder="Please provide high-level details for conflict review..." />
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: '10px' }}>
                <input type="checkbox" required style={{ marginTop: '4px' }} id="disclaimer" />
                <label htmlFor="disclaimer" style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  I acknowledge that submitting this form does not create an attorney-client relationship. I agree to the{' '}
                  <Link to="/about" style={{ textDecoration: 'underline', color: 'var(--gold-400)' }}>Legal Disclaimer</Link> and{' '}
                  <Link to="/about" style={{ textDecoration: 'underline', color: 'var(--gold-400)' }}>Privacy Policy</Link>.
                </label>
              </div>

              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
                Submit Inquiry <Send size={16} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
