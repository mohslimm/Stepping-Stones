import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Car } from 'lucide-react';
import { fleetData } from '../../data/fleet';
import {
  KineticText,
  LuxuryMarquee,
  NumberTicker,
  SpotlightCard,
  BorderBeamCard,
  ParallaxLayer,
} from '../../components/KineticPrimitives';
import './Home.css';

const fleetGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const fleetCardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const Home = () => {
  const [date, setDate] = useState('');
  const [carType, setCarType] = useState('hypercar');

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section className="hero-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="video-overlay"></div>
        <div className="hero-background"></div>
        
        <div className="hero-content">
          <ParallaxLayer offset={24}>
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <KineticText text="CONQUER THE" /> <br/><span className="neon-text">DESERT</span>
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              Unleash the ultimate driving experience in Dubai.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/fleet" className="btn-primary">
                Explore The Fleet <ChevronRight size={18} />
              </Link>
            </motion.div>
          </ParallaxLayer>
        </div>

        {/* Floating Reservation Bar */}
        <motion.div
          className="reservation-bar glass-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="reservation-input">
            <label><Calendar size={16} /> Pickup Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="reservation-divider"></div>
          <div className="reservation-input">
            <label><Car size={16} /> Vehicle Type</label>
            <select value={carType} onChange={(e) => setCarType(e.target.value)}>
              <option value="hypercar">Hypercar</option>
              <option value="suv">Luxury SUV</option>
              <option value="convertible">Convertible</option>
            </select>
          </div>
          <Link to="/fleet" className="btn-primary reserve-btn">Reserve Your Drive</Link>
        </motion.div>
      </motion.section>

      {/* Dubai Concierge Marquee */}
      <LuxuryMarquee
        items={[
          'DUBAI MARINA',
          'DIFC CONCIERGE',
          'PALM JUMEIRAH',
          '24/7 CHAUFFEUR',
          'TRACK-SPEC FLEET',
        ]}
        color="rgba(255, 255, 255, 0.85)"
        background="#09090b"
        borderColor="rgba(220, 38, 38, 0.35)"
        accentDot="#dc2626"
      />

      {/* Performance Telemetry Metrics */}
      <div style={{ background: '#09090b', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', padding: '2.5rem 1.5rem' }}>
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '2rem',
            textAlign: 'center',
          }}
        >
          {[
            { value: <NumberTicker value={45} suffix="+" />, label: 'Bespoke Hypercars' },
            { value: <NumberTicker value={15} suffix=" min" />, label: 'DIFC Delivery SLA' },
            { value: <NumberTicker value={850} suffix="+ HP" />, label: 'Peak Fleet Output' },
            { value: <NumberTicker value={24} suffix="/7" />, label: 'Concierge Dispatch' },
          ].map((metric) => (
            <div key={metric.label}>
              <div style={{ fontSize: '2.25rem', fontWeight: 700, color: '#dc2626', letterSpacing: '0.04em' }}>
                {metric.value}
              </div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginTop: '0.35rem' }}>
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Elite Fleet Section */}
      <section className="elite-fleet-section display-section">
        <motion.div
          className="section-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="neon-text">THE ELITE FLEET</h2>
          <p className="section-subtitle">Curated for those who demand absolute perfection.</p>
        </motion.div>
        
        <motion.div
          className="fleet-grid"
          variants={fleetGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {fleetData.slice(0, 3).map((car, idx) => {
            const cardInner = (
              <motion.div
                className="car-card aerodynamic-card"
                variants={fleetCardVariants}
                style={{
                  ...(car.bg ? { background: car.bg } : {}),
                  height: '100%',
                  border: 'none',
                }}
              >
                <div 
                  className={`car-image ${car.imageClass}`}
                  style={car.image ? { backgroundImage: `url('${car.image}')` } : {}}
                ></div>
                <div className="car-info">
                  <h3>{car.name}</h3>
                  <p className="car-specs">{car.specs}</p>
                  <div className="car-price">
                    <span className="price-value">{car.priceStr}</span> <span className="price-period">/ day</span>
                  </div>
                  <Link to={`/fleet/${car.slug}`} className="btn-outline w-full text-center" style={{ display: 'block', marginTop: '15px' }}>
                    View Details
                  </Link>
                </div>
              </motion.div>
            );

            if (idx === 1) {
              return (
                <BorderBeamCard
                  key={car.id}
                  beamColor="#dc2626"
                  background="#111115"
                  borderRadius="12px"
                >
                  <SpotlightCard spotlightColor="rgba(220, 38, 38, 0.2)" style={{ height: '100%' }}>
                    {cardInner}
                  </SpotlightCard>
                </BorderBeamCard>
              );
            }

            return (
              <SpotlightCard
                key={car.id}
                spotlightColor="rgba(220, 38, 38, 0.2)"
                style={{
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  background: '#111115',
                }}
              >
                {cardInner}
              </SpotlightCard>
            );
          })}
        </motion.div>
        
        <div className="action-center" style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link to="/fleet" className="btn-primary">View Entire Fleet</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
