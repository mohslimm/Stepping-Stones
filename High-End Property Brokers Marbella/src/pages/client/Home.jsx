import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, MapPin, Bed, Bath, Expand } from 'lucide-react';
import { BackgroundBeams, InfiniteMovingCards, KineticText, LuxuryMarquee, NumberTicker, SpotlightCard } from '../../components/KineticPrimitives';

const clientMessages = [
  {
    quote: 'Alhambra Estates secured an off-market cortijo in La Zagaleta before it was ever whispered on the coast. Their discretion was absolute from first viewing to notary.',
    name: 'Henrik & Astrid Lindqvist',
    role: 'Private Family Office · Stockholm & Marbella',
  },
  {
    quote: 'Their architectural eye saved us months of due diligence. Every limestone terrace, orientation study, and heritage permit was verified before we arrived.',
    name: 'Dr. Mateo Valdivia',
    role: 'Sierra Blanca Estate Owner · Madrid',
  },
  {
    quote: 'Navigating Golden Mile acquisitions requires local lineage and quiet authority. Alhambra delivered a seamless cross-border closing in four weeks.',
    name: 'Charlotte Ashworth',
    role: 'Principal · Ashworth Capital, London',
  },
  {
    quote: 'They understand that a Marbella villa is both a sanctuary and a generational asset. Their stewardship continued long after we received the keys.',
    name: 'Jean-Luc Moreau',
    role: 'Collector & Patron · Geneva',
  },
];

