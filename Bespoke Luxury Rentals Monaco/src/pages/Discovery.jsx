import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal } from 'lucide-react';
import {
  BackgroundBeams,
  SpotlightCard,
  BorderBeamCard,
  KineticText,
} from '../components/KineticPrimitives';
import './Discovery.css';

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const MOCK_PROPERTIES = [
  {
    id: 'villa-paloma',
    name: 'Villa Paloma',
    type: 'Cliffside Villas',
    guests: 12,
    price: '€45,000/week',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
    features: ['Sea View', 'Helipad', 'Staffed']
  },
  {
    id: 'penthouse-azure',
    name: 'Penthouse Azure',
    type: 'Penthouses',
    guests: 6,
    price: '€28,000/week',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
    features: ['Sea View', 'Staffed']
  },
  {
    id: 'estate-grimaldi',
    name: 'Estate Grimaldi',
    type: 'Event Spaces',
    guests: 18,
    price: '€85,000/week',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    features: ['Sea View', 'Staffed']
  },
  {
    id: 'villa-monaco',
    name: 'Villa Jardin',
    type: 'Cliffside Villas',
    guests: 14,
    price: '€50,000/week',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80',
    features: ['Sea View', 'Helipad']
  },
  {
    id: 'penthouse-royale',
    name: 'Penthouse Royale',
    type: 'Penthouses',
    guests: 4,
    price: '€22,000/week',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80',
    features: ['Sea View']
  },
  {
    id: 'chateau-ocean',
    name: 'Château Ocean',
    type: 'Event Spaces',
    guests: 50,
    price: '€110,000/week',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    features: ['Sea View', 'Helipad', 'Staffed']
  }
];

const CATEGORIES = ['All', 'Penthouses', 'Cliffside Villas', 'Event Spaces'];
const FILTERS = ['Sea View', 'Helipad', 'Staffed'];

