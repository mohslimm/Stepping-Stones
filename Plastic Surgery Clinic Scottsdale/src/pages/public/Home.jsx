import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import {
  KineticText,
  LuxuryMarquee,
  NumberTicker,
  SpotlightCard,
  BorderBeamCard,
  ParallaxLayer,
} from '../../components/KineticPrimitives';
import './Home.css';

const proceduresGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const procedureCardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Home() {
  const featuredProcedures = [
    {
      id: "deep-plane-facelift",
      name: "Signature Deep-Plane Facelift",
      description: "Comprehensive facial rejuvenation designed for natural, enduring results.",
      image: "/images/home_facelift_1771894311782.png"
    },
    {
      id: "rhinoplasty",
      name: "Precision Rhinoplasty",
      description: "Structural refinement utilizing advanced preservation techniques.",
      image: "/images/home_rhinoplasty_1771894326714.png"
    },
    {
      id: "breast-augmentation",
      name: "Bespoke Breast Augmentation",
      description: "Tailored implants with a focus on proportion and sophisticated aesthetic.",
      image: "/images/home_breast_aug_1771894341156.png"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section className="hero-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="hero-bg">
          <ParallaxLayer offset={40} style={{ width: '100%', height: '100%' }}>
            <img 
              src="/images/home_hero_arch_1771894358669.png" 
              alt="Desert Sculpt Clinic Architecture" 
              className="hero-image"
            />
          </ParallaxLayer>
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content">
          <h1 className="hero-title">
            <KineticText text="Redefining Aesthetic" />
            <br />
            <KineticText text="Architecture." delay={0.18} />
          </h1>
          <p className="hero-subtitle">Experience the pinnacle of surgical precision and artistic vision in the heart of Scottsdale.</p>
          <div className="hero-actions">
            <Link className="btn-primary" to="/contact">Request Consultation</Link>
            <Link className="btn-outline-light" to="/discovery">Explore Procedures</Link>
          </div>
        </div>
      </motion.section>

      <LuxuryMarquee
        items={[
          'PARADISE VALLEY',
          'SCOTTSDALE',
          'FACIAL ARCHITECTURE',
          'BOARD-CERTIFIED',
          'PRIVATE RECOVERY',
        ]}
        color="#faf7f2"
        background="#12100e"
        borderColor="rgba(212, 163, 115, 0.35)"
        accentDot="#d4a373"
      />

      {/* Philosophy Section */}
      <motion.section className="philosophy-section section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container philosophy-container">
          <div className="philosophy-text">
            <h2 className="section-title">Sophisticated Minimalism.</h2>
            <p className="section-body">
              At Desert Sculpt, we believe plastic surgery is a pursuit of essential balance. 
              Our approach marries advanced surgical techniques with an artistic understanding 
              of proportion to deliver results that are quietly transformative and undeniably elegant.
            </p>
            <Link to="/about" className="link-with-icon">
              Read Our Philosophy <ArrowRight size={16} />
            </Link>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '1.5rem',
                marginTop: '2.5rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid rgba(18, 16, 14, 0.14)',
              }}
            >
              <div>
                <div style={{ fontSize: '1.85rem', fontWeight: 500, color: '#12100e' }}>
                  <NumberTicker value={22} suffix="+" />
                </div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7, marginTop: '0.25rem' }}>
                  Years Surgical Mastery
                </div>
              </div>
              <div>
                <div style={{ fontSize: '1.85rem', fontWeight: 500, color: '#d4a373' }}>
                  <NumberTicker value={4800} suffix="+" />
                </div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7, marginTop: '0.25rem' }}>
                  Procedures Performed
                </div>
              </div>
              <div>
                <div style={{ fontSize: '1.85rem', fontWeight: 500, color: '#12100e' }}>
                  <NumberTicker value={99.6} decimals={1} suffix="%" />
                </div>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7, marginTop: '0.25rem' }}>
                  Patient Satisfaction
                </div>
              </div>
            </div>
          </div>
          <div className="philosophy-image-container">
            <img 
              src="/images/home_clinic_detail_1771894374452.png" 
              alt="Clinic Interior Details" 
              className="philosophy-image"
            />
          </div>
        </div>
      </motion.section>

      {/* Featured Procedures */}
      <motion.section className="featured-section section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container">
          <div className="featured-header">
            <h2 className="section-title">Signature Procedures.</h2>
            <Link to="/discovery" className="link-with-icon">
              View All Procedures <ArrowRight size={16} />
            </Link>
          </div>
          <motion.div
            className="featured-grid"
            variants={proceduresGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {featuredProcedures.map((proc, idx) => {
              const cardInner = (
                <SpotlightCard
                  spotlightColor="rgba(212, 163, 115, 0.18)"
                  style={{ height: '100%' }}
                >
                  <Link to={`/procedure/${proc.id}`} className="procedure-card" style={{ height: '100%' }}>
                    <div className="procedure-img-wrapper">
                      <img src={proc.image} alt={proc.name} className="procedure-img" />
                    </div>
                    <div className="procedure-card-content">
                      <h3 className="procedure-card-title">{proc.name}</h3>
                      <p className="procedure-card-desc">{proc.description}</p>
                      <span className="procedure-card-cta">
                        Explore Procedure <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              );

              return (
                <motion.div
                  key={proc.id}
                  variants={procedureCardVariants}
                  transition={{ duration: 0.3 }}
                >
                  {idx === 0 ? (
                    <BorderBeamCard
                      beamColor="#d4a373"
                      background="#faf7f2"
                      borderRadius="4px"
                      style={{ height: '100%' }}
                    >
                      {cardInner}
                    </BorderBeamCard>
                  ) : (
                    cardInner
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonial / Trust */}
      <motion.section className="trust-section section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container trust-container">
          <Star className="trust-icon" size={32} />
          <h2 className="trust-quote">"The experience from walk-in to recovery was nothing short of exceptional. A true mastery of the craft."</h2>
          <p className="trust-author">— S.R., Deep-Plane Facelift Patient</p>
        </div>
      </motion.section>

      {/* Sticky Action Button */}
      <Link to="/contact" className="sticky-action-btn">
        Begin Your Journey
      </Link>
    </div>
  );
}