const featuredVillas = [
  { id: 'villa-aloha', name: 'Cortijo Aloha', location: 'Nueva Andalucía', price: '€4,950,000', beds: 5, baths: 5, sqft: '680 m²', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=900' },
  { id: 'villa-sierra', name: 'Finca Sierra Blanca', location: 'Golden Mile', price: '€8,500,000', beds: 6, baths: 7, sqft: '1,200 m²', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=900' },
  { id: 'penthouse-marina', name: 'Puerto Banús Sky Villa', location: 'Puerto Banús', price: '€3,200,000', beds: 3, baths: 3, sqft: '250 m²', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=900' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <motion.section
        className="relative h-[85vh] min-h-[600px] flex justify-center items-center rounded-b-[40px] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000"
          alt="Andalusian Limestone Villa in Marbella"
          className="absolute inset-0 w-full h-full object-cover no-rounded"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-hero-overlay no-rounded" />
        <BackgroundBeams color="#d49b57" secondaryColor="#9a4829" opacity={0.4} />

        <div className="container relative z-10 text-center text-white mt-16">
          <motion.span
            className="inline-block text-xs uppercase tracking-widest font-body font-bold px-4 py-1.5 rounded-full mb-5"
            style={{ backgroundColor: 'rgba(154, 72, 41, 0.92)', color: '#faf5ee' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Costa del Sol · Private Brokerage
          </motion.span>

          <h1
            className="text-5xl md:text-6xl font-header mb-6 tracking-wide drop-shadow-md"
            style={{ color: '#faf5ee' }}
          >
            <KineticText text="Andalusian Heritage, Timeless Marbella Living" delay={0.18} />
          </h1>

          <motion.p
            className="text-lg md:text-xl font-body mb-12 max-w-2xl mx-auto drop-shadow-md"
            style={{ color: '#faf5ee', opacity: 0.95 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 0.95, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            Exclusive access to Marbella&apos;s most architectural limestone villas, from the Golden Mile to Sierra Blanca.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            className="bg-white p-3 rounded-xl max-w-4xl mx-auto flex flex-col md:flex-row gap-3 shadow-2xl relative z-20"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex-1 px-4 py-2 border-r border-dark-slate/10 flex items-center">
              <input type="text" placeholder="Location, e.g. Golden Mile" className="w-full text-dark-slate outline-none font-body bg-transparent" />
            </div>
            <div className="flex-1 px-4 py-2 border-r border-dark-slate/10 flex items-center">
              <select className="w-full text-dark-slate outline-none font-body bg-transparent cursor-pointer" aria-label="Property Type">
                <option value="">Property Type</option>
                <option value="villa">Andalusian Villa</option>
                <option value="cortijo">Private Cortijo</option>
                <option value="penthouse">Coastal Penthouse</option>
              </select>
            </div>
            <div className="flex-1 px-4 py-2 flex items-center">
              <select className="w-full text-dark-slate outline-none font-body bg-transparent cursor-pointer" aria-label="Max Price">
                <option value="">Max Price</option>
                <option value="2m">€2,000,000</option>
                <option value="5m">€5,000,000</option>
                <option value="10m">€10,000,000+</option>
              </select>
            </div>
            <Link to="/discovery" className="btn-primary p-4 rounded-lg flex items-center justify-center min-w-[60px]" aria-label="Search Properties">
              <Search size={22} />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <LuxuryMarquee
        items={[
          'LA ZAGALETA',
          'GOLDEN MILE',
          'SIERRA BLANCA',
          'PUERTO BANÚS',
          'ANDALUSIAN ESTATES',
        ]}
        background="#2f3e2e"
        color="#faf5ee"
        borderColor="rgba(154, 72, 41, 0.35)"
        accentDot="#9a4829"
      />

      {/* Intro Section */}
      <motion.section
        className="py-24 bg-warm-white text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container max-w-3xl">
          <h2 className="text-sm font-body tracking-widest text-terracotta uppercase mb-4 font-bold">Welcome to Alhambra Estates</h2>
          <h3 className="text-4xl md:text-5xl font-header text-dark-slate mb-8 leading-tight">Curating the Costa del Sol&apos;s finest architectural estates.</h3>
          <p className="font-body text-dark-slate opacity-85 leading-relaxed text-lg">
            For over 15 years, our localized expertise and discreet global reach have connected discerning buyers with sunlit Mediterranean sanctuaries. We don&apos;t just represent properties; we steward the Marbella way of life.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-14 pt-10 border-t border-dark-slate/10">
            <div>
              <p className="text-3xl md:text-4xl font-header text-terracotta mb-1">
                <NumberTicker value={1.4} prefix="€" suffix="B+" decimals={1} />
              </p>
              <p className="text-xs uppercase tracking-widest font-body font-bold text-dark-slate/70">Private Volume</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-header text-terracotta mb-1">
                <NumberTicker value={15} suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-widest font-body font-bold text-dark-slate/70">Years on the Golden Mile</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-header text-terracotta mb-1">
                <NumberTicker value={48} />
              </p>
              <p className="text-xs uppercase tracking-widest font-body font-bold text-dark-slate/70">Exclusive Mandates</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Featured Villas */}
      <section className="py-24 bg-warm-white-dark">
        <div className="container">
          <motion.div
            className="flex justify-between items-end mb-12"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="text-sm font-body tracking-widest text-terracotta uppercase mb-2 font-bold">Exclusive Mandates</h2>
              <h3 className="text-4xl font-header text-dark-slate">Featured Villas</h3>
            </div>
            <Link to="/discovery" className="hidden md:inline-flex btn-secondary">View All Properties</Link>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
          >
            {featuredVillas.map((villa) => (
              <motion.div
                key={villa.id}
                variants={cardVariants}
              >
                <SpotlightCard spotlightColor="rgba(154, 72, 41, 0.16)" className="rounded-xl">
                  <Link
                    to={`/listing/${villa.id}`}
                    className="group card bg-white overflow-hidden shadow-soft cursor-pointer block"
                    style={{ textDecoration: 'none', boxShadow: '0 10px 30px -10px rgba(47, 62, 46, 0.12)' }}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={villa.img}
                        alt={villa.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute top-4 left-4 px-3 py-1 font-bold text-xs uppercase tracking-wider rounded"
                        style={{ backgroundColor: '#faf5ee', color: '#2f3e2e' }}
                      >
                        Featured
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-terracotta text-sm mb-3 font-bold">
                        <MapPin size={16} /> {villa.location}
                      </div>
                      <h4 className="font-header text-2xl text-dark-slate mb-2 group-hover:text-terracotta transition-colors">{villa.name}</h4>
                      <p className="text-xl font-body font-bold text-dark-slate mb-6">{villa.price}</p>

                      <div className="flex justify-between items-center text-dark-slate opacity-80 text-sm border-t border-dark-slate/10 pt-4">
                        <div className="flex items-center gap-2"><Bed size={16} /> {villa.beds} Beds</div>
                        <div className="flex items-center gap-2"><Bath size={16} /> {villa.baths} Baths</div>
                        <div className="flex items-center gap-2"><Expand size={16} /> {villa.sqft}</div>
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/discovery" className="btn-secondary w-full">View All Properties</Link>
          </div>
        </div>
      </section>

      {/* Private Client Messages */}
      <section className="py-24 bg-warm-white">
        <div className="container mb-12 text-center">
          <h2 className="text-sm font-body tracking-widest text-terracotta uppercase mb-2 font-bold">
            Discretion &amp; Stewardship
          </h2>
          <h3 className="text-4xl font-header text-dark-slate">Private Client Messages</h3>
        </div>
        <InfiniteMovingCards
          items={clientMessages}
          cardBg="#2f3e2e"
          borderColor="rgba(212, 155, 87, 0.35)"
          textColor="#faf5ee"
          mutedColor="#d6d3cd"
          accentColor="#d49b57"
        />
      </section>
    </div>
  );
};

export default Home;
