'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import dmaabrurHero from '@/data/dmaabrur-hero.jpeg';
import { Reveal } from '@/components/section';

/** Case study: DM Alumni Association (dmaabrur.org). */
export default function DmaabrurCaseStudy() {
  return (
    <main id="main" className="pt-24">
      <article className="mx-auto max-w-[1200px] px-5 pb-24 md:px-8">
        <Reveal>
          <a
            href="/#work"
            className="inline-flex items-center gap-2 font-mono-label text-muted transition-colors duration-200 hover:text-ink"
          >
            <ArrowLeft size={14} />
            Back to work
          </a>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-10 font-mono-label text-cobalt">
            Case Study · Web Design &amp; Development
          </p>
          <h1 className="text-h2 mt-4 max-w-4xl md:text-6xl">
            DM Alumni Association — resilience in every wave.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">
            The official platform of the Disaster Management Alumni Association (BURU): one home
            for ten cohorts of graduates — responders, researchers, and community leaders —
            spread across more than eight countries.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://www.dmaabrur.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-cobalt px-7 text-sm font-semibold text-accent-ink transition-transform duration-200 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              Visit live site
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 overflow-hidden rounded-lg border border-line">
            <Image
              src={dmaabrurHero}
              alt="DM Alumni Association homepage hero"
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {[
              ['10', 'Cohorts since 2011'],
              ['500+', 'Alumni network members'],
              ['8+', 'Countries served'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="text-3xl font-extrabold tracking-tight text-cobalt md:text-4xl">
                  {value}
                </dt>
                <dd className="mt-1 font-mono-label text-muted normal-case">{label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-h2">The challenge</h2>
              <p className="mt-5 leading-relaxed text-muted">
                Since the first batch in 2011, the Disaster Management programme at BURU has
                graduated ten cohorts — but they had no shared home. Alumni were scattered across
                humanitarian agencies, government bodies, research institutions, and grassroots
                organisations worldwide, with no directory, no mentorship loop, and no way to
                find each other again.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                The newly founded alumni association needed a platform that could carry its
                identity — &ldquo;resilience in every wave&rdquo; — while staying simple enough
                for every batch, from the pioneers of 2011-12 to the newest graduates.
              </p>
            </div>
            <div>
              <h2 className="text-h2">What I built</h2>
              <p className="mt-5 leading-relaxed text-muted">
                I designed and developed the association&apos;s website end to end: a Next.js
                platform with a batch-showcase hero, a ten-cohort directory, an events programme,
                and membership with sign-in and registration.
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-4 leading-relaxed text-muted">
                <li>Batch showcase: all ten cohorts, their photos, sessions, and mottos</li>
                <li>Alumni directory organised by batch and graduation year</li>
                <li>Events: summits, field workshops, and research symposiums</li>
                <li>Membership: mentorship matching, job board, newsletter, voting rights</li>
                <li>Light and dark themes with the association&apos;s visual identity</li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 border-t border-line pt-8">
            <h2 className="text-h2">Impact</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
              The platform now anchors a network of 10 cohorts and 500+ alumni members serving
              communities in more than eight countries — from urban flood zones to remote
              earthquake-affected valleys — keeping the bond between batches alive and passing
              field knowledge from one cohort to the next.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line px-2.5 py-1 font-mono-label normal-case"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
            <a
              href="/#work"
              className="inline-flex items-center gap-2 font-mono-label text-muted transition-colors duration-200 hover:text-ink"
            >
              <ArrowLeft size={14} />
              Back to work
            </a>
            <a
              href="https://www.dmaabrur.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold"
            >
              dmaabrur.org
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </article>
    </main>
  );
}
