import { motion } from 'framer-motion';
import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Bed, Bath, Square } from 'lucide-react';
import {
  SpotlightCard,
  KineticText,
  NumberTicker,
  LuxuryMarquee,
  ParallaxLayer,
  BackgroundBeams,
  InfiniteMovingCards,
} from '../components/KineticPrimitives';
import './Home.css';

const staggerList = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <motion.section className="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="hero-video"
          poster="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        >
          {/* Replace with actual video URL if available. Using an image poster for the prototype. */}
        </video>
        <div className="hero-overlay"></div>
        <BackgroundBeams color="#c26d3a" secondaryColor="#f5efe6" opacity={0.4} />
        <div className="hero-content container">
          <motion.h1 className="hero-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}><KineticText text="Elevate Your Altitude" /></motion.h1>
          <p className="hero-subtitle">Boutique luxury real estate curation in Aspen, Colorado.</p>
          
          <div className="search-bar">
            <div className="search-input-wrapper">
              <MapPin className="search-icon" size={20} />
              <input type="text" placeholder="Discover Aspen (e.g. Red Mountain, Snowmass)..." />
            </div>
            <Link to="/discovery" className="btn-primary search-btn">
              <Search size={18} /> Search
            </Link>
          </div>
        </div>
      </motion.section>

      <LuxuryMarquee
        items={[
          'RED MOUNTAIN',
          'SNOWMASS VILLAGE',
          'SKI-IN / SKI-OUT',
          'ASPEN CORE',
          'PRIVATE AVIATION',
        ]}
        color="rgba(255, 255, 255, 0.86)"
        background="#141210"
        borderColor="rgba(194, 109, 58, 0.32)"
        accentDot="#c26d3a"
      />

      {/* Signature Listings */}
      <motion.section className="signature-listings container" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="section-header">
          <h2>Signature Listings</h2>
          <Link to="/discovery" className="view-all-link">View Portfolio <ArrowRight size={18} /></Link>
        </div>

        <motion.div
          className="listing-grid"
          variants={staggerList}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
        >
          {/* Listing Card 1 */}
          <motion.div variants={cardReveal}>
            <SpotlightCard spotlightColor="rgba(194, 109, 58, 0.18)" style={{ borderRadius: '12px', height: '100%' }}>
              <Link to="/property/red-mountain" className="card listing-card">
                <div className="listing-image-wrapper">
                  <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Red Mountain Peak Estate" className="listing-image" />
                  <div className="listing-badge">Exclusive</div>
                </div>
                <div className="listing-details">
                  <h3>Red Mountain Peak Estate</h3>
                  <p className="listing-location">Red Mountain, Aspen</p>
                  <div className="listing-price">$32,500,000</div>
                  <div className="listing-specs">
                    <span><Bed size={16}/> 6 Beds</span>
                    <span><Bath size={16}/> 8 Baths</span>
                    <span><Square size={16}/> 12,400 sqft</span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Listing Card 2 */}
          <motion.div variants={cardReveal}>
            <SpotlightCard spotlightColor="rgba(194, 109, 58, 0.18)" style={{ borderRadius: '12px', height: '100%' }}>
              <Link to="/property/snowmass" className="card listing-card">
                <div className="listing-image-wrapper">
                  <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Snowmass Ski-in Estate" className="listing-image" />
                </div>
                <div className="listing-details">
                  <h3>Snowmass Ski-in Estate</h3>
                  <p className="listing-location">Snowmass Village</p>
                  <div className="listing-price">$18,900,000</div>
                  <div className="listing-specs">
                    <span><Bed size={16}/> 5 Beds</span>
                    <span><Bath size={16}/> 6 Baths</span>
                    <span><Square size={16}/> 8,200 sqft</span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>

          {/* Listing Card 3 */}
          <motion.div variants={cardReveal}>
            <SpotlightCard spotlightColor="rgba(194, 109, 58, 0.18)" style={{ borderRadius: '12px', height: '100%' }}>
              <Link to="/property/downtown" className="card listing-card">
                <div className="listing-image-wrapper">
                  <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80" alt="Downtown Aspen Penthouse" className="listing-image" />
                </div>
                <div className="listing-details">
                  <h3>Downtown Aspen Penthouse</h3>
                  <p className="listing-location">Downtown Aspen</p>
                  <div className="listing-price">$14,250,000</div>
                  <div className="listing-specs">
                    <span><Bed size={16}/> 4 Beds</span>
                    <span><Bath size={16}/> 4.5 Baths</span>
                    <span><Square size={16}/> 4,500 sqft</span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Philosophy Section */}
      <motion.section className="philosophy bg-white" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container overflow-hidden">
          <div className="philosophy-grid">
            <div className="philosophy-content">
              <h2>The Altitude Philosophy</h2>
              <p>We believe that luxury is not just a price point, but an experience. Our curated portfolio represents the pinnacle of Aspen real estate, offering discerning clients access to the most exclusive properties in the Roaring Fork Valley.</p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '1.25rem',
                  margin: '1.75rem 0 2rem',
                  padding: '1.25rem 0',
                  borderTop: '1px solid rgba(20, 18, 16, 0.12)',
                  borderBottom: '1px solid rgba(20, 18, 16, 0.12)',
                }}
              >
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#c26d3a', lineHeight: 1.1 }}>
                    <NumberTicker value={2.4} prefix="$" suffix="B+" decimals={1} />
                  </div>
                  <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#141210', opacity: 0.7, marginTop: '0.35rem' }}>
                    Alpine Volume
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#c26d3a', lineHeight: 1.1 }}>
                    <NumberTicker value={38} />
                  </div>
                  <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#141210', opacity: 0.7, marginTop: '0.35rem' }}>
                    Private Estates
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#c26d3a', lineHeight: 1.1 }}>
                    <NumberTicker value={18} suffix=" yrs" />
                  </div>
                  <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#141210', opacity: 0.7, marginTop: '0.35rem' }}>
                    Valley Heritage
                  </div>
                </div>
              </div>
              <Link to="/about" className="btn-secondary">Meet Our Team</Link>
            </div>
            <ParallaxLayer offset={24}>
              <div className="philosophy-image-wrapper">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" alt="Aspen mountains" className="philosophy-image" />
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </motion.section>

      {/* Homeowner & Buyer Messages */}
      <section style={{ padding: '5rem 0', background: '#141210' }}>
        <div className="container" style={{ marginBottom: '2.25rem', textAlign: 'center' }}>
          <span
            style={{
              display: 'block',
              fontSize: '0.75rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#c26d3a',
              fontWeight: 600,
              marginBottom: '0.75rem',
            }}
          >
            Roaring Fork Valley
          </span>
          <h2 style={{ fontSize: '2.25rem', color: '#f5efe6', margin: 0 }}>
            Homeowner &amp; Buyer Messages
          </h2>
        </div>
        <InfiniteMovingCards
          items={[
            {
              quote: 'They unlocked an off-market Red Mountain compound before a single photograph ever reached the MLS. Their discretion and architectural fluency are rare.',
              name: 'Julian Vance',
              role: 'Red Mountain Homeowner · San Francisco',
            },
            {
              quote: 'Finding true ski-in, ski-out acreage in Snowmass with unobstructed Continental Divide views took patience—their team knew every parcel by heart.',
              name: 'Claire Beaumont',
              role: 'Snowmass Village Buyer · Chicago',
            },
            {
              quote: 'From private aviation coordination at ASE to closing our downtown penthouse in twenty-one days, every step felt calm, transparent, and deeply considered.',
              name: 'David & Nora Lindqvist',
              role: 'Aspen Core Collectors · Stockholm',
            },
            {
              quote: 'Their relationships with local builders, water-rights counsel, and land stewards saved us months of due diligence on our Castle Creek estate.',
              name: 'Arthur Pendelton',
              role: 'Castle Creek Seller · Dallas',
            },
          ]}
          cardBg="#1c1815"
          borderColor="rgba(194, 109, 58, 0.35)"
          textColor="#f5efe6"
          mutedColor="#d6ccc2"
          accentColor="#c26d3a"
        />
      </section>
    </div>
  );
};

export default Home;
