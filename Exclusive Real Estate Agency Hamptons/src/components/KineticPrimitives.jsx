import { useRef, useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useInView,
  animate,
} from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * 1. ScrollProgressBar (Motion Primitives)
 * Silky spring-physics scroll progress hairline fixed at the top of the viewport.
 */
export function ScrollProgressBar({ color = '#c5a059', height = 3 }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: `${height}px`,
        background: color,
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}

/**
 * 2. SpotlightCard (Aceternity UI pattern)
 * Tracks cursor position with useMotionValue + useMotionTemplate for a smooth radial spotlight.
 */
export function SpotlightCard({
  children,
  spotlightColor = 'rgba(197, 160, 89, 0.16)',
  className = '',
  style = {},
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotXRaw = useMotionValue(0);
  const rotYRaw = useMotionValue(0);
  const rotateX = useSpring(rotXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotYRaw, { stiffness: 260, damping: 24 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    const px = (x / rect.width - 0.5) * 2;
    const py = (y / rect.height - 0.5) * 2;
    rotXRaw.set(-py * 5.5);
    rotYRaw.set(px * 5.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotXRaw.set(0);
    rotYRaw.set(0);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`;

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -6, scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      style={{
        position: 'relative',
        overflow: 'hidden',
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
        ...style,
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.25s ease',
          zIndex: 1,
        }}
      />
      <div style={{ position: 'relative', zIndex: 2, height: '100%' }}>
        {children}
      </div>
    </motion.div>
  );
}

/**
 * 3. BorderBeamCard (Magic UI pattern)
 * Animated rotating conic-gradient light beam tracing the card perimeter.
 */
export function BorderBeamCard({
  children,
  beamColor = '#c5a059',
  background = '#0d0e17',
  borderRadius = '16px',
  className = '',
  style = {},
}) {
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        padding: '1.5px',
        borderRadius,
        overflow: 'hidden',
        ...style,
      }}
    >
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: '-120%',
          background: `conic-gradient(from 0deg, transparent 0deg 290deg, ${beamColor} 340deg, transparent 360deg)`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'relative',
          background,
          borderRadius: `calc(${borderRadius} - 1.5px)`,
          height: '100%',
          zIndex: 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * 4. KineticText (Motion Primitives BlurFade word-by-word reveal)
 */
export function KineticText({ text = '', className = '', style = {}, delay = 0 }) {
  const words = text.split(' ');
  return (
    <span className={className} style={{ display: 'inline', ...style }}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55,
            delay: delay + idx * 0.055,
            ease: EASE,
          }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * 5. NumberTicker (Magic UI animated metric counter)
 */
export function NumberTicker({ value = 0, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * 6. LuxuryMarquee (Magic UI infinite smooth credential ticker)
 */
export function LuxuryMarquee({
  items = [],
  color = 'rgba(255,255,255,0.75)',
  background = 'rgba(0,0,0,0.35)',
  borderColor = 'rgba(255,255,255,0.12)',
  accentDot = '#c5a059',
}) {
  const track = [...items, ...items];
  return (
    <div
      style={{
        overflow: 'hidden',
        width: '100%',
        background,
        borderTop: `1px solid ${borderColor}`,
        borderBottom: `1px solid ${borderColor}`,
        padding: '0.9rem 0',
      }}
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2.5rem',
          width: 'max-content',
          whiteSpace: 'nowrap',
        }}
      >
        {track.map((item, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '9999px',
                background: accentDot,
                display: 'inline-block',
              }}
            />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * 7. ParallaxLayer (Scroll-linked depth via useScroll + useTransform)
 */
export function ParallaxLayer({ children, offset = 40, className = '', style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className} style={{ position: 'relative', ...style }}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * 8. BackgroundBeams (Aceternity UI converging SVG light beams + Aurora ambient glow)
 */
export function BackgroundBeams({ color = '#c5a059', secondaryColor = '#3b82f6', opacity = 0.45 }) {
  const paths = [
    'M-120 80 C 220 180, 480 60, 820 260 T 1560 140',
    'M-80 240 C 300 120, 560 360, 940 190 T 1580 340',
    'M-100 420 C 260 300, 620 480, 1020 310 T 1600 460',
    'M180 -40 C 380 220, 640 180, 880 540',
    'M680 -40 C 760 200, 980 260, 1220 560',
  ];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Drifting Aurora Glow 1 */}
      <motion.div
        animate={{
          x: ['-6%', '6%', '-6%'],
          y: ['-4%', '5%', '-4%'],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-18%',
          left: '12%',
          width: '55%',
          height: '65%',
          borderRadius: '9999px',
          background: `radial-gradient(circle, ${color}26 0%, transparent 70%)`,
          filter: 'blur(60px)',
        }}
      />
      {/* Drifting Aurora Glow 2 */}
      <motion.div
        animate={{
          x: ['5%', '-5%', '5%'],
          y: ['4%', '-5%', '4%'],
          scale: [1.08, 0.96, 1.08],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '8%',
          width: '50%',
          height: '60%',
          borderRadius: '9999px',
          background: `radial-gradient(circle, ${secondaryColor}1f 0%, transparent 70%)`,
          filter: 'blur(70px)',
        }}
      />
      {/* Converging Animated SVG Light Beams */}
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity }}
      >
        <defs>
          <linearGradient id="beam-grad-a" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="50%" stopColor={color} stopOpacity="0.9" />
            <stop offset="100%" stopColor={secondaryColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="url(#beam-grad-a)"
            strokeWidth={i % 2 === 0 ? '1.6' : '1.1'}
            initial={{ pathLength: 0.25, pathOffset: 0, opacity: 0.25 }}
            animate={{ pathOffset: [0, 1], opacity: [0.2, 0.85, 0.2] }}
            transition={{
              duration: 7 + i * 1.8,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.6,
            }}
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * 9. InfiniteMovingCards (Aceternity UI Client Testimonials & Executive Messages)
 */
export function InfiniteMovingCards({
  items = [],
  cardBg = 'rgba(15, 17, 26, 0.85)',
  borderColor = 'rgba(197, 160, 89, 0.28)',
  textColor = '#f8fafc',
  mutedColor = '#94a3b8',
  accentColor = '#c5a059',
}) {
  const track = [...items, ...items];
  return (
    <div
      style={{
        overflow: 'hidden',
        width: '100%',
        padding: '1rem 0',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        style={{
          display: 'flex',
          gap: '1.5rem',
          width: 'max-content',
        }}
      >
        {track.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            style={{
              width: '360px',
              flexShrink: 0,
              padding: '1.75rem',
              borderRadius: '16px',
              background: cardBg,
              border: `1px solid ${borderColor}`,
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <p
              style={{
                fontSize: '0.94rem',
                lineHeight: 1.65,
                color: textColor,
                fontStyle: 'italic',
                margin: 0,
              }}
            >
              “{item.quote}”
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${borderColor}`, paddingTop: '0.9rem' }}>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: textColor }}>{item.name}</div>
                <div style={{ fontSize: '0.75rem', color: mutedColor, letterSpacing: '0.04em' }}>{item.role}</div>
              </div>
              <span style={{ fontSize: '0.7rem', color: accentColor, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>
                Verified
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
