import { ArrowUpRight } from 'lucide-react'
import { experience, type Experience as ExperienceItem } from '../data/profile'
import { Badge } from '../components/ui/Badge'
import { Section } from '../components/ui/Section'
import { BulletItem, EmphasiseMetrics } from '../components/ui/Bullet'

function Highlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((h) => (
        <BulletItem key={h} className="text-[15px] leading-[1.6] text-muted">
          <EmphasiseMetrics text={h} />
        </BulletItem>
      ))}
    </ul>
  )
}

function Stack({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
      {items.map((t) => (
        <li key={t}>
          <Badge variant="mono">{t}</Badge>
        </li>
      ))}
    </ul>
  )
}

/** One job as a ruled row: dates and company in the margin column, the detail beside them. */
function ExperienceRow({ job }: { job: ExperienceItem }) {
  return (
    <article className="grid gap-x-12 gap-y-4 border-t border-line py-12 lg:grid-cols-[11rem_1fr]">
      <div className="font-mono text-xs leading-relaxed text-subtle">
        <p className="whitespace-nowrap">{job.period}</p>
        {job.current && (
          <p className="mt-2 inline-flex items-center gap-2 text-accent">
            <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Current
          </p>
        )}
      </div>

      <div className="min-w-0">
        <header>
          <h3 className="text-3xl leading-tight tracking-[-0.01em] sm:text-[2.1rem]">{job.role}</h3>
          <p className="mt-2 text-muted">
            {job.url ? (
              <a href={job.url} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 text-fg hover:text-accent">
                {job.company}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-fg">{job.company}</span>
            )}{' '}
            · {job.type}
          </p>
        </header>

        {job.summary && <p className="mt-5 max-w-[65ch] text-muted">{job.summary}</p>}


        {job.projects && (
          <div className="mt-8 space-y-10">
            {job.projects.map((p) => (
              <div key={p.name} className="border-l border-line-strong pl-5 sm:pl-6">
                <h4 className="font-display text-xl">{p.name}</h4>
                <p className="mt-1.5 max-w-[65ch] text-[15px] text-muted">{p.summary}</p>
                <div className="mt-4">
                  <Stack items={p.stack} />
                </div>
                <div className="mt-5 max-w-[70ch]">
                  <Highlights items={p.highlights} />
                </div>
              </div>
            ))}
          </div>
        )}

        {job.highlights && (
          <div className="mt-6 max-w-[70ch]">
            <Highlights items={job.highlights} />
          </div>
        )}

        {job.stack && (
          <div className="mt-6">
            <Stack items={job.stack} />
          </div>
        )}
      </div>
    </article>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Where I've been building."
      description="Production work on a school booking platform and an AI voice-training app, plus a React internship."
      spacing="py-28 sm:py-40"
    >
      <ol>
        {experience.map((job) => (
          <li key={job.company}>
            <ExperienceRow job={job} />
          </li>
        ))}
      </ol>
    </Section>
  )
}
