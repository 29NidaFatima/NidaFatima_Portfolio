import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

/** List marker: a small accent tick in a soft accent circle. */
export function BulletIcon() {
  return (
    <span
      className="mt-[0.2em] grid size-[18px] shrink-0 place-items-center rounded-full bg-accent-soft text-accent ring-1 ring-accent/25"
      aria-hidden="true"
    >
      <Check size={11} strokeWidth={3} />
    </span>
  )
}

/** Picks out figures such as "30+", "60%" or "10+" so the results read at a glance. */
export function EmphasiseMetrics({ text }: { text: string }) {
  const parts = text.split(/(\d+(?:\.\d+)?[+%])/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-accent">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

export function BulletItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <li className={`flex gap-3 ${className}`}>
      <BulletIcon />
      <span className="min-w-0">{children}</span>
    </li>
  )
}
