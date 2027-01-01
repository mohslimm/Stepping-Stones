import { motion } from 'framer-motion';
import { Search, MapPin, Compass, Euro } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackgroundBeams, InfiniteMovingCards, KineticText, LuxuryMarquee, NumberTicker, SpotlightCard, BorderBeamCard } from '../../components/KineticPrimitives';

const buyerMessages = [
  {
    quote: 'Sol y Mar arranged a private sea-trial arrival to Port d’Andratx and an off-market closing that never touched a single public registry.',
    name: 'Alessandro Conti',
    role: 'Maritime Collector · Milan & Mallorca',
  },
  {
    quote: 'Few brokerages truly understand frontline cliffside engineering and Balearic coastal zoning. Their advisory team protected our acquisition at every step.',
    name: 'Sofia von Berg',
    role: 'Principal · Berg & Partners, Zurich',
  },
  {
    quote: 'From Deià to Es Cubells, they curated four extraordinary sanctuaries that matched our exact architectural brief—saving us a year of searching.',
    name: 'Marcus & Elena Vance',
    role: 'Private Buyers · London & Ibiza',
  },
  {
    quote: 'Their Atelier concierge handled everything from bespoke art logistics to yacht mooring permits before our first summer in residence.',
    name: 'Olivier Laurent',
    role: 'Founder · Laurent Holdings, Paris',
  },
];

