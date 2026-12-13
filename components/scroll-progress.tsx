'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin cobalt scroll-progress bar fixed at the top. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      className="scroll-progress w-full origin-left"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
