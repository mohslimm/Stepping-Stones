import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Car } from 'lucide-react';
import { fleetData } from '../../data/fleet';
import './Home.css';

const Home = () => {
  const [date, setDate] = useState('');
  const [carType, setCarType] = useState('hypercar');

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.section className="hero-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="video-overlay"></div>
        {/* Placeholder for Cinematic Video */}
        <div className="hero-background"></div>
        
        <div className="hero-content">
          <motion.h1 className="hero-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>CONQUER THE <br/><span className="neon-text">DESERT</span></motion.h1>
          <p className="hero-subtitle">Unleash the ultimate driving experience in Dubai.</p>
          <div className="hero-actions">
            <Link to="/fleet" className="btn-primary">Explore The Fleet <ChevronRight size={18} style={{ display: 'inline', marginBottom: '-4px' }} /></Link>
          </div>
        </div>

        {/* Floating Reservation Bar */}
        <div className="reservation-bar glass-panel">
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
          <button className="btn-primary reserve-btn">Reserve Your Drive</button>
        </div>
      </motion.section>

      {/* Elite Fleet Section */}
      <motion.section className="elite-fleet-section display-section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="section-header text-center">
          <h2 className="neon-text">THE ELITE FLEET</h2>
          <p className="section-subtitle">Curated for those who demand absolute perfection.</p>
        </div>
        
        <div className="fleet-grid">
          {fleetData.slice(0, 3).map((car) => (
            <div className="car-card aerodynamic-card" key={car.id} style={car.bg ? { background: car.bg } : {}}>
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
                <Link to={`/fleet/${car.slug}`} className="btn-outline w-full text-center" style={{ display: 'block', marginTop: '15px' }}>View Details</Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="action-center" style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/fleet" className="btn-primary">View Entire Fleet</Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
