import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  children: ReactNode
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 active:translate-y-px'

const variants = {
  primary: 'bg-fg text-bg hover:bg-accent hover:text-on-accent',
  secondary: 'border border-line-strong text-fg hover:border-accent hover:text-accent',
  ghost: 'text-muted hover:text-fg',
}

const sizes = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-[15px]',
}

export function ButtonLink({ variant = 'primary', size = 'md', className = '', children, ...rest }: ButtonLinkProps) {
  return (
    <a className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </a>
  )
}
