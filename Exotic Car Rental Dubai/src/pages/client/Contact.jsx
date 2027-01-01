import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';
import {
  BackgroundBeams,
  KineticText,
  SpotlightCard,
  BorderBeamCard,
} from '../../components/KineticPrimitives';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <BackgroundBeams color="#d4af37" secondaryColor="#e4e4e7" opacity={0.42} />
        <motion.div
          style={{ position: 'relative', zIndex: 2 }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="neon-text"><KineticText text="VIP CONCIERGE" /></h1>
          <p>Our dedicated team is ready to orchestrate your perfect driving experience.</p>
        </motion.div>
      </div>

      <div className="contact-layout">
        <motion.div
          className="contact-info-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2>Get In Touch</h2>
          <p className="text-muted mb-8">Whether you have a specific vehicle in mind or require itinerary planning, our concierges are available 24/7.</p>
          
          <div className="info-cards">
            <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px', border: '1px solid rgba(228, 228, 231, 0.12)', background: '#0d0f17' }}>
              <div className="info-card aerodynamic-card" style={{ border: 'none', height: '100%' }}>
                <Phone className="neon-text mb-4" size={32} />
                <h3>Direct Line</h3>
                <p>+971 50 123 4567</p>
                <button className="btn-whatsapp mt-4 w-full">Chat on WhatsApp</button>
              </div>
            </SpotlightCard>
            
            <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px', border: '1px solid rgba(228, 228, 231, 0.12)', background: '#0d0f17' }}>
              <div className="info-card aerodynamic-card" style={{ border: 'none', height: '100%' }}>
                <Mail className="neon-text mb-4" size={32} />
                <h3>Concierge Desk</h3>
                <p>vip@desertapex.ae</p>
                <p className="text-sm text-muted mt-2">Response time: &lt; 15 minutes</p>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px', border: '1px solid rgba(228, 228, 231, 0.12)', background: '#0d0f17' }}>
              <div className="info-card aerodynamic-card" style={{ border: 'none', height: '100%' }}>
                <Clock className="neon-text mb-4" size={32} />
                <h3>Operating Hours</h3>
                <p>Open 24/7</p>
                <p className="text-sm text-muted mt-2">For VIP Clients</p>
              </div>
            </SpotlightCard>
          </div>

          <div className="location-section mt-12">
            <h2>Our Showroom</h2>
            <div className="showroom-address mb-6">
              <MapPin className="text-accent" /> Platinum Tower, Dubai Marina, UAE
            </div>
            {/* Map Placeholder */}
            <div className="map-container glass-panel">
              <div className="map-overlay">
                <span className="map-marker"><MapPin size={40} className="neon-text" /></span>
                <h3>Desert Apex HQ</h3>
                <p>Dubai Marina</p>
                <button className="btn-outline mt-2">Get Directions</button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-form-section"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <BorderBeamCard beamColor="#d4af37" background="#0d0f17" borderRadius="16px">
            <div className="glass-panel form-container" style={{ border: 'none' }}>
            <h2>Fast-Track Reservation</h2>
            <p className="text-muted mb-6">Skip the queue. Submit your requirements and a dedicated agent will contact you within 15 minutes.</p>
            
            <form className="vip-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group w-full">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className="form-group w-full">
                  <label>Phone / WhatsApp</label>
                  <input type="tel" placeholder="+971 50 xxx xxxx" />
                </div>
              </div>
              
              <div className="form-group w-full">
                <label>Email Address</label>
                <input type="email" placeholder="john@company.com" />
              </div>

              <div className="form-row">
                <div className="form-group w-full">
                  <label>Vehicle Preference</label>
                  <select>
                    <option>Any Hypercar</option>
                    <option>Lamborghini Revuelto</option>
                    <option>Ferrari SF90</option>
                    <option>Rolls-Royce Cullinan</option>
                    <option>Other (Specify below)</option>
                  </select>
                </div>
                <div className="form-group w-full">
                  <label>Dates</label>
                  <input type="date" />
                </div>
              </div>

              <div className="form-group w-full">
                <label>Special Requests (Chauffeur, Airport Delivery, Itinerary)</label>
                <textarea rows="4" placeholder="How can we make your experience unforgettable?"></textarea>
              </div>
              
              <button className="btn-primary w-full mt-4 submit-btn">
                <Send size={18} /> Send Request
              </button>
            </form>
            </div>
          </BorderBeamCard>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
