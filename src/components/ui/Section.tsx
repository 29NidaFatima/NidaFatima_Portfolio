import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  /** Vertical rhythm differs per section so the page doesn't feel stamped out */
  spacing?: string
}

/**
 * Section shell: a thin rule, a small numbered label, then the heading.
 * On large screens the label sits in its own left column, like a margin note.
 */
export function Section({ id, index, eyebrow, title, description, children, spacing = 'py-24 sm:py-32' }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={spacing}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-y-6 border-t border-line pt-6 lg:grid-cols-[11rem_1fr] lg:gap-x-12">
          <p className="font-mono text-xs tracking-wide text-subtle">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true"> / </span>
            {eyebrow}
          </p>
          <div>
            <h2 id={headingId} className="max-w-[20ch] text-[2.25rem] leading-[1.05] tracking-[-0.02em] text-balance sm:text-[3.5rem]">
              {title}
            </h2>
            {description && <p className="mt-6 max-w-[60ch] text-muted">{description}</p>}
          </div>
        </div>
        <div className="mt-14 sm:mt-20">{children}</div>
      </div>
    </section>
  )
}
