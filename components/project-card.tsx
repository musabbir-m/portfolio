'use client';

import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { BrowserMockup } from '@/components/browser-mockup';
import { Reveal } from '@/components/section';

/**
 * Editorial project card. On hover the mockup lifts/scales, the border
 * darkens, and the arrow slides; on touch devices a tap opens the link.
 */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <a
        href={project.caseStudyUrl}
        className="group grid gap-8 border-t border-line py-12 transition-colors duration-300 md:grid-cols-2 md:items-center md:gap-14"
        aria-label={`View case study: ${project.title}`}
      >
        {/* text column */}
        <div className={index % 2 === 1 ? 'md:order-2' : ''}>
          <span className="font-mono-label text-cobalt">{project.number}</span>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-muted">{project.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-line px-2.5 py-1 font-mono-label normal-case"
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
            View case study
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        {/* mockup column */}
        <div
          className={`transition-transform duration-500 ease-out-expo md:group-hover:-translate-y-2 md:group-hover:scale-[1.02] ${
            index % 2 === 1 ? 'md:order-1' : ''
          }`}
        >
          <div className="rounded-lg border border-line transition-colors duration-300 group-hover:border-ink">
            <BrowserMockup kind={project.mockup} />
          </div>
        </div>
      </a>
    </Reveal>
  );
}
