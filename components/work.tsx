import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/project-card';
import { Section, SectionHeading } from '@/components/section';

/** Featured work: editorial list of project cards. */
export function Work() {
  return (
    <Section id="work">
      <SectionHeading
        id="work"
        number="02"
        title="Featured Work"
        tagline="Selected projects, designed, built, and shipped."
      />
      <div className="mt-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
