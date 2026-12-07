import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'
import { heroStats, profile } from '../data/profile'
import { ButtonLink } from '../components/ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

/** Staggered page-load fade (CSS only, never on scroll). */
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

function RotatingRole() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="relative inline-flex h-[1.6em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-fg"
          aria-hidden="true"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{profile.roles.join(', ')}</span>
    </span>
  )
}

export function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.join(' ')

  return (
    <section id="top" aria-label="Introduction" className="pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Currently working on… */}
        <p className="fade-in flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted" style={delay(0.05)}>
          <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-subtle">Currently</span>
          <span className="text-fg">{profile.currently}</span>
        </p>

        <h1
          className="fade-in mt-8 text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-bold tracking-[-0.03em]"
          style={delay(0.12)}
        >
          {first} <em className="text-accent not-italic">{last}</em>
        </h1>

        <p className="fade-in mt-6 font-mono text-sm text-muted sm:text-[15px]" style={delay(0.22)}>
          <span className="point-nudge mr-1 inline-block" aria-hidden="true">👉</span> <RotatingRole />
        </p>

        <div className="mt-14">
          <div className="fade-in" style={delay(0.3)}>
            <p className="max-w-[60ch] text-[17px] leading-[1.6] text-muted sm:text-lg">
              <span className="text-fg">{profile.tagline}</span> {profile.intro}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="#projects" size="lg">
                View Projects
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href={profile.resumeUrl} download={profile.resumeFileName} variant="secondary" size="lg">
                <Download size={17} />
                Download Resume
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg">
                <Mail size={17} />
                Contact Me
              </ButtonLink>
            </div>

            <p className="mt-8 inline-flex items-center gap-2 text-sm text-subtle">
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </p>
          </div>

        </div>

        {/* Stats */}
        <dl className="fade-in mt-24 grid border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-line" style={delay(0.5)}>
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline gap-5 border-t border-line py-6 first:border-t-0 sm:flex-col sm:items-start sm:gap-0 sm:border-t-0 sm:px-6 sm:first:pl-0"
            >
              <dt className="order-2 max-w-[30ch] text-sm text-muted sm:mt-2">{stat.label}</dt>
              <dd className="order-1 min-w-20 font-serif text-4xl font-light tracking-[-0.02em] text-fg sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
