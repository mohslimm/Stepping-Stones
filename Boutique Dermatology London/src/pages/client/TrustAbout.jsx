import { motion } from 'framer-motion';
import { Award, CheckCircle, ShieldCheck } from 'lucide-react';
import {
  BackgroundBeams,
  KineticText,
  NumberTicker,
  SpotlightCard,
  BorderBeamCard,
} from '../../components/KineticPrimitives';

export default function TrustAbout() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      
      {/* Header */}
      <div className="relative overflow-hidden py-24 text-center px-4 border-b border-foreground/10">
        <BackgroundBeams color="#b45309" secondaryColor="#1e3a2f" opacity={0.35} />
        <motion.div
          className="max-w-4xl mx-auto relative z-10"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl md:text-5xl font-serif mb-8">
            <KineticText text="Uncompromising" />{' '}
            <span className="italic text-primary">
              <KineticText text="Standards" delay={0.18} />
            </span>
          </h1>
          <p className="text-xl text-foreground/80 font-light leading-relaxed mb-10">
            At Harley Street Skin Bespoke, we operate at the intersection of medical integrity and aesthetic artistry. Our clinicians are globally recognized leaders in dermatologic science.
          </p>
          <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto pt-8 border-t border-foreground/15">
            <div>
              <div className="font-serif text-3xl text-foreground"><NumberTicker value={18} suffix="+" /></div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-foreground/60 mt-1">Years Clinical Practice</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-primary"><NumberTicker value={100} suffix="%" /></div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-foreground/60 mt-1">GMC &amp; CQC Compliant</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-foreground"><NumberTicker value={42} suffix="+" /></div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-foreground/60 mt-1">Peer Publications</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Profiles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div 
            className="aspect-[3/4] bg-cover bg-center relative" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1200&q=80')" }}
          >
            <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-gradient-to-tr from-background to-foreground/40" />
            <div className="absolute bottom-6 left-6 right-6 border border-foreground/20 p-6 bg-background/90 backdrop-blur-sm">
              <div className="text-primary font-serif italic text-2xl mb-1 flex justify-between items-center">
                <span>Dr. Evelyn Sinclair</span>
                <Award className="w-6 h-6 text-foreground/30" />
              </div>
              <div className="text-xs uppercase tracking-widest text-foreground/60 font-semibold mb-3">
                Medical Director & Founder
              </div>
              <hr className="border-foreground/10 mb-3" />
              <div className="text-sm font-light text-foreground/80">
                GMC Reference: 7192834
              </div>
            </div>
          </div>
          
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif mb-6">Pioneering Aesthetic Medicine</h2>
              <div className="prose prose-invert prose-p:text-foreground/80 prose-p:font-light">
                <p>
                  Dr. Sinclair trained at the prestigious St. John's Institute of Dermatology before establishing her private practice on Harley Street. She specializes in complex laser interventions and advanced facial profiling.
                </p>
                <p>
                  Recognized internationally, she frequently lectures on the application of bio-stimulatory injectables and serves on the advisory board for leading medical device manufacturers.
                </p>
              </div>
            </div>

            {/* Credentials / Badges */}
            <div>
              <h3 className="text-sm uppercase tracking-widest text-primary font-semibold mb-6">Credentials & Accreditation</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotlightCard spotlightColor="rgba(180, 83, 9, 0.14)" className="p-5 bg-foreground/5 border border-foreground/10 h-full">
                    <div className="flex items-start space-x-4">
                      <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <div className="font-serif text-lg mb-1">GMC Registered</div>
                        <p className="text-sm text-foreground/60 font-light">
                          All practitioners hold full registration with the General Medical Council.
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <BorderBeamCard beamColor="#b45309" background="#1e3a2f" borderRadius="2px" className="h-full">
                    <div className="flex items-start space-x-4 p-5 text-background">
                      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <div className="font-serif text-lg mb-1">CQC Regulated</div>
                        <p className="text-sm text-background/75 font-light">
                          Our clinical environment strictly adheres to Care Quality Commission standards.
                        </p>
                      </div>
                    </div>
                  </BorderBeamCard>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Press Features */}
      <div className="py-24 bg-foreground/5 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-sm uppercase tracking-widest text-primary font-semibold mb-12">Featured In The Press</h3>
          
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
            {/* Press Logos - simulated with typography for now */}
            <span className="text-4xl font-serif tracking-widest uppercase">Vogue</span>
            <span className="text-3xl font-serif tracking-widest uppercase italic">Tatler</span>
            <span className="text-2xl font-sans font-bold tracking-tighter uppercase">GQ UK</span>
            <span className="text-3xl font-serif uppercase">Bazaar</span>
          </div>
        </div>
      </div>
    </div>
  );
}
