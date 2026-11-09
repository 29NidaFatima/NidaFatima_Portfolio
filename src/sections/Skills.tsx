import { motion } from 'framer-motion'
import { Braces, Database, LayoutTemplate, Server, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { skillGroups, type SkillGroup } from '../data/profile'
import { Section } from '../components/ui/Section'
import { Spotlight } from '../components/ui/Spotlight'

const icons: Record<SkillGroup['icon'], LucideIcon> = {
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  languages: Braces,
  tools: Wrench,
  ai: Sparkles,
}

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title="The tools I use to ship."
      description="A full-stack toolkit, from interface to infrastructure, that I've used in production work and in my own projects."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Spotlight className="card group h-full p-6 transition-colors hover:bg-surface-2/40">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-subtle">{String(group.skills.length).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{group.title}</h3>
                <p className="mt-1 text-sm text-muted">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-line bg-bg/40 px-2.5 py-1 text-[13px] text-fg/85 transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
