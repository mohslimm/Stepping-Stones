import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Star, Award, Shield } from 'lucide-react';
import {
  BackgroundBeams,
  KineticText,
  SpotlightCard,
  BorderBeamCard,
} from '../../components/KineticPrimitives';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <BackgroundBeams color="#d4af37" secondaryColor="#e4e4e7" opacity={0.42} />
        <motion.div
          style={{ position: 'relative', zIndex: 2 }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="neon-text"><KineticText text="TRUST & EXCELLENCE" /></h1>
          <p>Uncompromising quality. Unparalleled service.</p>
        </motion.div>
      </div>

      <motion.div
        className="trust-badges-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
          <div className="trust-badge glass-panel text-center" style={{ height: '100%' }}>
            <ShieldCheck size={50} className="neon-text badge-icon" />
            <h3>Fully Insured</h3>
            <p>Comprehensive premium coverage included with every rental for total peace of mind.</p>
          </div>
        </SpotlightCard>
        <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
          <div className="trust-badge glass-panel text-center" style={{ height: '100%' }}>
            <Star size={50} className="neon-text badge-icon" />
            <h3>5-Star Trustpilot Rated</h3>
            <p>Over 1,000 flawless reviews from VIP clients worldwide.</p>
          </div>
        </SpotlightCard>
        <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
          <div className="trust-badge glass-panel text-center" style={{ height: '100%' }}>
            <Award size={50} className="neon-text badge-icon" />
            <h3>Guaranteed Fleet</h3>
            <p>The car you book is the exact car you drive. No bait and switch. Ever.</p>
          </div>
        </SpotlightCard>
      </motion.div>

      <motion.section
        className="testimonials-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="text-center neon-text mb-8 text-3xl">CLIENT TESTIMONIALS</h2>
        <div className="testimonials-grid">
          <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
            <div className="testimonial-card glass-panel" style={{ height: '100%' }}>
              <div className="stars text-accent mb-4">★★★★★</div>
              <p className="quote">"The service was impeccable. From the airport pickup in the Cullinan to the seamless handover of the SF90 at my hotel. Desert Apex is the only agency I use in Dubai."</p>
              <div className="client-info mt-6">
                <div className="client-name font-bold">Alexander M.</div>
                <div className="client-title text-muted text-sm">CEO, Tech Innovations</div>
              </div>
            </div>
          </SpotlightCard>
          
          <SpotlightCard spotlightColor="rgba(212, 175, 55, 0.18)" style={{ borderRadius: '14px' }}>
            <div className="testimonial-card glass-panel" style={{ height: '100%' }}>
              <div className="stars text-accent mb-4">★★★★★</div>
              <p className="quote">"Rented the Revuelto for a weekend. The condition of the car was pristine, exactly as shown in the 360 viewer. The recommendations for the mountain driving route made the trip."</p>
              <div className="client-info mt-6">
                <div className="client-name font-bold">Sarah T.</div>
                <div className="client-title text-muted text-sm">International Architect</div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </motion.section>
      
      <motion.div
        className="mt-12 w-full"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <BorderBeamCard beamColor="#d4af37" background="#0d0f17" borderRadius="16px">
          <section className="security-banner glass-panel w-full text-center p-12" style={{ border: 'none' }}>
            <Shield size={60} className="neon-text mx-auto mb-6" style={{ margin: '0 auto 20px' }} />
            <h2 className="text-2xl mb-4">Bank-Grade Security for Your Reservations</h2>
            <p className="text-muted max-w-2xl mx-auto" style={{ margin: '0 auto', maxWidth: '600px' }}>Your deposit and payment information are protected by world-class encryption. We respect your privacy and provide absolute discretion for all our VIP clientele.</p>
          </section>
        </BorderBeamCard>
      </motion.div>
    </div>
  );
};

export default About;
