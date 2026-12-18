import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, var(--accent-primary) 0%, var(--accent-secondary) 55%, var(--accent-highlight) 100%)',
      }}
    />
  );
}
