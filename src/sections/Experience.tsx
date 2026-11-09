import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Briefcase, Check } from 'lucide-react'
import { useRef } from 'react'
import { experience, type Experience as ExperienceItem } from '../data/profile'
import { Badge } from '../components/ui/Badge'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

function Highlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((h) => (
        <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-muted">
          <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
          <span>{h}</span>
        </li>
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

function ExperienceCard({ job }: { job: ExperienceItem }) {
  return (
    <article className="card p-6 sm:p-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
          <p className="mt-1 text-muted">
            {job.url ? (
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {job.company}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-fg">{job.company}</span>
            )}{' '}
            · {job.type}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {job.current && <Badge variant="accent">Current</Badge>}
          <span className="font-mono text-xs whitespace-nowrap text-subtle">{job.period}</span>
        </div>
      </header>

      {job.summary && <p className="mt-5 leading-relaxed text-muted">{job.summary}</p>}

      {job.lifecycle && (
        <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="How I run the project">
          {job.lifecycle.map((s, i) => (
            <li key={s.step} className="relative rounded-2xl border border-line bg-bg/40 p-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-lg bg-accent-soft font-mono text-xs font-semibold text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-semibold">{s.step}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      )}

      {job.projects && (
        <div className="mt-7 space-y-5">
          {job.projects.map((p) => (
            <div key={p.name} className="rounded-2xl border border-line bg-bg/40 p-5 sm:p-6">
              <h4 className="font-semibold">{p.name}</h4>
              <p className="mt-1.5 text-sm text-muted">{p.summary}</p>
              <div className="mt-4">
                <Stack items={p.stack} />
              </div>
              <div className="mt-5">
                <Highlights items={p.highlights} />
              </div>
            </div>
          ))}
        </div>
      )}

      {job.highlights && (
        <div className="mt-6">
          <Highlights items={job.highlights} />
        </div>
      )}

      {job.stack && (
        <div className="mt-6">
          <Stack items={job.stack} />
        </div>
      )}
    </article>
  )
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Where I've been building."
      description="Leading a live study-abroad platform, plus production work on booking systems, AI voice training and youth engagement."
    >
      <div className="relative pl-8 sm:pl-12">
        {/* Timeline rail */}
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line sm:left-[11px]">
          <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-gradient-to-b from-accent to-accent-2" />
        </div>

        <ol ref={ref} className="space-y-10">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-7 -left-8 grid size-[15px] place-items-center rounded-full border border-line-strong bg-bg sm:-left-12 sm:size-6"
            >
              {job.current ? (
                <span className="pulse-dot size-2 rounded-full bg-accent" />
              ) : (
                <Briefcase size={11} className="hidden text-subtle sm:block" />
              )}
            </span>
            <Reveal>
              <ExperienceCard job={job} />
            </Reveal>
          </li>
        ))}
        </ol>
      </div>
    </Section>
  )
}
