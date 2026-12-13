'use client';

import { useRef } from 'react';
import { experience } from '@/data/experience';
import { Reveal, Section, SectionHeading } from '@/components/section';
import { gsap, useIsoLayoutEffect } from '@/lib/gsap';

/** Vertical timeline of roles. */
export function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const line = track.querySelector<HTMLElement>('[data-timeline-line]');
    const items = Array.from(track.querySelectorAll<HTMLElement>('[data-timeline-item]'));
    const tweens: gsap.core.Tween[] = [];

    if (line) {
      gsap.set(line, { scaleY: 0 });
      tweens.push(gsap.to(line, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top 70%',
          end: 'bottom 85%',
          scrub: 0.4,
        },
      }));
    }

    items.forEach((item, i) => {
      const node = item.querySelector<HTMLElement>('[data-timeline-node]');
      if (!node) return;
      tweens.push(gsap.fromTo(node, { scale: 0, opacity: 0 }, {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: 'expo.out',
        delay: 0.08 * i + ((i * 13) % 7) * 0.01,
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }));
    });

    return () => {
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
      if (line) gsap.set(line, { clearProps: 'transform' });
    };
  }, []);

  return (
    <Section id="experience">
      <SectionHeading
        id="experience"
        number="01"
        title="Experience"
        tagline="Where I've worked, and what I did there."
      />
      <div ref={trackRef} className="relative mt-12 border-l border-line pl-8 md:pl-12">
        {/* progress line drawn over the static track as the section scrolls */}
        <span
          data-timeline-line
          className="absolute -left-px top-0 h-full w-px origin-top bg-cobalt"
          aria-hidden="true"
        />
        {experience.map((item, i) => (
          <Reveal key={item.company} delay={i * 0.08}>
            <div data-timeline-item className="relative pb-14 last:pb-0">
              {/* node */}
              <span
                data-timeline-node
                className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-cobalt md:-left-[53px]"
                aria-hidden="true"
              />
              <p className="font-mono-label text-muted">
                {item.period} · {item.duration}
              </p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight md:text-2xl">
                {item.role} — {item.company}
              </h3>
              {item.product && (
                <p className="mt-1 text-sm text-muted">{item.product}</p>
              )}
              <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted md:text-base">
                {item.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