const Home = () => {
  const trophyAssets = [
    {
      id: "villa-alcuzcuz",
      title: "Villa Alcuzcuz",
      location: "Balearic Coast · Deià",
      price: "POA",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      description: "A masterful expression of coastal limestone architecture overlooking the cobalt Mediterranean horizon."
    },
    {
      id: "palacio-del-mar",
      title: "Palacio del Mar",
      location: "Port d'Andratx",
      price: "€ 32,500,000",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      description: "Frontline sea estate offering private mooring, panoramic sunset terraces, and uncompromising privacy."
    }
  ];

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[760px] w-full flex items-end justify-center pb-28 overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0 parallax-bg"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1800&q=80")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy/55 via-espresso/45 to-navy/75" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white to-transparent" />
        </motion.div>
        <BackgroundBeams color="#d97706" secondaryColor="#38bdf8" opacity={0.4} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-xs font-sans font-bold uppercase tracking-[0.25em] text-amber-300 mb-4">
              Balearic Islands &amp; Coastal Estates
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white tracking-tight text-balance mb-6 drop-shadow-lg">
              <KineticText text="The Architecture of Living" delay={0.15} />
            </h1>
            <p className="text-lg md:text-xl text-white/95 font-normal max-w-2xl mx-auto tracking-wide drop-shadow">
              Curating the Mediterranean&apos;s most exclusive off-market coastal sanctuaries for the global elite.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md p-4 sm:p-6 rounded-md shadow-2xl border border-navy/10 flex flex-col md:flex-row items-center gap-4"
          >
            <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-navy/15 p-2 flex items-center space-x-3">
              <MapPin className="text-ochre shrink-0" size={20} />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-navy/70 uppercase tracking-wider">Zone</span>
                <select className="bg-transparent border-none outline-none font-serif text-espresso text-lg font-semibold appearance-none cursor-pointer" aria-label="Zone">
                  <option>Mallorca · Deià</option>
                  <option>Port d&apos;Andratx</option>
                  <option>Ibiza · Es Cubells</option>
                  <option>Golden Mile</option>
                </select>
              </div>
            </div>

            <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-navy/15 p-2 flex items-center space-x-3">
              <Compass className="text-ochre shrink-0" size={20} />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-navy/70 uppercase tracking-wider">Lifestyle</span>
                <select className="bg-transparent border-none outline-none font-serif text-espresso text-lg font-semibold appearance-none cursor-pointer" aria-label="Lifestyle">
                  <option>Frontline Sea</option>
                  <option>Private Island</option>
                  <option>Cliffside Retreat</option>
                  <option>Yacht Mooring</option>
                </select>
              </div>
            </div>

            <div className="flex-1 w-full p-2 flex items-center space-x-3">
              <Euro className="text-ochre shrink-0" size={20} />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-navy/70 uppercase tracking-wider">Budget</span>
                <select className="bg-transparent border-none outline-none font-serif text-espresso text-lg font-semibold appearance-none cursor-pointer" aria-label="Budget">
                  <option>€5M - €10M</option>
                  <option>€10M - €20M</option>
                  <option>€20M+</option>
                  <option>POA / Off-Market</option>
                </select>
              </div>
            </div>

            <Link
              to="/collection"
              className="w-full md:w-auto bg-navy text-white px-8 py-4 rounded-sm hover:bg-ochre transition-colors flex items-center justify-center space-x-2 font-semibold tracking-wide"
            >
              <Search size={18} />
              <span>Curate</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <LuxuryMarquee
        items={[
          'COSTA DEL SOL',
          'IBIZA PRIVATE',
          'MALLORCA CLIFFSIDE',
          'OFF-MARKET PORTFOLIO',
        ]}
        background="#1e3a8a"
        color="#ffffff"
        borderColor="rgba(217, 119, 6, 0.35)"
        accentDot="#d97706"
      />

      {/* Trophy Assets Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row justify-between items-end mb-16"
          >
            <div>
              <h2 className="text-xs font-sans font-bold text-olive uppercase tracking-[0.22em] mb-3">The Collection</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-navy">Trophy Assets</h3>
            </div>
            <Link
              to="/collection"
              className="mt-6 md:mt-0 text-sm font-semibold text-navy border-b-2 border-ochre pb-1 hover:text-ochre transition-colors"
            >
              View Entire Portfolio
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 pb-12 border-b border-navy/10">
            <div>
              <p className="text-3xl md:text-4xl font-serif text-navy font-semibold mb-1">
                <NumberTicker value={2.8} prefix="€" suffix="B" decimals={1} />
              </p>
              <p className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-espresso/65">Coastal Portfolio</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-navy font-semibold mb-1">
                <NumberTicker value={34} />
              </p>
              <p className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-espresso/65">Off-Market Sanctuaries</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-navy font-semibold mb-1">
                <NumberTicker value={100} suffix="%" />
              </p>
              <p className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-espresso/65">Discreet Representation</p>
            </div>
          </div>

          <div className="space-y-28">
            {trophyAssets.map((asset, index) => (
              <motion.div
                key={asset.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-20`}
              >
                <div className="w-full md:w-3/5">
                  {index === 0 ? (
                    <BorderBeamCard beamColor="#d97706" background="#ffffff" borderRadius="8px" className="shadow-lg">
                      <SpotlightCard spotlightColor="rgba(217, 119, 6, 0.16)" className="relative group cursor-pointer overflow-hidden rounded-md">
                        <Link to={`/property/${asset.id}`}>
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <img
                              src={asset.image}
                              alt={asset.title}
                              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                            />
                          </div>
                          <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-500" />
                        </Link>
                      </SpotlightCard>
                    </BorderBeamCard>
                  ) : (
                    <SpotlightCard spotlightColor="rgba(217, 119, 6, 0.18)" className="relative group cursor-pointer overflow-hidden rounded-md shadow-lg">
                      <Link to={`/property/${asset.id}`}>
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <img
                            src={asset.image}
                            alt={asset.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                          />
                        </div>
                        <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-500" />
                      </Link>
                    </SpotlightCard>
                  )}
                </div>

                <div className="w-full md:w-2/5 flex flex-col items-start pr-0 md:pr-8">
                  <span className="text-xs font-sans font-bold text-olive uppercase tracking-widest mb-3">{asset.location}</span>
                  <Link to={`/property/${asset.id}`} className="block group">
                    <h4 className="text-4xl font-serif text-navy mb-5 group-hover:text-ochre transition-colors">{asset.title}</h4>
                  </Link>
                  <p className="text-espresso/80 font-normal leading-relaxed mb-7 text-lg">
                    {asset.description}
                  </p>
                  <div className="font-serif text-2xl font-semibold text-navy mb-8">
                    {asset.price}
                  </div>
                  <Link
                    to={`/property/${asset.id}`}
                    className="group flex items-center space-x-4 text-sm font-bold tracking-wide uppercase text-navy hover:text-ochre transition-colors"
                  >
                    <span>Discover Estate</span>
                    <span className="w-12 h-[2px] bg-ochre group-hover:w-16 transition-all duration-300" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collector & Buyer Messages */}
      <section className="py-24 bg-white border-t border-navy/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <span className="inline-block text-xs font-sans font-bold text-olive uppercase tracking-[0.22em] mb-3">
            Clientele Perspectives
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-navy">Collector &amp; Buyer Messages</h2>
        </div>
        <InfiniteMovingCards
          items={buyerMessages}
          cardBg="#1e3a8a"
          borderColor="rgba(217, 119, 6, 0.4)"
          textColor="#ffffff"
          mutedColor="#dbeafe"
          accentColor="#fbbf24"
        />
      </section>

      {/* Off-Market Teaser */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-28 bg-espresso text-white text-center px-4"
      >
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-xs font-sans font-bold uppercase tracking-[0.22em] text-amber-300 mb-4">
            Private Mandates
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Beyond The Public Eye</h2>
          <p className="text-white/85 font-normal text-lg mb-10 text-balance leading-relaxed">
            Our most exceptional inventory never reaches the open market. Connect with our dedicated concierge team for discreet access to off-market coastal masterpieces.
          </p>
          <Link
            to="/atelier"
            className="inline-block border-2 border-amber-400 text-white px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-ochre hover:border-ochre transition-colors duration-300 rounded-sm"
          >
            Enter The Atelier
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
