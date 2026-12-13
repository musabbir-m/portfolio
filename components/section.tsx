'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade-and-translate-up on scroll into view, once. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Numbered section header with thin divider, e.g. "01 / Work". */
export function SectionHeading({
  number,
  title,
  id,
}: {
  number: string;
  title: string;
  id: string;
}) {
  return (
    <div className="border-t border-line pt-6">
      <div className="flex items-baseline gap-4">
        <motion.span
          className="font-mono-label text-cobalt"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {number}
        </motion.span>
        <span className="reveal-mask">
          <motion.h2
            className="text-h2 uppercase"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
          >
            {title}
          </motion.h2>
        </span>
      </div>
    </div>
  );
}

/** Full-width section wrapper with the shared max width. */
export function Section({
  id,
  children,
  className = '',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        {children}
      </div>
    </section>
  );
}
