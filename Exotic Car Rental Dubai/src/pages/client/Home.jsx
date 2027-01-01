import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Car } from 'lucide-react';
import { fleetData } from '../../data/fleet';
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
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            CONQUER THE <br/><span className="neon-text">DESERT</span>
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
          {fleetData.slice(0, 3).map((car) => (
            <motion.div
              className="car-card aerodynamic-card"
              key={car.id}
              variants={fleetCardVariants}
              whileHover={{
                y: -8,
                borderColor: 'rgba(220, 38, 38, 0.6)',
                boxShadow: '0 18px 40px rgba(220, 38, 38, 0.18)',
                transition: { duration: 0.25 },
              }}
              style={car.bg ? { background: car.bg } : {}}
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
          ))}
        </motion.div>
        
        <div className="action-center" style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link to="/fleet" className="btn-primary">View Entire Fleet</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
