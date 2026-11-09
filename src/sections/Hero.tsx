import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { coreStack, heroStats, profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, XIcon } from '../components/ui/BrandIcons'
import { ButtonLink } from '../components/ui/Button'
import { HeroOrbit } from '../components/HeroOrbit'

const ease = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

function RotatingRole() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="font-medium text-fg"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{profile.roles.join(', ')}</span>
    </span>
  )
}

export function Hero() {
  const nameWords = profile.name.split(' ')

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Background: grid + glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
        <div className="absolute top-40 -right-40 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pr-3.5 pl-2.5 text-xs text-muted backdrop-blur">
              <span className="pulse-dot size-2 rounded-full bg-accent" aria-hidden="true" />
              {profile.currently}
            </span>
          </motion.div>

          <h1 className="mt-7 text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              {nameWords.map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-2 align-bottom">
                  <motion.span
                    className={`inline-block ${i === nameWords.length - 1 ? 'text-gradient' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
                  >
                    {word}
                    {i < nameWords.length - 1 && ' '}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p variants={item} className="mt-5 text-lg text-muted sm:text-xl">
            <RotatingRole />
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            <span className="text-fg">{profile.tagline}</span> {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:gap-2.5">
            <ButtonLink href="#projects" size="lg">
              View Projects
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={profile.resumeUrl} download={profile.resumeFileName} variant="secondary" size="lg">
              <Download size={17} />
              Download Resume
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary" size="lg">
              <Mail size={17} />
              Contact Me
            </ButtonLink>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              <GithubIcon size={16} /> GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a href={profile.socials.x} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              <XIcon size={15} /> Twitter
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
              <Mail size={16} /> Email
            </a>
            <span className="inline-flex items-center gap-2 text-subtle">
              <MapPin size={15} /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          style={{ perspective: 1200 }}
          className="min-w-0"
        >
          <HeroOrbit />
        </motion.div>
      </div>

      {/* Stats */}
      <div className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7, ease }}
          className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/50 backdrop-blur sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 px-6 py-5 sm:flex-col sm:items-start sm:gap-1">
              <dt className="order-2 text-sm text-muted">{stat.label}</dt>
              <dd className="order-1 min-w-16 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Tech marquee */}
      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]" aria-label="Core technologies">
        <motion.ul
          className="flex w-max gap-3"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
        >
          {[...coreStack, ...coreStack].map((tech, i) => (
            <li
              key={`${tech}-${i}`}
              aria-hidden={i >= coreStack.length ? 'true' : undefined}
              className="rounded-full border border-line px-4 py-2 font-mono text-xs whitespace-nowrap text-muted"
            >
              {tech}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
