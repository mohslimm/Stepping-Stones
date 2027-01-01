import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Microscope, Activity, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';
import {
  BackgroundBeams,
  KineticText,
  SpotlightCard,
  BorderBeamCard,
} from '../../components/KineticPrimitives';

const categories = [
  { id: 'medical', name: 'Medical Dermatology', icon: Microscope },
  { id: 'cosmetic', name: 'Cosmetic Dermatology', icon: Sparkles },
  { id: 'acne', name: 'Acne Clinic', icon: Activity },
  { id: 'cancer', name: 'Skin Cancer Screening', icon: ShieldCheck },
];

const treatments = {
  medical: [
    { title: 'Rosacea Management', desc: 'Comprehensive vascular mapping and multi-modality targeting of erythema.' },
    { title: 'Eczema & Psoriasis', desc: 'Biologic therapies and targeted phototherapy for chronic inflammatory modulation.' },
    { title: 'Hyperhidrosis', desc: 'Neuromodulator interventions for excessive sweating disorders.' },
  ],
  cosmetic: [
    { title: 'Bespoke Laser Resurfacing', desc: 'Dual-wavelength technology for profound structural remodeling.', isFeatured: true, href: '/treatment/laser-resurfacing' },
    { title: 'Cellular Injectables', desc: 'Advanced bio-stimulatory injectables to restore architecture.' },
    { title: 'Dermal Volumization', desc: 'Precision placement of hyaluronic acid for subtle, structural support.' },
    { title: 'Collagen Induction', desc: 'Medical micro-needling coupled with autologous growth factors.' },
  ],
  acne: [
    { title: 'Clinical Acne Resolution', desc: 'Systematic dismantling of acneogenic processes using medical interventions.' },
    { title: 'Scar Revision', desc: 'Subcision, TCA CROSS, and ablative fractional lasers for textural restoration.' },
  ],
  cancer: [
    { title: 'Full Body Mapping', desc: 'High-resolution sequential dermoscopy for early melanoma detection.' },
    { title: 'Mole Excision', desc: 'Surgical removal of atypical naevi with meticulous reconstructive closure.' },
  ],
};

export default function Discovery() {
  const [activeTab, setActiveTab] = useState('cosmetic');

  return (
    <div className="bg-background text-foreground min-h-screen pb-24">
      {/* Header */}
      <div className="relative overflow-hidden pt-24 pb-16 px-4 border-b border-foreground/10 mb-12">
        <BackgroundBeams color="#b45309" secondaryColor="#1e3a2f" opacity={0.35} />
        <motion.div
          className="max-w-7xl mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
            <KineticText text="Discovery &" />{' '}
            <span className="italic text-primary">
              <KineticText text="Intervention" delay={0.18} />
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-foreground/70 font-light leading-relaxed">
            Navigate our comprehensive suite of advanced clinical protocols. Each pathway is tailored to address specific dermatological concerns with unparalleled precision.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={clsx(
                  'flex items-center space-x-2 px-6 py-3 border transition-colors duration-300 font-sans tracking-wide text-sm',
                  isActive 
                    ? 'border-primary bg-primary/10 text-primary' 
                    : 'border-foreground/20 text-foreground/70 hover:border-foreground/50 hover:text-foreground'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments[activeTab].map((item, idx) => {
            const cardInner = (
              <Link 
                to={item.href || '/contact'} 
                className={clsx(
                  'group p-8 transition-all duration-300 flex flex-col h-full',
                  item.isFeatured
                    ? 'bg-[#1e3a2f] text-background'
                    : 'bg-foreground/5 border border-transparent hover:border-primary/30'
                )}
              >
                <div className="flex-1">
                  {item.isFeatured && (
                    <div className="mb-4 inline-flex bg-primary text-background px-3 py-1 text-[10px] uppercase tracking-widest font-semibold items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-background rounded-full"></span>
                      <span>Signature Protocol</span>
                    </div>
                  )}
                  <h4 className={clsx(
                    'text-2xl font-serif mb-4 transition-colors',
                    item.isFeatured ? 'text-background group-hover:text-primary' : 'text-foreground group-hover:text-primary'
                  )}>
                    {item.title}
                  </h4>
                  <p className={clsx(
                    'font-light text-sm leading-relaxed mb-8',
                    item.isFeatured ? 'text-background/85' : 'text-foreground/70'
                  )}>
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-primary font-serif italic tracking-wide mt-auto group-hover:pl-2 transition-all">
                  <span>{item.href ? 'Explore Protocol' : 'Enquire Now'}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );

            return (
              <motion.div
                key={`${activeTab}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                {item.isFeatured ? (
                  <BorderBeamCard beamColor="#b45309" background="#1e3a2f" borderRadius="2px" className="h-full shadow-xl">
                    {cardInner}
                  </BorderBeamCard>
                ) : (
                  <SpotlightCard spotlightColor="rgba(180, 83, 9, 0.14)" className="h-full">
                    {cardInner}
                  </SpotlightCard>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
