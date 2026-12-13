import { site } from '@/data/site';
import { Reveal, Section, SectionHeading } from '@/components/section';

/** Two-column about: text + photo placeholder box. */
export function About() {
  return (
    <Section id="about">
      <SectionHeading
        id="about"
        number="05"
        title="About"
        tagline="The person behind the portfolio."
      />
      <div className="mt-12 grid items-start gap-12 md:grid-cols-2">
        <Reveal>
          <div className="space-y-5 leading-relaxed text-muted">
            <p className="text-xl text-ink">
              Placeholder intro: I build geospatial and AI tools that help teams see floods coming
              and respond faster.
            </p>
            <p>
              Placeholder paragraph: my work sits between satellite imagery, machine learning, and
              the people who make decisions during disasters — turning raw earth-observation data
              into dashboards, agents, and reports that hold up under pressure.
            </p>
            <p>
              Placeholder paragraph: based in {site.location}, working with researchers,
              NGOs, and engineering teams on environmental monitoring and disaster resilience.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div
            className="flex aspect-[4/5] items-center justify-center rounded-lg border border-line bg-muted/5"
            role="img"
            aria-label="Photo placeholder"
          >
            <span className="font-mono-label text-muted">Your photo</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
