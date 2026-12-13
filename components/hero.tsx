'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { site } from '@/data/site';
import { EASE } from '@/components/section';
import { gsap, SplitText, useIsoLayoutEffect } from '@/lib/gsap';

/** Wraps a line in an overflow-hidden mask for the slide-up reveal. */
function MaskedLine({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span className="reveal-mask">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const split = nameRef.current
      ? new SplitText(nameRef.current, { type: 'chars', mask: 'chars' })
      : null;

    if (split?.chars) {
      gsap.fromTo(split.chars, { yPercent: 110 }, {
        yPercent: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.04,
        delay: 0.1,
      });
    }

    let parallax: gsap.core.Tween | undefined;
    if (parallaxRef.current) {
      gsap.set(parallaxRef.current, { scale: 1.12 });
      parallax = gsap.fromTo(parallaxRef.current, { yPercent: -5 }, {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: parallaxRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    return () => {
      split?.revert();
      parallax?.scrollTrigger?.kill();
      parallax?.kill();
      if (parallaxRef.current) gsap.set(parallaxRef.current, { clearProps: 'transform' });
    };
  }, []);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 } as const,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center pt-24">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <motion.p {...fade(0.1)} className="font-mono-label text-muted">
            {site.monoRow}
          </motion.p>

          <h1 ref={nameRef} className="text-display mt-6">
            {site.name}
            <span className="text-cobalt">.</span>
          </h1>

          <div className="mt-8 max-w-2xl">
            <MaskedLine delay={0.3}>
              <p className="text-xl leading-relaxed text-muted md:text-2xl">{site.tagline}</p>
            </MaskedLine>
          </div>

          <motion.div {...fade(0.55)} className="mt-10 flex flex-wrap gap-4">
          <a
            href="#work"
            className="inline-flex h-12 items-center rounded-lg bg-cobalt px-7 text-sm font-semibold text-accent-ink transition-transform duration-200 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            View projects
          </a>
          <a
            href="#research"
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-ink px-7 text-sm font-semibold transition-colors duration-200 hover:bg-ink hover:text-background"
          >
            Read the research
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
        </div>

        {/* Portrait — swap photoUrl in data/site.ts */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
          className="relative mx-auto w-full max-w-[320px] lg:max-w-none"
        >
          <div className="overflow-hidden rounded-lg border border-line grayscale">
            <div ref={parallaxRef} className="will-change-transform">
              <Image
                src={site.photoUrl}
                alt={site.name + ' — portrait'}
                priority
                className="h-auto w-full object-cover transition-transform duration-500 ease-out-expo hover:scale-[1.03]"
              />
            </div>
          </div>
          <p className="mt-3 text-right font-mono-label text-muted">{site.photoCaption}</p>
          {/* cobalt frame offset for editorial feel */}
          <span
            aria-hidden="true"
            className="absolute -right-3 -top-3 -z-10 hidden h-full w-full rounded-lg border-2 border-cobalt sm:block"
          />
        </motion.div>
      </div>

      <motion.a
        href="#work"
        aria-label="Scroll to projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6, ease: EASE }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-ink"
      >
        <motion.span
          className="block"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} />
        </motion.span>
      </motion.a>
    </section>
  );
}
