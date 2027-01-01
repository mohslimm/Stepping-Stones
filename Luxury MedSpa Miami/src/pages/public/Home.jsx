import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Star } from 'lucide-react';
import {
  KineticText,
  LuxuryMarquee,
  NumberTicker,
  SpotlightCard,
  ParallaxLayer,
  BackgroundBeams,
  InfiniteMovingCards,
} from '../../components/KineticPrimitives';
import './Home.css';

const treatmentsGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const treatmentCardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* Cinematic Hero Section */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-background">
          <ParallaxLayer offset={40} style={{ width: '100%', height: '100%' }}>
            <div
              className="hero-image"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")', height: '100%' }}
            ></div>
          </ParallaxLayer>
          <div className="hero-overlay"></div>
          <BackgroundBeams color="#c08476" secondaryColor="#0f4c5c" opacity={0.4} />
        </div>
        
        <div className="container hero-content">
          <motion.span
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Brickell, Miami • Regenerative MedSpa
          </motion.span>
          <h1 className="hero-title">
            <KineticText text="Refined Aesthetics," />
            <br />
            <KineticText text="Quiet Luxury." delay={0.18} />
          </h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            Experience Miami's premier destination for advanced skin science and facial balancing.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/contact" className="btn-primary hover-lift" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} />
              Book Consultation
            </Link>
            <Link to="/treatments" className="btn-secondary" style={{ color: '#fdfaf7', borderColor: 'rgba(253, 250, 247, 0.85)' }}>
              View Treatments
            </Link>
          </motion.div>
        </div>

        {/* Floating Booking Widget */}
        <motion.div
          className="floating-booking-widget glass-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="widget-info">
            <span className="widget-label">Next Available:</span>
            <span className="widget-date">Tomorrow, 10:00 AM</span>
          </div>
          <Link to="/contact" className="widget-btn">
            Secure Time <ChevronRight size={16} />
          </Link>
        </motion.div>
      </motion.section>

      <LuxuryMarquee
        items={[
          'BRICKELL BAY',
          'DESIGN DISTRICT',
          'LONGEVITY PROTOCOLS',
          'CELLULAR AESTHETICS',
          'PRIVATE SUITES',
        ]}
        color="#fdfaf7"
        background="#0f4c5c"
        borderColor="rgba(192, 132, 118, 0.35)"
        accentDot="#c08476"
      />

      {/* Signature Treatments Section */}
      <motion.section
        className="signature-treatments container section-spacing"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-header">
          <div>
            <h2 className="section-title">Signature Treatments</h2>
            <p className="section-subtitle">Curated protocols for exceptional results.</p>
          </div>
          <Link to="/treatments" className="view-all-link">
            Explore All <ChevronRight size={16} />
          </Link>
        </div>

        <motion.div
          className="treatments-grid"
          variants={treatmentsGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
        >
          {/* Treatment Card 1 */}
          <motion.div variants={treatmentCardVariants}>
            <SpotlightCard
              spotlightColor="rgba(192, 132, 118, 0.18)"
              className="treatment-card"
              style={{ height: '100%' }}
            >
              <div className="card-image" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")' }}></div>
              <div className="card-content">
                <span className="treatment-category">Advanced RF</span>
                <h3>Morpheus8</h3>
                <p>Deep tissue remodeling for unmatched skin tightening and contouring.</p>
                <Link to="/treatments/morpheus8" className="card-link">
                  Learn More <ChevronRight size={16} />
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Treatment Card 2 */}
          <motion.div variants={treatmentCardVariants}>
            <SpotlightCard
              spotlightColor="rgba(192, 132, 118, 0.18)"
              className="treatment-card"
              style={{ height: '100%' }}
            >
              <div className="card-image" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")' }}></div>
              <div className="card-content">
                <span className="treatment-category">Injectables</span>
                <h3>Facial Balancing</h3>
                <p>Strategic filler placement to restore harmony and youthfulness.</p>
                <Link to="/treatments/facial-balancing" className="card-link">
                  Learn More <ChevronRight size={16} />
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Treatment Card 3 */}
          <motion.div variants={treatmentCardVariants}>
            <SpotlightCard
              spotlightColor="rgba(192, 132, 118, 0.18)"
              className="treatment-card"
              style={{ height: '100%' }}
            >
              <div className="card-image" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")' }}></div>
              <div className="card-content">
                <span className="treatment-category">Laser Therapy</span>
                <h3>BBL Hero</h3>
                <p>BroadBand Light therapy to obliterate pigmentation and redness.</p>
                <Link to="/treatments/bbl-hero" className="card-link">
                  Learn More <ChevronRight size={16} />
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Trust Mini-Section */}
      <motion.section
        className="trust-banner glass-panel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container trust-container">
          <div className="trust-item">
            <Star size={24} className="text-accent" />
            <span><NumberTicker value={14} suffix="+" /> Years Clinical Excellence</span>
          </div>
          <div className="trust-item">
            <Star size={24} className="text-accent" />
            <span><NumberTicker value={99.2} decimals={1} suffix="%" /> Patient Satisfaction</span>
          </div>
          <div className="trust-item">
            <Star size={24} className="text-accent" />
            <span>Over <NumberTicker value={10000} suffix="+" /> Lives Transformed</span>
          </div>
        </div>
      </motion.section>

      {/* Member & Guest Messages Section */}
      <section className="section-spacing" style={{ paddingTop: '3.5rem', paddingBottom: '4rem' }}>
        <div className="container" style={{ marginBottom: '2rem' }}>
          <span
            style={{
              display: 'block',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#c08476',
              fontWeight: 600,
              marginBottom: '0.5rem',
            }}
          >
            Brickell Sanctuary Notes
          </span>
          <h2 className="section-title" style={{ margin: 0 }}>
            Member &amp; Guest Messages
          </h2>
        </div>
        <InfiniteMovingCards
          items={[
            {
              quote: "Facial balancing here feels effortless—friends keep asking if I just returned from a month on the Mediterranean.",
              name: "Camila R.",
              role: "Founding Sanctuary Member, Brickell Key",
            },
            {
              quote: "Combining Morpheus8 with our regenerative peptide infusions gives skin a quiet, lit-from-within resilience.",
              name: "Elena Morales, APRN",
              role: "Clinical Aesthetics Director, Miami",
            },
            {
              quote: "The private suites, warm hospitality, and zero-rush protocols make every visit feel like a restorative retreat.",
              name: "Sofia V.",
              role: "BBL Hero & Longevity Guest, Coral Gables",
            },
            {
              quote: "Precision artistry paired with evidence-led skin science—the finest regenerative medspa experience in South Florida.",
              name: "Marcus D.",
              role: "Private Aesthetics Client, Fisher Island",
            },
          ]}
          cardBg="#0f4c5c"
          borderColor="rgba(192, 132, 118, 0.4)"
          textColor="#fdfaf7"
          mutedColor="#cbd5e1"
          accentColor="#e2ada0"
        />
      </section>
    </div>
  );
};

export default Home;
