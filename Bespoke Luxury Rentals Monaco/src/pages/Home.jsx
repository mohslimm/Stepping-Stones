import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Calendar, Users, MapPin, UtensilsCrossed, Anchor, Flag, Headphones } from "lucide-react";
import {
  SpotlightCard,
  KineticText,
  NumberTicker,
  LuxuryMarquee,
  ParallaxLayer,
  BackgroundBeams,
  InfiniteMovingCards,
} from "../components/KineticPrimitives";
import "./Home.css";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const EXPERIENCE_SERVICES = [
  {
    icon: UtensilsCrossed,
    title: "Michelin Dining",
    description: "Priority reservations at Monaco's most coveted tables, from Joël Robuchon to Le Louis XV."
  },
  {
    icon: Anchor,
    title: "Yacht Charters",
    description: "Curated fleet of superyachts and day cruisers, crewed and ready for your Mediterranean itinerary."
  },
  {
    icon: Flag,
    title: "Grand Prix Access",
    description: "Exclusive pit-lane tours, paddock passes, and private rooftop viewing suites during race week."
  },
  {
    icon: Headphones,
    title: "24/7 Concierge",
    description: "A dedicated lifestyle manager available around the clock — no request is too extraordinary."
  }
];

const MOCK_PROPERTIES = [
  {
    id: "villa-paloma",
    name: "Villa Paloma",
    type: "Cliffside Villa",
    guests: 12,
    price: "€45,000/week",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
    features: ["Sea View", "Helipad", "Private Chef"],
  },
  {
    id: "penthouse-azure",
    name: "Penthouse Azure",
    type: "Penthouse",
    guests: 6,
    price: "€28,000/week",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
    features: ["Panoramic Balcony", "Infinity Pool", "Casino Adjacent"],
  },
  {
    id: "estate-grimaldi",
    name: "Estate Grimaldi",
    type: "Historic Estate",
    guests: 18,
    price: "€85,000/week",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
    features: ["Event Space", "Yacht Dock", "Full Staff"],
  },
];

