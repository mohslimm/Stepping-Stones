import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BackgroundBeams, InfiniteMovingCards, KineticText, LuxuryMarquee, NumberTicker, SpotlightCard, ParallaxLayer } from '../components/KineticPrimitives';

const patronMessages = [
  {
    quote: 'Their command of natural light, honed travertine, and custom Belgian oak millwork transformed our Amagansett compound into a quiet coastal gallery.',
    name: 'Victoria Sterling',
    role: 'Patron · Amagansett & Upper East Side',
  },
  {
    quote: 'As an architect, collaborating with their studio is effortless. They respect structural proportion while bringing extraordinary warmth to every room.',
    name: 'Julian Mercer, AIA',
    role: 'Founding Partner · Mercer Architecture, NYC',
  },
  {
    quote: 'From sourcing 18th-century French limestone mantels to turnkey art installation before Memorial Day, their execution is unmatched in the Hamptons.',
    name: 'David & Claire Kensington',
    role: 'Homeowners · Bridgehampton',
  },
  {
    quote: 'Every texture feels inevitable—linen, bronze, reclaimed white oak. The house breathes with the ocean air rather than competing with it.',
    name: 'Camille Deschamps',
    role: 'Art Advisor · Southampton & Paris',
  },
];

const Home = () => {
  const projects = [
    {
      id: 'amagansett-retreat',
      title: 'Amagansett Retreat',
      category: 'Oceanfront Estates',
      image: '/images/hamptons_oceanfront_estate_1771895629128.png',
    },
    {
      id: 'bridgehampton-barn',
      title: 'Bridgehampton Barn',
      category: 'Modern Barns',
      image: '/images/hamptons_modern_barn_kitchen_1771895643678.png',
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.16, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="overflow-hidden bg-travertine text-espresso">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/images/hamptons_living_room_hero_1771895658346.png"
            alt="Hamptons Living Room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/35 to-espresso/65" />
        </motion.div>
        <BackgroundBeams color="#a47e53" secondaryColor="#f6f1ea" opacity={0.35} />

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block text-xs uppercase tracking-[0.28em] font-semibold text-[#e6c9a5] mb-5"
          >
            East Hampton · Architectural Interiors
          </motion.span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight drop-shadow-md">
            <KineticText text="Transform Your Space" delay={0.18} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-2xl font-normal mb-12 max-w-2xl mx-auto tracking-wide text-travertine/95 drop-shadow"
          >
            Bespoke interior architecture for the most discerning Hamptons residences.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link
              to="/contact"
              className="bg-travertine text-espresso hover:bg-sand hover:text-white transition-all duration-300 text-base font-semibold tracking-wide px-8 py-4 rounded-8 shadow-lg"
            >
              Inquire About Design
            </Link>
            <Link
              to="/portfolio"
              className="text-white border-b-2 border-[#d8b78e] pb-1 hover:text-[#e6c9a5] transition-all text-sm uppercase tracking-widest font-semibold"
            >
              Curated Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      <LuxuryMarquee
        items={[
          'ARCHITECTURAL INTERIORS',
          'BESPOKE MILLWORK',
          'SOUTHAMPTON',
          'ART CURATION',
          'TURNKEY RESIDENCES',
        ]}
        background="#2c241e"
        color="#f6f1ea"
        borderColor="rgba(164, 126, 83, 0.35)"
        accentDot="#a47e53"
      />

      {/* Featured Projects */}
      <section className="section-padding bg-travertine">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row justify-between items-end mb-16"
          >
            <div>
              <p className="text-sand-dark uppercase tracking-[0.3em] text-xs font-bold mb-4">Portfolio</p>
              <h2 className="text-4xl md:text-5xl font-serif text-espresso">Curated Spaces</h2>
            </div>
            <Link
              to="/portfolio"
              className="group flex items-center space-x-2 text-espresso/80 hover:text-sand-dark transition-colors mt-8 md:mt-0 uppercase text-xs tracking-widest font-bold"
            >
              <span>View All Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 pb-12 border-b border-sand/20">
            <div>
              <p className="text-3xl md:text-4xl font-serif text-sand-dark mb-1">
                <NumberTicker value={42} suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-espresso/70">Hamptons Estates</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-sand-dark mb-1">
                <NumberTicker value={18} />
              </p>
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-espresso/70">Years of Craft</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-sand-dark mb-1">
                <NumberTicker value={120} suffix="+" />
              </p>
              <p className="text-xs uppercase tracking-[0.25em] font-semibold text-espresso/70">European Artisan Partners</p>
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="group cursor-pointer"
              >
                <SpotlightCard spotlightColor="rgba(164, 126, 83, 0.16)" className="rounded-8 p-2 -m-2">
                  <Link to={`/project/${project.id}`}>
                    <div className="aspect-[4/5] overflow-hidden rounded-8 mb-6 relative shadow-md">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/15 transition-colors duration-500" />
                    </div>
                    <p className="text-sand-dark text-xs uppercase tracking-widest font-bold mb-2">{project.category}</p>
                    <h3 className="text-2xl font-serif text-espresso group-hover:text-sand-dark transition-colors">{project.title}</h3>
                  </Link>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <ParallaxLayer offset={35} className="relative">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="aspect-[3/4] rounded-8 overflow-hidden shadow-lg">
                  <img
                    src="/images/hamptons_living_room_hero_1771895658346.png"
                    alt="Design Details"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-travertine border border-sand/25 rounded-8 -z-10" />
              </motion.div>
            </ParallaxLayer>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="text-sand-dark uppercase tracking-[0.3em] text-xs font-bold mb-6">Our Philosophy</p>
              <h2 className="text-4xl md:text-5xl font-serif text-espresso mb-8">Light, Texture, <br /> &amp; Timelessness</h2>
              <p className="text-espresso/80 text-lg mb-10 leading-relaxed font-normal">
                We believe a home should be a sanctuary—a reflection of the soul and a response to the environment. Our designs prioritize warm travertine, natural light, curated textures, and an effortless blend of historic charm and modern living.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-travertine border border-sand/30 flex items-center justify-center text-sand-dark flex-shrink-0">
                    <Star size={18} fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-espresso mb-1.5">Bespoke Sourcing</h4>
                    <p className="text-sm text-espresso/75">Every piece is hand-selected from European artisans and local craftsmen.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-travertine border border-sand/30 flex items-center justify-center text-sand-dark flex-shrink-0">
                    <Star size={18} fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-espresso mb-1.5">Natural Materials</h4>
                    <p className="text-sm text-espresso/75">We celebrate the raw beauty of travertine, reclaimed oak, and Belgian linen.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Patron & Architect Messages */}
      <section className="section-padding bg-travertine">
        <div className="container mx-auto px-6 mb-12 text-center">
          <p className="text-sand-dark uppercase tracking-[0.3em] text-xs font-bold mb-4">Collaborations</p>
          <h2 className="text-4xl md:text-5xl font-serif text-espresso">Patron &amp; Architect Messages</h2>
        </div>
        <InfiniteMovingCards
          items={patronMessages}
          cardBg="#2c241e"
          borderColor="rgba(164, 126, 83, 0.35)"
          textColor="#f6f1ea"
          mutedColor="#d6ccc2"
          accentColor="#c9a87c"
        />
      </section>
    </div>
  );
};

export default Home;
