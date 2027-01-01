import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ArrowUpRight } from 'lucide-react';
import {
  KineticText,
  LuxuryMarquee,
  NumberTicker,
  SpotlightCard,
  BorderBeamCard,
  ParallaxLayer,
  BackgroundBeams,
  InfiniteMovingCards,
} from '../../components/KineticPrimitives';

const treatmentsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const treatmentCardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <motion.section
        className="relative min-h-[72vh] flex items-center py-12 lg:py-16 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <BackgroundBeams color="#b45309" secondaryColor="#1e3a2f" opacity={0.35} />
          {/* Abstract elegant background element */}
          <ParallaxLayer offset={35} className="w-full h-full">
            <div
              className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-cover bg-center transform translate-x-1/4 skew-x-12 opacity-20 mix-blend-multiply"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80')" }}
            />
          </ParallaxLayer>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8 flex flex-col items-start">
            <div className="inline-flex items-center space-x-2 text-primary font-serif uppercase tracking-widest text-sm mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>Harley Street, London</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.1] mb-8">
              <KineticText text="Bespoke Dermatology for the" /> <br />
              <span className="italic text-primary font-serif">
                <KineticText text="Discerning Client" delay={0.22} />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-2xl font-light leading-relaxed mb-10">
              Where classic British elegance converges with the frontier of modern clinical science. 
              We curate unparalleled skin health protocols uniquely tailored to your genetic signature.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <Link 
                to="/discovery" 
                className="group flex items-center space-x-3 bg-transparent border-b border-foreground pb-2 hover:border-primary transition-colors text-lg"
              >
                <span className="font-serif italic tracking-wide group-hover:text-primary transition-colors">Discover Our Treatments</span>
                <ArrowRight className="w-5 h-5 group-hover:text-primary transition-colors" />
              </Link>
            </div>

            {/* Kinetic Clinical Metrics */}
            <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-8 border-t border-foreground/15 w-full max-w-xl">
              <div>
                <div className="font-serif text-2xl sm:text-3xl text-foreground">
                  <NumberTicker value={18} suffix="+" />
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/70 mt-1 font-medium">Years on Harley St</div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl text-primary">
                  <NumberTicker value={14} suffix="k+" />
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/70 mt-1 font-medium">Bespoke Protocols</div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl text-foreground">
                  <NumberTicker value={99.4} decimals={1} suffix="%" />
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-foreground/70 mt-1 font-medium">Clinical Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Floating Book Skin Assessment Card */}
          <motion.div
            className="lg:col-span-4 mt-8 lg:mt-0 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <BorderBeamCard beamColor="#b45309" background="#1e3a2f" borderRadius="2px" className="shadow-2xl relative z-20">
              <div className="text-background p-8 sm:p-10 border-t-4 border-[#d97706]">
                <h3 className="font-serif text-2xl mb-4 tracking-wide text-background">Consultation</h3>
                <p className="text-background/90 font-light mb-8 leading-relaxed text-sm">
                  Begin your bespoke journey. Our clinicians will analyze your skin profile utilizing advanced diagnostic imaging to craft your tailored program.
                </p>
                <Link
                  to="/contact"
                  className="w-full flex items-center justify-between bg-primary text-[#f7f6f2] px-6 py-4 uppercase tracking-wider text-sm font-semibold hover:bg-primary-hover transition-colors group"
                >
                  <span>Book Skin Assessment</span>
                  <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </BorderBeamCard>
            {/* Decorative offset block */}
            <div className="absolute top-4 -right-4 w-full h-full border border-foreground/25 z-10 hidden lg:block" />
          </motion.div>
        </div>
      </motion.section>

      <LuxuryMarquee
        items={[
          'HARLEY STREET',
          'CLINICAL LASER',
          'CELLULAR REGENERATION',
          'BESPOKE FORMULATIONS',
          'MAYFAIR',
        ]}
        color="#f7f6f2"
        background="#1e3a2f"
        borderColor="rgba(180, 83, 9, 0.35)"
        accentDot="#b45309"
      />

      {/* Renowned Treatments Section */}
      <motion.section
        className="py-16 lg:py-20 bg-foreground/[0.04] relative border-t border-foreground/10"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-sm uppercase tracking-widest text-primary font-sans font-semibold mb-3">Portfolio</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-foreground">Renowned <span className="italic">Treatments</span></h3>
            </div>
            <Link to="/discovery" className="hidden md:flex items-center space-x-2 text-foreground/80 hover:text-primary transition-colors mt-6 md:mt-0 font-medium">
              <span className="uppercase text-xs tracking-widest">View All Protocols</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={treatmentsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
          >
            {/* Treatment Card 1 */}
            <motion.div variants={treatmentCardVariants}>
              <SpotlightCard spotlightColor="rgba(180, 83, 9, 0.14)" className="h-full bg-background border border-foreground/10 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <Link to="/treatment/laser-resurfacing" className="block h-full group p-8">
                  <div
                    className="h-48 mb-6 overflow-hidden relative bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80')" }}
                  >
                    <div className="absolute inset-0 bg-foreground/20 group-hover:opacity-0 transition-opacity duration-700" />
                    <div className="absolute bottom-4 left-4 bg-foreground text-background px-3 py-1 text-xs uppercase tracking-widest font-semibold flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#f59e0b] rounded-full"></span>
                      <span>Featured</span>
                    </div>
                  </div>
                  <h4 className="text-2xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors">Bespoke Laser Resurfacing</h4>
                  <p className="text-foreground/80 font-light text-sm line-clamp-3 mb-6">
                    A precision-engineered protocol utilizing dual-wavelength technology for profound structural remodeling and tonal correction.
                  </p>
                  <div className="flex items-center space-x-2 text-primary text-sm uppercase tracking-wider font-semibold relative overflow-hidden">
                    <span>Explore Protocol</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </SpotlightCard>
            </motion.div>

            {/* Treatment Card 2 */}
            <motion.div variants={treatmentCardVariants}>
              <SpotlightCard spotlightColor="rgba(180, 83, 9, 0.14)" className="h-full bg-background border border-foreground/10 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <Link to="/discovery" className="block h-full group p-8">
                  <div
                    className="h-48 mb-6 overflow-hidden relative bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80')" }}
                  >
                    <div className="absolute inset-0 bg-foreground/20 group-hover:opacity-0 transition-opacity duration-700" />
                  </div>
                  <h4 className="text-2xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors">Cellular Injectables</h4>
                  <p className="text-foreground/80 font-light text-sm line-clamp-3 mb-6">
                    Advanced bio-stimulatory injectables designed to restore architecture and stimulate endogenous collagen production.
                  </p>
                  <div className="flex items-center space-x-2 text-primary text-sm uppercase tracking-wider font-semibold">
                    <span>Explore Protocol</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </SpotlightCard>
            </motion.div>

            {/* Treatment Card 3 */}
            <motion.div variants={treatmentCardVariants}>
              <SpotlightCard spotlightColor="rgba(180, 83, 9, 0.14)" className="h-full bg-background border border-foreground/10 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <Link to="/discovery" className="block h-full group p-8">
                  <div
                    className="h-48 mb-6 overflow-hidden relative bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80')" }}
                  >
                    <div className="absolute inset-0 bg-foreground/20 group-hover:opacity-0 transition-opacity duration-700" />
                  </div>
                  <h4 className="text-2xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors">Clinical Acne Resolution</h4>
                  <p className="text-foreground/80 font-light text-sm line-clamp-3 mb-6">
                    Medical-grade interventions combined with targeted topicals to systematically dismantle acneogenic processes.
                  </p>
                  <div className="flex items-center space-x-2 text-primary text-sm uppercase tracking-wider font-semibold">
                    <span>Explore Protocol</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </SpotlightCard>
            </motion.div>
          </motion.div>
          
          <div className="mt-12 md:hidden">
            <Link to="/discovery" className="flex items-center justify-center space-x-2 text-foreground/70 hover:text-primary transition-colors border border-foreground/20 px-6 py-4">
              <span className="uppercase text-sm tracking-widest">View All Protocols</span>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Quote / Ethos Section */}
      <motion.section className="py-24 bg-background relative overflow-hidden" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 'some' }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
        <div className="absolute right-0 bottom-0 text-[20rem] font-serif text-foreground/[0.04] leading-none select-none pointer-events-none -mr-20 -mb-10">
          "
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Star className="w-8 h-8 text-primary mx-auto mb-8" />
          <p className="text-3xl md:text-5xl font-serif leading-tight text-foreground italic tracking-wide">
            "We do not chase trends. We practice evidence-based medical aesthetics to deliver timeless, foundational skin health."
          </p>
          <div className="mt-10 uppercase tracking-widest text-sm font-semibold text-foreground/75">
            Dr. Evelyn Sinclair, Medical Director
          </div>
        </div>
      </motion.section>

      {/* Patient & Clinician Messages Section */}
      <section className="py-16 lg:py-20 bg-foreground/[0.03] border-t border-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-primary font-semibold mb-2">
            Harley Street Dispatches
          </p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground">
            Patient &amp; Clinician Messages
          </h2>
        </div>
        <InfiniteMovingCards
          items={[
            {
              quote: "After years of reactive sensitivity, Dr. Sinclair's cellular barrier protocol restored clarity and calm within six weeks.",
              name: "Lady Victoria H.",
              role: "Bespoke Barrier & Laser Client, Mayfair",
            },
            {
              quote: "Every diagnostic session begins with high-resolution dermal imaging so our formulations evolve with your skin's biology.",
              name: "Dr. Alistair Vance",
              role: "Lead Consultant Dermatologist, Harley Street",
            },
            {
              quote: "The dual-wavelength resurfacing delivered luminous tone without compromising downtime before our summer gallery season.",
              name: "Claire M.",
              role: "Laser Resurfacing Patient, Belgravia",
            },
            {
              quote: "Discretion, clinical rigour, and an unhurried consultation ethos set this practice apart from anywhere else in London.",
              name: "Jonathan P.",
              role: "Private Dermatology Member, Knightsbridge",
            },
          ]}
          cardBg="#1e3a2f"
          borderColor="rgba(180, 83, 9, 0.35)"
          textColor="#f7f6f2"
          mutedColor="#d1d5db"
          accentColor="#f59e0b"
        />
      </section>
    </div>
  );
}
