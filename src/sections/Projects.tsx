import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react'
import { profile, projects, type Project } from '../data/profile'
import { GithubIcon } from '../components/ui/BrandIcons'
import { Badge } from '../components/ui/Badge'
import { ButtonLink } from '../components/ui/Button'
import { Em } from '../components/ui/Em'
import { Section } from '../components/ui/Section'
import { BulletItem } from '../components/ui/Bullet'

const label = 'font-mono text-xs text-subtle'

function Links({ project }: { project: Project }) {
  const isClient = project.kind.startsWith('Production')
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5 font-medium hover:text-accent">
          <GithubIcon size={15} /> Source
        </a>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5 font-medium hover:text-accent">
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
          <a href="#contact" className="link-u inline-flex items-center gap-1 font-medium text-fg hover:text-accent">
            Ask me for a walkthrough
            <ArrowUpRight size={14} />
          </a>
        </>
      )}
    </div>
  )
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <dl className="mt-8 grid gap-6 text-[15px] sm:grid-cols-2 sm:gap-10">
        <div>
          <dt className={label}>Problem</dt>
          <dd className="mt-2 leading-[1.6] text-muted">{project.problem}</dd>
        </div>
        <div>
          <dt className={label}>My contribution</dt>
          <dd className="mt-2 leading-[1.6] text-fg">{project.contribution}</dd>
        </div>
      </dl>

      <div className="mt-8">
        <p className={label}>Key features</p>
        <ul className="mt-3 grid gap-x-10 gap-y-2.5 text-[15px] text-muted sm:grid-cols-2">
          {project.features.map((f) => (
            <BulletItem key={f}>{f}</BulletItem>
          ))}
        </ul>
      </div>

      <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Technologies used">
        {project.stack.map((t) => (
          <li key={t}>
            <Badge variant="mono">{t}</Badge>
          </li>
        ))}
      </ul>
    </>
  )
}

/** The lead project: a larger block with a hairline border, no shadow. */
function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="group rounded-md border border-line-strong bg-surface p-6 transition-colors hover:border-accent/60 sm:p-10 lg:p-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge variant="accent">{project.kind}</Badge>
        <span className={label}>01 · Featured</span>
      </div>
      <h3 className="mt-8 flex items-baseline gap-3 text-[2.75rem] leading-none tracking-[-0.02em] sm:text-6xl">
        {project.name}
        <span aria-hidden="true" className="text-3xl text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
          →
        </span>
      </h3>
      <p className="mt-5 max-w-[60ch] text-lg leading-[1.6] text-muted">{project.description}</p>
      <Details project={project} />
      <div className="mt-10 border-t border-line pt-6">
        <Links project={project} />
      </div>
    </article>
  )
}

/** Every other project: a ruled row that nudges right and reveals an arrow on hover. */
function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group grid gap-x-12 gap-y-4 border-b border-line py-12 lg:grid-cols-[11rem_1fr]">
      <div className="flex items-start justify-between gap-4 lg:flex-col lg:justify-start">
        <span className={label}>{String(index + 1).padStart(2, '0')}</span>
        <p className={`max-w-[11rem] text-right font-mono text-xs leading-relaxed lg:text-left ${project.kind.startsWith('Production') ? 'text-accent' : 'text-muted'}`}>
          {project.kind}
        </p>
      </div>
      <div className="min-w-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:group-hover:translate-x-0">
        <h3 className="flex items-baseline gap-3 text-3xl leading-tight tracking-[-0.01em] sm:text-4xl">
          {project.name}
          <span aria-hidden="true" className="-translate-x-2 text-2xl text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            →
          </span>
        </h3>
        <p className="mt-3 max-w-[60ch] text-muted">{project.description}</p>
        <Details project={project} />
        <div className="mt-8">
          <Links project={project} />
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [featured, ...rest] = projects
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Featured projects"
      title={
        <>
          Things I've built, <Em>end to end.</Em>
        </>
      }
      description="An applied-AI personal project and two production platforms from Enterprise Monkey."
      spacing="py-24 sm:py-32"
    >
      <FeaturedProject project={featured} />

      <div className="mt-16 border-t border-line">
        {rest.map((project, i) => (
          <ProjectRow key={project.name} project={project} index={i + 1} />
        ))}
      </div>

      <div className="mt-12">
        <ButtonLink href={profile.socials.github} target="_blank" rel="noopener noreferrer" variant="secondary">
          <GithubIcon size={16} />
          More on GitHub
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </ButtonLink>
      </div>
    </Section>
  )
}
