import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  variant?: 'default' | 'accent' | 'mono'
  className?: string
}

const variants = {
  default: 'border-line bg-surface-2/60 text-muted',
  accent: 'border-accent/25 bg-accent-soft text-accent',
  mono: 'border-line bg-surface-2/60 font-mono text-[11px] text-muted',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
