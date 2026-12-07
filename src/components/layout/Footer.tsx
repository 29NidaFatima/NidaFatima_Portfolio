import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { GithubIcon, LinkedinIcon, XIcon } from '../ui/BrandIcons'

const links = [
  { label: 'GitHub', href: profile.socials.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: 'X (Twitter)', href: profile.socials.x, Icon: XIcon },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-2xl font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>
        </div>

        <div className="flex items-center gap-2">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="grid size-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 grid size-10 place-items-center rounded-md border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
        <p className="font-mono text-xs text-subtle">
          © {year} {profile.name}. Built with React, TypeScript & Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
