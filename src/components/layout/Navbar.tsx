import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useTheme } from '../../hooks/useTheme'
import avatar from '../../assets/avatar.webp'
import { ThemeToggle } from '../ui/ThemeToggle'

const sectionIds = navLinks.map((l) => l.id)

// Pill links: grey by default, orange text on a soft orange pill on hover / when active
const pill = 'rounded-full px-3.5 py-2 text-sm font-semibold transition-colors'
const pillIdle = 'text-zinc-600 hover:bg-accent-soft hover:text-accent dark:text-zinc-400 dark:hover:bg-accent-soft dark:hover:text-accent'
const pillActive = 'bg-accent-soft text-accent'

/**
 * Floating, frosted-glass navbar: a rounded card with a hairline border and a soft
 * shadow, logo and name on the left, pill links and the theme switch on the right.
 */
export function Navbar() {
  const active = useActiveSection(sectionIds)
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  // Lock page scroll and allow Escape to close while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>

      <header className="fade-in fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
        <div className="mx-auto max-w-5xl rounded-2xl border border-zinc-200/70 bg-white/75 shadow-lg shadow-zinc-900/[0.06] backdrop-blur-xl dark:border-white/[0.08] dark:bg-zinc-950/70 dark:shadow-black/40">
          <nav aria-label="Primary" className="flex h-14 items-center justify-between pr-2 pl-3 sm:pr-3 sm:pl-4">
            <a href="#top" className="flex items-center gap-2.5 transition-opacity hover:opacity-90" aria-label={`${profile.name}, back to top`}>
              <span className="grid size-8 place-items-end overflow-hidden rounded-full bg-surface-2 ring-1 ring-line-strong sm:size-9">
                <img src={avatar} alt="" width={277} height={306} className="h-7.5 w-auto sm:h-8.5" />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-zinc-900 sm:text-lg dark:text-white">
                {profile.name}
              </span>
            </a>

            <div className="hidden items-center gap-0.5 lg:flex">
              <ul className="flex items-center gap-0.5">
                {navLinks.map((link) => {
                  const isActive = active === link.id
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`${pill} ${isActive ? pillActive : pillIdle}`}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <ThemeToggle isDark={theme === 'dark'} onToggle={toggle} />
            </div>

            <div className="flex items-center gap-1 lg:hidden">
              <ThemeToggle isDark={theme === 'dark'} onToggle={toggle} />
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="rounded-xl p-2 text-zinc-600 hover:bg-zinc-100/80 dark:text-zinc-400 dark:hover:bg-white/[0.06]"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="overflow-hidden lg:hidden"
              >
                <ul className="flex flex-col gap-0.5 border-t border-zinc-200/70 p-2 dark:border-white/[0.08]">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          active === link.id ? pillActive : pillIdle
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}
