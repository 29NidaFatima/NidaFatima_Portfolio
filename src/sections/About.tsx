import { about, education, profile } from '../data/profile'
import { Em } from '../components/ui/Em'
import { Section } from '../components/ui/Section'
import { BulletItem } from '../components/ui/Bullet'
import avatar from '../assets/avatar.webp'

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      spacing="pt-16 pb-28 sm:pt-20 sm:pb-36"
      title={
        <>
          From React interfaces to <Em>full production systems.</Em>
        </>
      }
    >
      <div className="grid gap-16 lg:grid-cols-[11rem_minmax(0,1fr)_20rem] lg:gap-x-12">
        {/* Empty margin column keeps the text aligned with the heading above */}
        <div className="hidden lg:block" aria-hidden="true" />

        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={`max-w-[65ch] ${i === 0 ? 'text-xl leading-[1.55] text-fg' : 'text-muted'}`}>
              {p}
            </p>
          ))}

          <div className="mt-12 max-w-[65ch] border-l-2 border-accent pl-5">
            <p className="font-mono text-xs text-accent">Where I'm headed</p>
            <p className="mt-2 text-muted">{about.goal}</p>
          </div>

          <div className="pt-10">
            <p className="font-mono text-xs text-subtle">What I enjoy building</p>
            <ol className="mt-4 border-t border-line">
              {about.enjoys.map((e, i) => (
                <li key={e.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-line py-5 sm:grid-cols-[2.5rem_14rem_1fr]">
                  <span className="pt-0.5 font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
                  <p className="font-medium text-fg">{e.title}</p>
                  <p className="col-start-2 mt-1 text-[15px] text-muted sm:col-start-3 sm:mt-0">{e.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="h-fit rounded-md border border-line p-6" aria-label="Profile summary">
          <div className="flex items-center gap-4 border-b border-line pb-6">
            <span className="grid size-16 shrink-0 place-items-end overflow-hidden rounded-full bg-surface-2">
              <img src={avatar} alt={`${profile.name}'s avatar`} width={277} height={306} loading="lazy" className="h-15 w-auto" />
            </span>
            <div>
              <p className="font-display text-xl font-bold">{profile.name}</p>
              <p className="text-sm text-muted">{profile.role}</p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-5 pt-6 text-sm">
            <div>
              <dt className="font-mono text-[11px] text-subtle">Currently</dt>
              <dd className="mt-1 font-medium">Software Engineer</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-subtle">Company</dt>
              <dd className="mt-1 font-medium">Enterprise Monkey</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-subtle">Education</dt>
              <dd className="mt-1 font-medium">B.Tech CS · {education.graduated.split(' ')[1]}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-subtle">Based in</dt>
              <dd className="mt-1 font-medium">{profile.location.split(' · ')[0]} · Remote</dd>
            </div>
          </dl>
          <div className="mt-6 border-t border-line pt-5">
            <p className="font-mono text-[11px] text-subtle">Interested in</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {about.interests.map((interest) => (
                <BulletItem key={interest}>{interest}</BulletItem>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  )
}
