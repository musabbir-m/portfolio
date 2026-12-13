import { featuredPublication } from '@/data/research';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Section, SectionHeading } from '@/components/section';

export function Research() {
  return (
    <Section id="research">
      <SectionHeading
        id="research"
        number="03"
        title="Research"
        tagline="Peer-reviewed research in disaster management."
      />
      <Reveal delay={0.1}>
        <article className="mt-12 rounded-lg border border-line p-8 md:p-12">
          <span className="inline-flex items-center gap-2 rounded-md border border-line px-2.5 py-1 font-mono-label">
            Peer-reviewed
          </span>
          <h3 className="mt-6 max-w-3xl text-2xl font-extrabold tracking-tight md:text-3xl">
            {featuredPublication.title}
          </h3>
          <p className="mt-3 font-mono-label text-muted">
            {featuredPublication.journal} · {featuredPublication.year}
          </p>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">
            {featuredPublication.plainLanguageSummary}
          </p>
          <a
            href={featuredPublication.paperUrl}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg border border-ink px-6 text-sm font-semibold transition-colors duration-200 hover:bg-ink hover:text-background"
          >
            Read paper
            <ArrowUpRight size={16} />
          </a>
        </article>
      </Reveal>
    </Section>
  );
}
