import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import {
  BackgroundBeams,
  KineticText,
  SpotlightCard,
  BorderBeamCard,
} from '../../components/KineticPrimitives';
import './Fleet.css';
import { fleetData } from '../../data/fleet';

const Fleet = () => {
  const [activeTab, setActiveTab] = useState('hypercars');

  const tabs = [
    { id: 'hypercars', label: 'Hypercars' },
    { id: 'suvs', label: 'Luxury SUVs' },
    { id: 'convertibles', label: 'Convertibles' },
    { id: 'chauffeur', label: 'Chauffeur Services' }
  ];

  return (
    <div className="fleet-page">
      <div className="fleet-header" style={{ position: 'relative', overflow: 'hidden', padding: '4rem 1.5rem 2.5rem' }}>
        <BackgroundBeams color="#d4af37" secondaryColor="#e4e4e7" opacity={0.4} />
        <motion.div
          style={{ position: 'relative', zIndex: 2 }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="neon-text"><KineticText text="OUR ELITE FLEET" /></h1>
          <p>Select your weapon of choice for the Dubai roads.</p>
        </motion.div>
      </div>

      <div className="fleet-tabs">
        {tabs.map(tab => (
          <button 
            key={tab.id} 
            className={`fleet-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="fleet-container">
        {/* Sidebar Filter */}
        <aside className="fleet-sidebar glass-panel">
          <div className="sidebar-title">
            <Filter size={20} /> FILTERS
          </div>
          
          <div className="filter-group">
            <label>Search</label>
            <div className="search-box">
              <Search size={16} />
              <input type="text" placeholder="e.g. Lamborghini" />
            </div>
          </div>

          <div className="filter-group">
            <label>Brand</label>
            <div className="checkbox-list">
              <label><input type="checkbox" /> Lamborghini</label>
              <label><input type="checkbox" /> Ferrari</label>
              <label><input type="checkbox" /> Rolls-Royce</label>
              <label><input type="checkbox" /> Bentley</label>
              <label><input type="checkbox" /> Porsche</label>
            </div>
          </div>
          
          <div className="filter-group">
            <label>Price Range / Day</label>
            <input type="range" min="1000" max="20000" className="w-full price-slider" />
            <div className="price-labels">
              <span>1k AED</span>
              <span>20k+ AED</span>
            </div>
          </div>
          
          <button className="btn-outline w-full" style={{ width: '100%', marginTop: '20px' }}>Apply Filters</button>
        </aside>

        {/* Fleet Grid */}
        <main className="fleet-grid-main">
          {fleetData.map((car, idx) => {
            const cardInner = (
              <motion.div
                className="car-card aerodynamic-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ ...(car.bg ? { background: car.bg } : {}), height: '100%', border: 'none' }}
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
                  <Link to={`/fleet/${car.slug}`} className="btn-primary w-full text-center" style={{ display: 'block', marginTop: '15px' }}>Instant Booking</Link>
                </div>
              </motion.div>
            );

            if (idx === 0) {
              return (
                <BorderBeamCard key={car.id} beamColor="#d4af37" background="#0d0f17" borderRadius="14px">
                  <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ height: '100%' }}>
                    {cardInner}
                  </SpotlightCard>
                </BorderBeamCard>
              );
            }

            return (
              <SpotlightCard
                key={car.id}
                spotlightColor="rgba(212, 175, 55, 0.18)"
                style={{
                  borderRadius: '14px',
                  border: '1px solid rgba(228, 228, 231, 0.12)',
                  background: '#0d0f17',
                }}
              >
                {cardInner}
              </SpotlightCard>
            );
          })}
        </main>
      </div>
    </div>
  );
};

export default Fleet;
