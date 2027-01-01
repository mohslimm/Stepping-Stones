import { motion } from 'framer-motion';
import { BackgroundBeams } from '../../components/KineticPrimitives';
import React from 'react';
import { Map, GlassWater, Sparkles, Navigation } from 'lucide-react';
import './Lifestyle.css';

const Lifestyle = () => {
  return (
    <div className="lifestyle-page">
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: -1 }}>
        <BackgroundBeams color="#d4af37" secondaryColor="#e4e4e7" opacity={0.4} />
      </div>
      <div className="lifestyle-hero">
        <motion.h1 className="neon-text" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>THE VIP LIFESTYLE</motion.h1>
        <p>Your guide to the ultimate Dubai experience, curated by Desert Apex.</p>
      </div>

      <div className="lifestyle-content">
        <motion.section className="guide-section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
          <div className="section-header">
            <Map className="section-icon neon-text" size={30} />
            <h2>Ultimate UAE Driving Routes</h2>
          </div>
          <div className="cards-grid">
            <div className="guide-card aerodynamic-card">
              <div className="card-image jebel-jais"></div>
              <div className="card-content">
                <h3>Jebel Jais Mountain Pass</h3>
                <p>The UAE's highest peak offers 30km of twisting, ascending roads. Perfect for experiencing the handling of a Lamborghini Revuelto.</p>
                <button className="btn-outline mt-4">View Route Map</button>
              </div>
            </div>
            <div className="guide-card aerodynamic-card">
              <div className="card-image liwa-oasis" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="card-content">
                <h3>Liwa Oasis Desert Highway</h3>
                <p>An endless ribbon of black asphalt cutting through towering red dunes. The ultimate destination for a grand tourer like the Bentley Continental.</p>
                <button className="btn-outline mt-4">View Route Map</button>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section className="guide-section mt-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
          <div className="section-header">
            <GlassWater className="section-icon neon-text" size={30} />
            <h2>Dubai Nightlife VIP Guide</h2>
          </div>
          <div className="cards-grid">
            <div className="guide-card aerodynamic-card">
              <div className="card-image burj-club" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="card-content">
                <h3>The Burj Club Access</h3>
                <p>Arrive in a Rolls-Royce and enjoy exclusive valet priority at the tallest building in the world.</p>
                <span className="perk-badge"><Sparkles size={14}/> Client Perk: Priority Booking</span>
              </div>
            </div>
            <div className="guide-card aerodynamic-card">
              <div className="card-image palm-jumeirah" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="card-content">
                <h3>Palm Jumeirah Circuit</h3>
                <p>Cruise the crescent of the Palm Jumeirah at sunset, stopping at five-star beachfront venues.</p>
                <span className="perk-badge"><Navigation size={14}/> Recommended Time: Sunset</span>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Lifestyle;
