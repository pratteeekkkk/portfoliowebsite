import { motion } from 'framer-motion';

// Spring config presets
const SPRING_SOFT   = { type: 'spring', stiffness: 60,  damping: 18 };
const SPRING_SNAPPY = { type: 'spring', stiffness: 100, damping: 20 };
const SPRING_BOUNCY = { type: 'spring', stiffness: 140, damping: 14 };

/* ── Fade up (default for sections) ── */
export function FadeUp({ children, delay = 0, style = {}, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...SPRING_SOFT, delay }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Fade in ── */
export function FadeIn({ children, delay = 0, style = {}, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Slide in from left ── */
export function SlideLeft({ children, delay = 0, style = {}, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...SPRING_SNAPPY, delay }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Slide in from right ── */
export function SlideRight({ children, delay = 0, style = {}, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...SPRING_SNAPPY, delay }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Scale pop (for cards, badges) ── */
export function ScalePop({ children, delay = 0, style = {}, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...SPRING_BOUNCY, delay }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger container — wraps children with cascading delays ── */
export function StaggerContainer({ children, staggerDelay = 0.08, style = {}, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden:  {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger item (use inside StaggerContainer) ── */
export function StaggerItem({ children, style = {}, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden:  { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition: SPRING_SOFT },
      }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Hover lift (wraps any element with hover spring) ── */
export function HoverLift({ children, style = {}, className = '', onClick }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_BOUNCY}
      style={style} className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

/* ── Section title animator ── */
export function AnimTitle({ children, style = {}, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}
