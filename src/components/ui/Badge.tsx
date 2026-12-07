import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  variant?: 'default' | 'accent' | 'mono'
  className?: string
}

// Tags are small mono labels with a hairline border: no fills, no pills
const variants = {
  default: 'border-line text-muted',
  accent: 'border-accent/40 text-accent',
  mono: 'border-line text-muted',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[12px] whitespace-nowrap ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