const Discovery = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [activeFilters, setActiveFilters] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggleFilter = (filter) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter(f => f !== filter));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  const filteredProperties = MOCK_PROPERTIES.filter(property => {
    // Category match
    if (activeTab !== 'All' && property.type !== activeTab) return false;
    
    // Filter match (must have ALL active filters)
    if (activeFilters.length > 0) {
      return activeFilters.every(filter => property.features.includes(filter));
    }
    
    return true;
  });

  return (
    <div className="discovery-page">
      <div className="discovery-header" style={{ position: 'relative', overflow: 'hidden' }}>
        <BackgroundBeams color="#0284c7" secondaryColor="#c9a96e" opacity={0.35} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <h1 className="discovery-title">
            <KineticText text="Property Portfolio" />
          </h1>
          <p className="discovery-subtitle">Explore our exclusive collection of Mediterranean escapes.</p>
        </div>
      </div>

      <div className="discovery-container container">
        {/* Sidebar backdrop */}
        {showFilters && (
          <div className="sidebar-backdrop" onClick={() => setShowFilters(false)} />
        )}

        {/* Sidebar Filters */}
        <div className={`discovery-sidebar ${showFilters ? 'open' : ''}`}>
          <div className="filter-header">
            <div className="filter-header-left">
              <h3><Filter size={18} /> Filters</h3>
              {(activeFilters.length > 0 || activeTab !== 'All') && (
                <button 
                  className="clear-all-btn" 
                  onClick={() => { setActiveFilters([]); setActiveTab('All'); }}
                >
                  Clear All
                </button>
              )}
            </div>
            <button className="close-filters-btn" onClick={() => setShowFilters(false)}>×</button>
          </div>
          
          <div className="filter-section">
            <h4 className="filter-title">Property Type</h4>
            <div className="sidebar-categories">
              {CATEGORIES.map(category => (
                <button 
                  key={category}
                  className={`sidebar-tab-btn ${activeTab === category ? 'active' : ''}`}
                  onClick={() => setActiveTab(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-section">
            <h4 className="filter-title">Amenities</h4>
            <div className="filter-options">
              {FILTERS.map(filter => (
                <label key={filter} className="filter-checkbox-wrapper">
                  <input 
                    type="checkbox" 
                    checked={activeFilters.includes(filter)}
                    onChange={() => toggleFilter(filter)}
                  />
                  <span className="custom-checkbox"></span>
                  <span className="filter-label">{filter}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="filter-section">
            <h4 className="filter-title">Price Range</h4>
            <label className="filter-checkbox-wrapper">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <span className="filter-label">€20k - €40k / week</span>
            </label>
            <label className="filter-checkbox-wrapper">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <span className="filter-label">€40k - €80k / week</span>
            </label>
            <label className="filter-checkbox-wrapper">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <span className="filter-label">€80k+ / week</span>
            </label>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="discovery-main">
          <div className="discovery-controls">
            <button className="filter-toggle-btn btn btn-outline" onClick={() => setShowFilters(true)}>
              <SlidersHorizontal size={18} /> Filters
              {activeFilters.length > 0 && (
                <span className="filter-badge">{activeFilters.length}</span>
              )}
            </button>
            
            {/* Tabs */}
            <div className="category-tabs">
              {CATEGORIES.map(category => (
                <button 
                  key={category}
                  className={`tab-btn ${activeTab === category ? 'active' : ''}`}
                  onClick={() => setActiveTab(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="results-count">
            Showing {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}
          </div>

          <motion.div
            key={`${activeTab}-${activeFilters.join(',')}`}
            className="property-grid"
            variants={gridVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property, idx) => (
                <motion.div
                  key={property.id}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 'some' }}
                >
                  {idx === 0 ? (
                    <BorderBeamCard beamColor="#0284c7" background="var(--color-card-bg)" borderRadius="12px">
                      <SpotlightCard spotlightColor="rgba(2, 132, 199, 0.16)" style={{ borderRadius: '11px' }}>
                        <Link to={`/property/${property.id}`} className="property-card" style={{ border: 'none' }}>
                          <div className="property-image-wrapper">
                            <img src={property.image} alt={property.name} className="property-image" />
                            <div className="property-badge">{property.type}</div>
                          </div>
                          <div className="property-content">
                            <h3 className="property-title">{property.name}</h3>
                            <div className="property-details">
                              <span>{property.guests} Guests</span>
                              <span className="dot-separator">•</span>
                              <span className="property-price">{property.price}</span>
                            </div>
                            <div className="property-features">
                              {property.features.map((feature, fIdx) => (
                                <span key={fIdx} className="feature-tag">{feature}</span>
                              ))}
                            </div>
                          </div>
                        </Link>
                      </SpotlightCard>
                    </BorderBeamCard>
                  ) : (
                    <SpotlightCard spotlightColor="rgba(2, 132, 199, 0.16)" style={{ borderRadius: '12px' }}>
                      <Link to={`/property/${property.id}`} className="property-card">
                        <div className="property-image-wrapper">
                          <img src={property.image} alt={property.name} className="property-image" />
                          <div className="property-badge">{property.type}</div>
                        </div>
                        <div className="property-content">
                          <h3 className="property-title">{property.name}</h3>
                          <div className="property-details">
                            <span>{property.guests} Guests</span>
                            <span className="dot-separator">•</span>
                            <span className="property-price">{property.price}</span>
                          </div>
                          <div className="property-features">
                            {property.features.map((feature, fIdx) => (
                              <span key={fIdx} className="feature-tag">{feature}</span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    </SpotlightCard>
                  )}
                </motion.div>
              ))
            ) : (
              <div className="no-results">
                <h3>No properties found</h3>
                <p>Try adjusting your filters to see more results.</p>
                <button 
                  className="btn btn-outline" 
                  onClick={() => { setActiveFilters([]); setActiveTab('All'); }}
                  style={{ marginTop: '1rem' }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Discovery;
