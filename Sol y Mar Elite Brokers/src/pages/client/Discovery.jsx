import { motion } from 'framer-motion';
import { BackgroundBeams } from '../../components/KineticPrimitives';
import React, { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Discovery = () => {
  const [activeTab, setActiveTab] = useState('All');
  
  const zones = ['All', 'Golden Mile', 'Nueva Andalucía', 'Frontline Beach', 'Golf Valley'];

  return (
    <div className="discovery-page">
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: -1 }}>
        <BackgroundBeams color="#d97706" secondaryColor="#38bdf8" opacity={0.32} />
      </div>
      <div className="page-header">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>Property Portfolio</motion.h1>
          <p className="page-subtitle">Exclusive listings curated for luxury living.</p>
        </div>
      </div>
      
      <div className="container section">
        <div className="discovery-filters">
          <div className="zone-tabs">
            {zones.map(zone => (
              <button 
                key={zone} 
                className={`zone-tab ${activeTab === zone ? 'active' : ''}`}
                onClick={() => setActiveTab(zone)}
              >
                {zone}
              </button>
            ))}
          </div>
          <div className="advanced-filters">
             <button className="secondary-btn"><Filter size={18} style={{marginRight: '8px'}} /> Filters</button>
          </div>
        </div>

        <div className="property-grid">
           {/* Grid content here, reusing similar cards to Home */}
           {[1, 2, 3, 4, 5, 6].map((item) => (
             <div className="card property-card" key={item}>
              <div className="card-image-wrap">
                <img src={["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"][item % 4]} alt={`Property ${item}`} />
              </div>
              <div className="card-content">
                <h3 className="property-title">{activeTab === 'All' ? 'Luxury Villa' : activeTab} Estate</h3>
                <p className="property-price">€{(item * 1.5).toFixed(1)}M</p>
                <div className="property-specs">
                  <span>{item + 3} Beds</span> • <span>{item + 2} Baths</span>
                </div>
                <Link to={`/property/${item}`} className="secondary-btn view-btn">
                  View Details
                </Link>
              </div>
            </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Discovery;
