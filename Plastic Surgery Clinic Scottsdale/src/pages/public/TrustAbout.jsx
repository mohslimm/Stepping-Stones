import { motion } from 'framer-motion';
import { BackgroundBeams } from '../../components/KineticPrimitives';
import { Award, Shield } from 'lucide-react';
import './TrustAbout.css';

export default function TrustAbout() {
  const beforeAfterGallery = [
    {
      id: 1,
      procedure: "Signature Deep-Plane Facelift",
      before: "/images/trust_before_facelift_1771894398297.png",
      after: "/images/trust_after_facelift_1771894412793.png" // Concept: Showing same base image for placeholder but structured for distinct B/A
    },
    {
      id: 2,
      procedure: "Precision Rhinoplasty",
      before: "/images/trust_before_rhino_1771894426865.png",
      after: "/images/trust_after_rhino_1771894440258.png"
    }
  ];

  return (
    <div className="about-page">
      <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: -1 }}>
        <BackgroundBeams color="#d4a373" secondaryColor="#ffffff" opacity={0.35} />
      </div>
      <div className="page-header">
        <div className="container">
          <motion.h1 className="page-title" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>Trust & Artistry</motion.h1>
          <p className="page-subtitle">Meet the visionaries behind Desert Sculpt.</p>
        </div>
      </div>

      {/* Surgeon Bio Section */}
      <motion.section className="surgeon-section section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container surgeon-container">
          <div className="surgeon-image-wrapper">
            <img 
              src="/images/trust_dr_brooks_1771894466924.png" 
              alt="Dr. Alexander Brooks" 
              className="surgeon-image"
            />
            <div className="surgeon-credentials">
              <div className="credential-badge">
                <Shield size={20} className="credential-icon" />
                <span>Board Certified</span>
              </div>
              <div className="credential-badge">
                <Award size={20} className="credential-icon" />
                <span>Top Doctor 2024</span>
              </div>
            </div>
          </div>
          <div className="surgeon-bio">
            <h2 className="surgeon-name">Dr. Alexander Brooks, MD, FACS</h2>
            <p className="surgeon-title">Founder & Lead Surgeon</p>
            
            <div className="bio-content">
              <p>
                Dr. Brooks is a double board-certified facial plastic and reconstructive surgeon renowned for his "invisible" structural approach. With over 15 years of exclusive focus on the face and neck, his techniques are designed not just to tighten, but to fundamentally restore youthful architecture.
              </p>
              <p>
                A frequent lecturer at national symposiums, Dr. Brooks pioneered customized variations of the deep-plane facelift, emphasizing rapid recovery and completely natural dynamic expression. 
              </p>
            </div>
            
            <div className="affiliations">
              <h3 className="affiliations-title">Professional Affiliations</h3>
              <div className="affiliations-grid">
                {/* Simulated Logos with text for prototype */}
                <div className="affiliation-logo">ASPS Member</div>
                <div className="affiliation-logo">FACS</div>
                <div className="affiliation-logo">AAFPRS</div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Privacy-Focused Before/After Gallery */}
      <motion.section className="bg-gallery section" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
        <div className="container">
          <div className="gallery-header">
            <h2 className="section-title">Clinical Outcomes</h2>
            <p className="section-body">
              Hover over images to reveal results. We employ this privacy-first approach out of deep respect for our patients' confidentiality.
            </p>
          </div>

          <div className="ba-grid">
            {beforeAfterGallery.map(item => (
              <div key={item.id} className="ba-card">
                <div className="ba-images">
                  <div className="ba-image-container before">
                    <img src={item.before} alt="Before" className="ba-img blurred-img" />
                    <span className="ba-label">Before</span>
                    <div className="blur-overlay">
                      <span>Hover to View</span>
                    </div>
                  </div>
                  <div className="ba-image-container after">
                    <img src={item.after} alt="After" className="ba-img blurred-img" />
                    <span className="ba-label">After</span>
                    <div className="blur-overlay">
                      <span>Hover to View</span>
                    </div>
                  </div>
                </div>
                <div className="ba-details">
                  <h3 className="ba-procedure">{item.procedure}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
