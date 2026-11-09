import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  children: ReactNode
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary:
    'bg-fg text-bg hover:shadow-[0_8px_30px_-6px_var(--glow)] hover:-translate-y-0.5 shadow-[0_1px_0_0_rgba(255,255,255,0.1)_inset]',
  secondary: 'border border-line-strong bg-surface/60 text-fg backdrop-blur hover:bg-surface-2 hover:-translate-y-0.5',
  ghost: 'text-muted hover:text-fg',
}

const sizes = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-[15px]',
}

const buttonClasses = (variant: keyof typeof variants = 'primary', size: keyof typeof sizes = 'md') =>
  `${base} ${variants[variant]} ${sizes[size]}`

export function ButtonLink({ variant = 'primary', size = 'md', className = '', children, ...rest }: ButtonLinkProps) {
  return (
    <a className={`${buttonClasses(variant, size)} ${className}`} {...rest}>
      {children}
    </a>
  )
}
