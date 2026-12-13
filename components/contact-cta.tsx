'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Copy, Check, Github, Linkedin, Youtube, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { site } from '@/data/site';
import { Reveal, Section, SectionHeading } from '@/components/section';
import { BalloonIcon, type BalloonLink } from '@/components/balloon-icon';
import { gsap, SplitText, useIsoLayoutEffect } from '@/lib/gsap';

/** Big contact CTA with copy-email toast and social links. */
export function ContactCta() {
  const [copied, setCopied] = useState(false);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    const split = headlineRef.current
      ? new SplitText(headlineRef.current, { type: 'words', mask: 'words' })
      : null;

    let tween: gsap.core.Tween | undefined;
    if (split?.words) {
      tween = gsap.fromTo(split.words, { yPercent: 110 }, {
        yPercent: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: headlineRef.current,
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

  const balloonLinks: BalloonLink[] = [
    { label: 'GitHub', href: site.socials.github, icon: <Github size={22} />, external: true },
    { label: 'LinkedIn', href: site.socials.linkedin, icon: <Linkedin size={22} />, external: true },
    { label: 'YouTube', href: site.socials.youtube, icon: <Youtube size={22} />, external: true },
    { label: 'Email', href: `mailto:${site.email}`, icon: <Mail size={22} /> },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy — email is ' + site.email);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading id="contact" number="06" title="Contact" />
      <h2 ref={headlineRef} className="text-h2 mt-12 max-w-3xl md:text-6xl">Let&apos;s work together.</h2>
      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-cobalt px-6 text-sm font-semibold text-accent-ink transition-transform duration-200 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-ink px-6 text-sm font-semibold transition-colors duration-200 hover:bg-ink hover:text-background"
          >
            Open mail app
            <ArrowUpRight size={16} />
          </a>
        </div>
        {/* Balloon contact links: icons hang on colored threads from a top rail */}
        <div className="relative mt-20 border-t border-line pt-0" style={{ ['--balloon-height' as string]: '150px' }}>
          <div
            className="absolute left-0 right-0 top-0 border-t border-line"
            aria-hidden="true"
          />
          <ul className="flex flex-wrap items-start justify-start gap-x-12 gap-y-8 pt-0 md:gap-x-20">
            {balloonLinks.map((link, i) => (
              <li key={link.label}>
                <BalloonIcon link={link} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

/** Simple footer. */
export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 md:px-8">
        <p className="font-mono-label text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="font-mono-label text-muted">{site.monoRow}</p>
      </div>
    </footer>
  );
}
