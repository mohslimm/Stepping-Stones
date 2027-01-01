import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ShieldCheck, Zap, Gauge, Navigation } from 'lucide-react';
import {
  BackgroundBeams,
  KineticText,
  SpotlightCard,
  BorderBeamCard,
} from '../../components/KineticPrimitives';
import { fleetData } from '../../data/fleet';
import './CarDetail.css';

const CarDetail = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  // Find car by slug from fleet data
  const baseCar = fleetData.find(c => c.slug === id);

  if (!baseCar) {
    return (
      <div className="car-detail-page text-center" style={{ paddingTop: '150px' }}>
        <h1 className="neon-text">CAR NOT FOUND</h1>
        <p className="mt-4">The vehicle you are looking for does not exist in our fleet.</p>
        <Link to="/fleet" className="btn-primary mt-8 inline-block">Return to Fleet</Link>
      </div>
    );
  }

  // Extend with mock data for details not yet in fleet.js
  const car = {
    name: baseCar.name,
    price: baseCar.price,
    images: [
      baseCar.image,
      // fallback mock images for gallery
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=2670&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1600&q=80',
    ],
    specs: {
      power: baseCar.specs.split('•')[1]?.trim() || 'N/A HP',
      accel: baseCar.specs.split('•')[2]?.trim() || 'N/A 0-100',
      topSpeed: '350 km/h',
      engine: baseCar.specs.split('•')[0]?.trim() || 'N/A',
    },
    features: [
      'Carbon Fiber Monocoque',
      'Active Aerodynamics',
      'Alcantara Interior',
      'Apple CarPlay',
      'Carbon Ceramic Brakes'
    ],
    description: `The ${baseCar.name} defines a new paradigm in terms of performance, sportiness and driving pleasure. Featuring top-of-the-line performance matched with unparalleled luxury.`
  };

  return (
    <div className="car-detail-page">
      <div className="back-link">
        <Link to="/fleet"><ArrowLeft size={16} /> Back to Fleet</Link>
      </div>

      <div className="detail-header" style={{ position: 'relative', overflow: 'hidden', padding: '2.5rem 1.5rem', borderRadius: '16px', marginBottom: '2rem', background: '#0d0f17', border: '1px solid rgba(212, 175, 55, 0.18)' }}>
        <BackgroundBeams color="#d4af37" secondaryColor="#e4e4e7" opacity={0.38} />
        <motion.div
          style={{ position: 'relative', zIndex: 2 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="neon-text"><KineticText text={car.name} /></h1>
          <p className="subtitle">The Future of Supercars, Realized.</p>
        </motion.div>
      </div>

      <div className="detail-layout">
        <div className="detail-main">
          {/* 360 Viewer Concept / Image Gallery */}
          <div className="gallery-container glass-panel">
            <div className="main-image" style={{ backgroundImage: `url(${car.images[activeImage]})` }}>
              <div className="viewer-360-badge">
                <Navigation size={16} className="spin-icon" /> 360° View Ready
              </div>
            </div>
            <div className="thumbnail-strip">
              {car.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumbnail ${activeImage === idx ? 'active' : ''}`}
                  style={{ backgroundImage: `url(${img})` }}
                  onClick={() => setActiveImage(idx)}
                />
              ))}
            </div>
          </div>

          <div className="tabs-container">
            <div className="detail-tabs">
              <button className="detail-tab active">Overview</button>
              <button className="detail-tab">Specifications</button>
              <button className="detail-tab">Features</button>
            </div>
            
            <div className="tab-content">
              <h3>Vehicle Overview</h3>
              <p>{car.description}</p>
              
              <h3 className="mt-8">Key Performance</h3>
              <motion.div
                className="performance-grid"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
                  <div className="perf-item glass-panel">
                    <Zap className="perf-icon" />
                    <div className="perf-value">{car.specs.power}</div>
                    <div className="perf-label">Horsepower</div>
                  </div>
                </SpotlightCard>
                <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
                  <div className="perf-item glass-panel">
                    <Gauge className="perf-icon" />
                    <div className="perf-value">{car.specs.accel}</div>
                    <div className="perf-label">0-100 km/h</div>
                  </div>
                </SpotlightCard>
                <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
                  <div className="perf-item glass-panel">
                    <Navigation className="perf-icon" />
                    <div className="perf-value">{car.specs.topSpeed}</div>
                    <div className="perf-label">Top Speed</div>
                  </div>
                </SpotlightCard>
                <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
                  <div className="perf-item glass-panel">
                    <span className="perf-icon" style={{fontFamily: 'var(--font-header)', fontWeight: 'bold'}}>V12</span>
                    <div className="perf-value">{car.specs.engine}</div>
                    <div className="perf-label">Powertrain</div>
                  </div>
                </SpotlightCard>
              </motion.div>

              <h3 className="mt-8">Included Features</h3>
              <ul className="features-list">
                {car.features.map((feature, idx) => (
                  <li key={idx}><CheckCircle2 size={16} className="text-accent" /> {feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Booking Widget */}
        <aside className="booking-widget-container">
          <BorderBeamCard beamColor="#d4af37" background="#0d0f17" borderRadius="16px">
            <div className="booking-widget glass-panel" style={{ border: 'none' }}>
            <h2 className="widget-price">AED {car.price.toLocaleString()} <span className="text-muted text-sm">/ day</span></h2>
            
            <div className="trust-badges">
              <span className="badge"><ShieldCheck size={14} /> Fully Insured</span>
              <span className="badge">⭐ 5.0 Rated</span>
            </div>
            
            <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Pickup Date & Time</label>
                <input type="datetime-local" />
              </div>
              <div className="form-group">
                <label>Return Date & Time</label>
                <input type="datetime-local" />
              </div>
              <div className="form-group">
                <label>Rental Duration</label>
                <select>
                  <option>1 Day</option>
                  <option>2 Days (10% Off)</option>
                  <option>3 Days (15% Off)</option>
                  <option>1 Week (Custom Rate)</option>
                </select>
              </div>
              
              <div className="price-breakdown">
                <div className="breakdown-row">
                  <span>Rental Rate</span>
                  <span>AED {car.price.toLocaleString()}</span>
                </div>
                <div className="breakdown-row">
                  <span>Security Deposit (Refundable)</span>
                  <span>AED 10,000</span>
                </div>
                <div className="breakdown-row total">
                  <span>Total Due Now</span>
                  <span className="neon-text">AED {(car.price + 10000).toLocaleString()}</span>
                </div>
              </div>
              
              <button className="btn-primary w-full mt-4">Book Instantly</button>
              <button className="btn-outline w-full mt-2" style={{border: 'none', background: '#25D366', color: '#fff'}}>WhatsApp Inquiry</button>
            </form>
            </div>
          </BorderBeamCard>
        </aside>
      </div>
    </div>
  );
};

export default CarDetail;