const Home = () => {
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <img
          className="hero-background"
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80"
          alt="Monaco luxury waterfront"
        />
        <BackgroundBeams color="#0284c7" secondaryColor="#c5a059" opacity={0.4} />

        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <KineticText text="Riviera Royale" />
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            Discover the pinnacle of Mediterranean exclusivity.
          </motion.p>

          {/* Find Your Retreat Search Widget */}
          <motion.div
            className="search-widget"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="search-title">Find Your Retreat</h2>
            <div className="search-form">
              <div className="search-input-group">
                <MapPin className="search-icon" size={20} />
                <div className="search-field">
                  <label>Location</label>
                  <input
                    type="text"
                    placeholder="Monaco, Monte Carlo"
                    readOnly
                  />
                </div>
              </div>
              <div className="search-divider"></div>
              <div className="search-input-group">
                <Calendar className="search-icon" size={20} />
                <div className="search-field">
                  <label>Dates</label>
                  <input
                    type="text"
                    placeholder="Add dates"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                  />
                </div>
              </div>
              <div className="search-divider"></div>
              <div className="search-input-group">
                <Users className="search-icon" size={20} />
                <div className="search-field">
                  <label>Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6+">6+ Guests</option>
                  </select>
                </div>
              </div>
              <button className="btn btn-primary search-btn">
                <Search size={20} />
                <span>Search</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <LuxuryMarquee
        items={[
          "MONTE CARLO",
          "PORT HERCULE",
          "CAP FERRAT",
          "PRIVATE HELIPAD",
          "YACHT CHARTER",
        ]}
        color="rgba(255, 255, 255, 0.88)"
        background="#0c2340"
        borderColor="rgba(2, 132, 199, 0.35)"
        accentDot="#0284c7"
      />

      {/* Exclusive Properties Section */}
      <section className="exclusive-section container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="section-title">Exclusive Properties</h2>
          <p className="section-subtitle">
            Curated estates for the world's most discerning travelers.
          </p>
        </motion.div>

        <motion.div
          className="property-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
        >
          {MOCK_PROPERTIES.map((property) => (
            <motion.div
              key={property.id}
              variants={cardItem}
            >
              <SpotlightCard
                spotlightColor="rgba(2, 132, 199, 0.18)"
                style={{ borderRadius: "12px", height: "100%" }}
              >
                <Link
                  to={`/property/${property.id}`}
                  className="property-card"
                >
                  <div className="property-image-wrapper">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="property-image"
                    />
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
                      {property.features.map((feature, idx) => (
                        <span key={idx} className="feature-tag">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="view-all-container">
          <Link to="/discovery" className="btn btn-outline view-all-btn">
            View All Properties
          </Link>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section">

        {/* Section Header */}
        <div className="exp-header container">
          <span className="exp-label">The Riviera Royale Way</span>
          <h2 className="exp-main-title">Beyond Accommodation</h2>
          <p className="exp-description">
            Every stay is orchestrated by our in-house lifestyle team — so the
            only thing you need to decide is how to spend your day in paradise.
          </p>
        </div>

        {/* Service Cards */}
        <motion.div
          className="exp-services container"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
        >
          {EXPERIENCE_SERVICES.map((service, idx) => (
            <motion.div
              className="exp-service-card"
              key={idx}
              variants={cardItem}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
            >
              <div className="exp-service-icon">
                <service.icon size={24} />
              </div>
              <h3 className="exp-service-title">{service.title}</h3>
              <p className="exp-service-desc">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bento Image Grid */}
        <div className="exp-bento container">
          <ParallaxLayer offset={24}>
            <div className="exp-bento-large">
              <img
                src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=900&q=80"
                alt="Monaco bay"
              />
              <div className="exp-bento-caption">Monaco Bay</div>
            </div>
          </ParallaxLayer>
          <div className="exp-bento-stack">
            <div className="exp-bento-small">
              <img
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
                alt="Fine dining"
              />
              <div className="exp-bento-caption">Private Dining</div>
            </div>
            <div className="exp-bento-small">
              <img
                src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80"
                alt="Grand Prix"
              />
              <div className="exp-bento-caption">Grand Prix Season</div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="exp-stats">
          <div className="exp-stat">
            <span className="exp-stat-number"><NumberTicker value={47} suffix="+" /></span>
            <span className="exp-stat-label">Exclusive Properties</span>
          </div>
          <div className="exp-stat-divider" />
          <div className="exp-stat">
            <span className="exp-stat-number"><NumberTicker value={12} /></span>
            <span className="exp-stat-label">Years in Monaco</span>
          </div>
          <div className="exp-stat-divider" />
          <div className="exp-stat">
            <span className="exp-stat-number"><NumberTicker value={98} suffix="%" /></span>
            <span className="exp-stat-label">Client Satisfaction</span>
          </div>
          <div className="exp-stat-divider" />
          <div className="exp-stat">
            <span className="exp-stat-number"><NumberTicker value={24} suffix="/7" /></span>
            <span className="exp-stat-label">Concierge Service</span>
          </div>
        </div>

        {/* CTA */}
        <div className="exp-cta">
          <Link to="/lifestyle" className="exp-cta-btn">
            Explore the Lifestyle Guide
            <span className="exp-cta-arrow">→</span>
          </Link>
        </div>

      </section>

      {/* Resident & Charter Guest Messages */}
      <section style={{ padding: "5rem 0", background: "#071529" }}>
        <div className="container" style={{ marginBottom: "2.25rem", textAlign: "center" }}>
          <span
            style={{
              display: "block",
              fontSize: "0.75rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#38bdf8",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            Client Perspectives
          </span>
          <h2 style={{ fontSize: "2.25rem", color: "#faf9f6", margin: 0 }}>
            Resident &amp; Charter Guest Messages
          </h2>
        </div>
        <InfiniteMovingCards
          items={[
            {
              quote: "From our arrival at the Monaco heliport to sunset aperitifs aboard our 55-meter Benetti in Port Hercule, every detail was orchestrated with effortless discretion.",
              name: "Henri de Vries",
              role: "Villa Paloma Resident · Geneva",
            },
            {
              quote: "Securing a trackside terrace above Sainte-Dévote alongside private paddock passes made Grand Prix weekend unforgettable for our entire family office.",
              name: "Elena Rostova",
              role: "Grand Prix Charter Guest · London",
            },
            {
              quote: "Their concierge arranged a last-minute chef's table at Le Louis XV and a Cap Ferrat tender transfer within two hours. Unmatched Mediterranean access.",
              name: "Marcus Sterling",
              role: "Penthouse Azure Guest · New York",
            },
            {
              quote: "We have stayed across St. Barthélemy and Lake Como, yet the privacy, staff caliber, and harbor logistics at Estate Grimaldi stand completely alone.",
              name: "Sophia Al-Mansoor",
              role: "Summer Charter Client · Dubai",
            },
          ]}
          cardBg="#0c2340"
          borderColor="rgba(2, 132, 199, 0.35)"
          textColor="#faf9f6"
          mutedColor="#cbd5e1"
          accentColor="#38bdf8"
        />
      </section>
    </div>
  );
};

export default Home;
