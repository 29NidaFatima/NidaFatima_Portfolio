import { ArrowUpRight } from 'lucide-react'
import { certifications, education, hackathons } from '../data/profile'
import { Section } from '../components/ui/Section'

function CredentialLink({ name, url }: { name: string; url: string }) {
  return (
    <li>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 border-b border-line py-3.5 transition-colors hover:text-accent"
      >
        <span className="flex-1 text-[15px] transition-transform duration-300 group-hover:translate-x-1">{name}</span>
        <ArrowUpRight
          size={15}
          className="text-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
        <span className="sr-only">(opens certificate in a new tab)</span>
      </a>
    </li>
  )
}

export function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title="Foundations." spacing="py-20 sm:py-24">
      <div className="grid gap-16 lg:grid-cols-[11rem_minmax(0,1fr)_22rem] lg:gap-x-12">
        <p className="font-mono text-xs text-subtle">Graduated {education.graduated}</p>

        <div>
          <h3 className="text-3xl leading-tight tracking-[-0.01em] text-balance sm:text-4xl">{education.degree}</h3>
          <p className="mt-2 text-lg text-muted">{education.institution}</p>

          <div className="mt-10 grid gap-8 border-t border-line pt-6 sm:grid-cols-[8rem_1fr]">
            <div>
              <p className="font-mono text-xs text-subtle">CGPA</p>
              <p className="mt-1 font-serif text-4xl font-light">
                8.2<span className="text-lg text-subtle"> / 10</span>
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs text-subtle">Core concepts</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[13px] text-muted">
                {education.coursework.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs text-subtle">Certifications</h3>
          <ul className="mt-2 border-t border-line">
            {certifications.map((c) => (
              <CredentialLink key={c.name} name={c.name} url={c.url} />
            ))}
          </ul>
          <h3 className="mt-10 font-mono text-xs text-subtle">Hackathons</h3>
          <ul className="mt-2 border-t border-line">
            {hackathons.map((h) => (
              <CredentialLink key={h.name} name={h.name} url={h.url} />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
