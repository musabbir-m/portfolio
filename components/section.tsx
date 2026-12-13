'use client';

import { ReactNode, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, SplitText, useIsoLayoutEffect } from '@/lib/gsap';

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

/** Numbered section header: mono index, big animated name, optional tagline. */
export function SectionHeading({
  number,
  title,
  tagline,
  id,
}: {
  number: string;
  title: string;
  tagline?: string;
  id: string;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    const split = titleRef.current
      ? new SplitText(titleRef.current, { type: 'words', mask: 'words' })
      : null;

    let tween: gsap.core.Tween | undefined;
    if (split?.words) {
      tween = gsap.fromTo(split.words, { yPercent: 110 }, {
        yPercent: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }

    return () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split?.revert();
    };
  }, []);

  return (
    <div className="border-t border-line pt-6">
      <motion.span
        className="font-mono-label text-cobalt"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {number}
      </motion.span>
      <h2 ref={titleRef} className="text-section mt-3">
        {title}
        <span className="text-cobalt">.</span>
      </h2>
      {tagline && (
        <motion.p
          className="mt-3 max-w-xl text-muted"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
        >
          {tagline}
        </motion.p>
      )}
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
