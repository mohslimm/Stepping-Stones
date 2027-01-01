import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {
  BackgroundBeams,
  SpotlightCard,
  BorderBeamCard,
  KineticText,
} from "../components/KineticPrimitives";
import "./Lifestyle.css";

const ARTICLES = [
  {
    id: "grand-prix",
    title: "The Ultimate Grand Prix Viewing Guide",
    category: "Events",
    excerpt:
      "Experience the Monaco Grand Prix from the most exclusive vantage points, from superyachts in Port Hercules to terraced penthouses on the Sainte Dévote corner.",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVhbCUyMHN0YXRlfGVufDB8fDB8fHww",
  },
  {
    id: "michelin-dining",
    title: "Michelin Dining in Monte Carlo",
    category: "Gastronomy",
    excerpt:
      "A curated journey through the principality’s finest culinary establishments, securing tables at Le Louis XV and Blue Bay with our concierge.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80",
  },
  {
    id: "yacht-charters",
    title: "Private Yacht Charters: The French Riviera",
    category: "Experiences",
    excerpt:
      "Sail the azure waters of the Mediterranean aboard a fully staffed superyacht. Discover hidden coves from Cap-Ferrat to Saint-Tropez.",
    image:
      "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80",
  },
];

const Lifestyle = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="lifestyle-page">
      <div className="lifestyle-header" style={{ position: "relative", overflow: "hidden" }}>
        <BackgroundBeams color="#0284c7" secondaryColor="#c9a96e" opacity={0.35} />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <h1 className="lifestyle-title">
            <KineticText text="Riviera Lifestyle" />
          </h1>
          <p className="lifestyle-subtitle">
            Exclusive guides, curated experiences, and insider access to the
            Mediterranean's most glamorous destinations.
          </p>
        </div>
      </div>

      <div className="container lifestyle-content">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <BorderBeamCard beamColor="#0284c7" background="var(--color-card-bg)" borderRadius="12px">
            <div className="featured-article" style={{ marginBottom: 0 }}>
              <div className="featured-img-container">
                <img
                  src={ARTICLES[0].image}
                  alt={ARTICLES[0].title}
                  className="featured-img"
                />
                <div className="article-category-badge">{ARTICLES[0].category}</div>
              </div>
              <div className="featured-text" style={{ padding: "2rem" }}>
                <h2 className="featured-title">{ARTICLES[0].title}</h2>
                <p className="featured-excerpt">{ARTICLES[0].excerpt}</p>
                <button className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
                  Read Full Guide
                </button>
              </div>
            </div>
          </BorderBeamCard>
        </motion.div>

        <div className="article-grid" style={{ marginTop: "3.5rem" }}>
          {ARTICLES.slice(1).map((article, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard spotlightColor="rgba(2, 132, 199, 0.16)" style={{ borderRadius: "10px", height: "100%" }}>
                <div className="article-card" style={{ height: "100%" }}>
                  <div className="article-card-img-container">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="article-card-img"
                    />
                    <div className="article-category-badge">{article.category}</div>
                  </div>
                  <div className="article-card-content">
                    <h3 className="article-card-title">{article.title}</h3>
                    <p className="article-card-excerpt">{article.excerpt}</p>
                    <button
                      className="btn btn-outline"
                      style={{ marginTop: "1.5rem", width: "100%" }}
                    >
                      Read Article
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="lifestyle-cta"
        style={{ position: "relative", overflow: "hidden" }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <BackgroundBeams color="#38bdf8" secondaryColor="#c9a96e" opacity={0.28} />
        <div className="container lifestyle-cta-container" style={{ position: "relative", zIndex: 2 }}>
          <h2>Elevate Your Stay</h2>
          <p>
            Our dedicated concierge team is ready to curate your entire
            itinerary, securing access to events and establishments that remain
            closed to the public.
          </p>
          <a
            href="/contact"
            className="btn btn-primary"
            style={{ marginTop: "2rem" }}
          >
            Contact Our Concierge
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Lifestyle;
