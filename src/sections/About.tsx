import { Cpu, Radio, Workflow } from 'lucide-react'
import { about, education, profile } from '../data/profile'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import avatar from '../assets/avatar.webp'

const enjoyIcons = [Workflow, Radio, Cpu]

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          From React interfaces to <span className="text-gradient">full production systems.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className={`leading-relaxed ${i === 0 ? 'text-lg text-fg sm:text-xl' : 'text-muted sm:text-[17px]'}`}>{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <div className="mt-10 rounded-2xl border border-dashed border-line-strong p-6">
              <p className="font-mono text-xs tracking-wider text-accent uppercase">Where I'm headed</p>
              <p className="mt-3 leading-relaxed text-muted">{about.goal}</p>
            </div>
          </Reveal>
        </div>

        <div className="space-y-4">
          <Reveal className="card p-6">
            <div className="mb-6 flex items-center gap-4 border-b border-line pb-6">
              <span className="relative shrink-0 rounded-full bg-[conic-gradient(from_140deg,var(--accent),var(--accent-2),var(--accent))] p-0.5">
                <span className="grid size-16 place-items-end overflow-hidden rounded-full bg-surface-2">
                  <img src={avatar} alt={`${profile.name}'s avatar`} width={277} height={306} loading="lazy" className="h-15 w-auto" />
                </span>
                <span className="pulse-dot absolute right-0.5 bottom-0.5 size-3 rounded-full border-2 border-surface bg-accent" aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
                <p className="text-sm text-muted">{profile.role}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm">
              <div>
                <dt className="text-subtle">Currently</dt>
                <dd className="mt-1 font-medium">Software Engineer</dd>
              </div>
              <div>
                <dt className="text-subtle">Company</dt>
                <dd className="mt-1 font-medium">Enterprise Monkey</dd>
              </div>
              <div>
                <dt className="text-subtle">Education</dt>
                <dd className="mt-1 font-medium">B.Tech CS · {education.graduated.split(' ')[1]}</dd>
              </div>
              <div>
                <dt className="text-subtle">Based in</dt>
                <dd className="mt-1 font-medium">{profile.location.split(' · ')[0]} · Remote</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-sm text-subtle">Interested in</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <li key={interest} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 mb-4 px-1 font-mono text-xs tracking-wider text-subtle uppercase">What I enjoy building</p>
            <ul className="space-y-3">
              {about.enjoys.map((e, i) => {
                const Icon = enjoyIcons[i % enjoyIcons.length]
                return (
                  <li key={e.title} className="flex gap-4 rounded-2xl border border-line p-4 transition-colors hover:bg-surface">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-medium">{e.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{e.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
