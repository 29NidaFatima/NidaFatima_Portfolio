import { skillGroups } from '../data/profile'
import { Section } from '../components/ui/Section'

/** Skills as an index: one ruled row per group, the tools listed in mono beside it. */
export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title="The tools I use to ship."
      description="A full-stack toolkit, from interface to infrastructure, that I've used in production work and in my own projects."
      spacing="py-20 sm:py-28"
    >
      <ul className="border-t border-line">
        {skillGroups.map((group, i) => (
          <li
            key={group.title}
            className="grid gap-x-12 gap-y-3 border-b border-line py-7 transition-colors hover:bg-surface/60 lg:grid-cols-[11rem_minmax(0,18rem)_1fr]"
          >
            <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="text-2xl leading-tight">{group.title}</h3>
              <p className="mt-1 text-sm text-muted">{group.description}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-x-4 gap-y-2 font-mono text-[13px] text-muted lg:pt-1.5" aria-label={`${group.title} skills`}>
              {group.skills.map((skill) => (
                <li key={skill} className="transition-colors hover:text-accent">
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
