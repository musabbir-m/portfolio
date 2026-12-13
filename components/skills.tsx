'use client';

import { motion } from 'framer-motion';
import { skillGroups, marqueeTools } from '@/data/skills';
import { EASE, Reveal, Section, SectionHeading } from '@/components/section';

/** Skill chips rise in a staggered, slightly jittered cascade. */
function SkillChips({ skills }: { skills: string[] }) {
  return (
    <motion.ul
      className="mt-4 flex flex-wrap gap-2"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.02 } },
      }}
    >
      {skills.map((skill, i) => (
        <motion.li
          key={skill}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.4,
                ease: EASE,
                delay: ((i * 13) % 7) * 0.004,
              },
            },
          }}
          className="rounded-md border border-line px-3 py-2 text-sm transition-colors duration-200 hover:border-ink"
        >
          {skill}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/** Grouped skill chips + auto-scrolling tool marquee (pauses on hover). */
export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills"
        number="04"
        title="Skills"
        tagline="The tools and craft behind the work."
      />
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <div key={group.label}>
            <Reveal delay={i * 0.06}>
              <h3 className="font-mono-label text-cobalt">{group.label}</h3>
            </Reveal>
            <SkillChips skills={group.skills} />
          </div>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div
          className="marquee mt-16 overflow-hidden border-y border-line py-4"
          aria-label="Tools I work with"
        >
          <div className="marquee-track flex w-max gap-8">
            {[...marqueeTools, ...marqueeTools].map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono-label text-muted normal-case"
                aria-hidden={i >= marqueeTools.length}
              >
                {tool}
                <span className="h-1 w-1 rounded-full bg-cobalt" />
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
