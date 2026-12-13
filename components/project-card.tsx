'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import type { Project } from '@/data/projects';
import { BrowserMockup } from '@/components/browser-mockup';
import { Reveal } from '@/components/section';

/**
 * Editorial project card. On hover the visual lifts/scales and the border
 * darkens; the card links to the case study and/or the live project.
 */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <div className="group grid gap-8 border-t border-line py-12 transition-colors duration-300 md:grid-cols-2 md:items-center md:gap-14">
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
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            {project.caseStudyUrl && (
              <a
                href={project.caseStudyUrl}
                className="inline-flex items-center gap-2 text-sm font-semibold"
                aria-label={`View case study: ${project.title}`}
              >
                View case study
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-0.5"
                />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors duration-200 hover:text-ink"
                aria-label={`Visit live project: ${project.title}`}
              >
                Visit live site
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 ease-out-expo hover:translate-x-1 hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </div>

        {/* visual column */}
        <div
          className={`transition-transform duration-500 ease-out-expo md:group-hover:-translate-y-2 md:group-hover:scale-[1.02] ${
            index % 2 === 1 ? 'md:order-1' : ''
          }`}
        >
          <div className="overflow-hidden rounded-lg border border-line transition-colors duration-300 group-hover:border-ink">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} — preview`}
                className="h-auto w-full object-cover"
              />
            ) : (
              <BrowserMockup kind={project.mockup ?? 'web-app'} />
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
