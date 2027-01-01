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
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`;

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      style={{
        position: 'relative',
        overflow: 'hidden',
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
