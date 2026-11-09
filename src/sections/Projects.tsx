import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react'
import { profile, projects, type Project } from '../data/profile'
import { GithubIcon } from '../components/ui/BrandIcons'
import { Badge } from '../components/ui/Badge'
import { ButtonLink } from '../components/ui/Button'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Spotlight } from '../components/ui/Spotlight'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isClient = project.kind.startsWith('Production')
  // The first project is featured: full width, with the visual beside the content on large screens
  const featured = index === 0
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: featured ? 0 : ((index - 1) % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`h-full ${featured ? 'md:col-span-2' : ''}`}
    >
      <Spotlight
        className={`card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_var(--glow)] ${
          featured ? 'lg:flex-row' : ''
        }`}
      >
        <ProjectVisual
          variant={project.visual}
          className={featured ? 'lg:h-auto lg:w-[44%] lg:border-r lg:border-b-0' : ''}
        />

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <Badge variant={isClient || featured ? 'accent' : 'default'}>{project.kind}</Badge>
            <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, '0')}</span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-2 leading-relaxed text-muted">{project.description}</p>

          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-subtle uppercase">Problem</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">{project.problem}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-subtle uppercase">My contribution</dt>
              <dd className="mt-1.5 leading-relaxed text-fg/90">{project.contribution}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="font-mono text-[11px] tracking-wider text-subtle uppercase">Key features</p>
            <ul className="mt-3 grid gap-x-4 gap-y-2 text-sm text-muted sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-7">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
              {project.stack.map((t) => (
                <li key={t}>
                  <Badge variant="mono">{t}</Badge>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5 text-sm">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium hover:text-accent">
                  <GithubIcon size={15} /> Source
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium hover:text-accent">
                  <ExternalLink size={15} /> Visit live site
                </a>
              )}
              {!project.github && !project.live && (
                <>
                  {isClient && (
                    <span className="inline-flex items-center gap-1.5 text-subtle">
                      <Lock size={14} aria-hidden="true" />
                      Client code is private
                    </span>
                  )}
                  <a href="#contact" className="inline-flex items-center gap-1 font-medium text-fg hover:text-accent">
                    Ask me for a walkthrough
                    <ArrowUpRight size={14} />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </Spotlight>
    </motion.article>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Featured projects"
      title={
        <>
          Things I've built, <span className="text-gradient">end to end.</span>
        </>
      }
      description="A live study-abroad platform I lead, two production platforms from Enterprise Monkey, and two personal projects in system design and applied AI."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>

      <Reveal className="mt-12 flex justify-center">
        <ButtonLink href={profile.socials.github} target="_blank" rel="noopener noreferrer" variant="secondary">
          <GithubIcon size={16} />
          More on GitHub
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </ButtonLink>
      </Reveal>
    </Section>
  )
}
