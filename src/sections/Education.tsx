import { ArrowUpRight, Award, GraduationCap, Trophy } from 'lucide-react'
import { certifications, education, hackathons } from '../data/profile'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { Spotlight } from '../components/ui/Spotlight'

function CredentialLink({ name, url, Icon }: { name: string; url: string; Icon: typeof Award }) {
  return (
    <li>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-line-strong hover:bg-surface-2/60"
      >
        <Icon size={16} className="shrink-0 text-accent" aria-hidden="true" />
        <span className="flex-1 text-sm font-medium">{name}</span>
        <ArrowUpRight
          size={15}
          className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
          aria-hidden="true"
        />
        <span className="sr-only">(opens certificate in a new tab)</span>
      </a>
    </li>
  )
}

export function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title="Foundations.">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Spotlight className="card h-full overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
            />
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-2xl border border-line bg-surface-2 text-accent">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-subtle">Graduated {education.graduated}</span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{education.degree}</h3>
            <p className="mt-2 text-lg text-muted">{education.institution}</p>

            <div className="mt-8 flex flex-wrap items-end gap-8 border-t border-line pt-6">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-subtle uppercase">CGPA</p>
                <p className="mt-1 font-mono text-3xl font-semibold">
                  8.2<span className="text-lg text-subtle"> / 10</span>
                </p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] tracking-wider text-subtle uppercase">Core concepts</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {education.coursework.map((c) => (
                    <li key={c} className="rounded-lg border border-line px-2.5 py-1 text-[13px] text-muted">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.1} className="card p-6 sm:p-8">
          <h3 className="font-mono text-xs tracking-wider text-subtle uppercase">Certifications</h3>
          <ul className="mt-4 space-y-2">
            {certifications.map((c) => (
              <CredentialLink key={c.name} name={c.name} url={c.url} Icon={Award} />
            ))}
          </ul>
          <h3 className="mt-8 font-mono text-xs tracking-wider text-subtle uppercase">Hackathons</h3>
          <ul className="mt-4 space-y-2">
            {hackathons.map((h) => (
              <CredentialLink key={h.name} name={h.name} url={h.url} Icon={Trophy} />
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
