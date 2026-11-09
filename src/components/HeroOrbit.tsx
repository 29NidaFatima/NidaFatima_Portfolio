import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Code2, Layers, Sparkles } from 'lucide-react'
import type { PointerEvent } from 'react'

type Planet = { label: string; angle: number }

// Inner ring: everyday core stack. Outer ring: frameworks, data and tooling.
const inner: Planet[] = [
  { label: 'React', angle: -90 },
  { label: 'Node.js', angle: 30 },
  { label: 'TypeScript', angle: 150 },
]

const outer: Planet[] = [
  { label: 'Next.js', angle: -60 },
  { label: 'Laravel', angle: -5 },
  { label: 'PostgreSQL', angle: 50 },
  { label: 'Express', angle: 105 },
  { label: 'MySQL', angle: 160 },
  { label: 'Tailwind', angle: 215 },
  { label: 'PHP', angle: 265 },
]

/** Places a chip on the ring's circumference; the chip counter-rotates to stay upright. */
function Ring({
  planets,
  size,
  duration,
  reverse = false,
  dashed = false,
}: {
  planets: Planet[]
  size: string
  duration: number
  reverse?: boolean
  dashed?: boolean
}) {
  const spin = reverse ? 'orbit-spin-reverse' : 'orbit-spin'
  const counter = reverse ? 'orbit-spin' : 'orbit-spin-reverse'
  return (
    <div
      className={`orbit-anim absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${
        dashed ? 'border-dashed border-accent/30' : 'border-line-strong'
      } ${spin}`}
      style={{ width: size, height: size, animationDuration: `${duration}s` }}
    >
      {planets.map((p) => {
        const rad = (p.angle * Math.PI) / 180
        return (
          <div
            key={p.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
          >
            <div className={`orbit-anim ${counter}`} style={{ animationDuration: `${duration}s` }}>
              <span className="flex items-center gap-1.5 rounded-full border border-line-strong bg-surface/90 px-2.5 py-1 font-mono text-[10px] font-medium whitespace-nowrap text-fg shadow-[0_6px_20px_-8px_var(--glow)] backdrop-blur transition-colors hover:border-accent hover:text-accent sm:px-3 sm:text-xs">
                <span className="size-1.5 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                {p.label}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function HeroOrbit() {
  // Pointer-driven 3D tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[460px]" style={{ perspective: 1000 }}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="orbit-system relative aspect-square w-full"
        role="img"
        aria-label="My tech stack: React, Node.js, TypeScript, Next.js, Laravel, PostgreSQL, Express, MySQL, Tailwind CSS and PHP"
      >
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl"
        />

        <div aria-hidden="true">
          <Ring planets={outer} size="94%" duration={60} reverse />
          <Ring planets={inner} size="56%" duration={34} dashed />

          {/* A small comet travelling on a middle track */}
          <div
            className="orbit-anim orbit-spin absolute top-1/2 left-1/2 size-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ animationDuration: '9s' }}
          >
            <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2 shadow-[0_0_14px_4px_var(--accent-2)]" />
          </div>

          {/* Core */}
          <div className="absolute top-1/2 left-1/2 grid size-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="core-pulse absolute inset-0 rounded-full border border-accent/40" />
            <span className="core-pulse absolute inset-0 rounded-full border border-accent/30 [animation-delay:1.2s]" />
            <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_200deg,var(--accent),var(--accent-2),var(--accent))] opacity-60 blur-md" />
            <span className="relative grid size-full place-items-center rounded-full bg-[conic-gradient(from_200deg,var(--accent),var(--accent-2),var(--accent))] p-[2px]">
              <span className="grid size-full place-items-center rounded-full bg-surface">
                <Code2 className="size-1/2 text-accent" strokeWidth={1.6} />
              </span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Floating info cards */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="float-y card absolute top-[4%] -left-2 flex items-center gap-2.5 px-3 py-2 shadow-xl sm:-left-6 sm:px-3.5 sm:py-2.5"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-accent-soft text-accent sm:size-8">
          <Sparkles size={15} aria-hidden="true" />
        </span>
        <div className="text-[11px] leading-tight sm:text-xs">
          <p className="font-semibold text-fg">Leading Jawily</p>
          <p className="text-subtle">Tech Lead · part-time</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="float-y card absolute -right-2 bottom-[6%] flex items-center gap-2.5 px-3 py-2 shadow-xl [animation-delay:1.5s] sm:-right-6 sm:px-3.5 sm:py-2.5"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-accent-soft text-accent sm:size-8">
          <Layers size={15} aria-hidden="true" />
        </span>
        <div className="text-[11px] leading-tight sm:text-xs">
          <p className="font-semibold text-fg">2 production platforms</p>
          <p className="text-subtle">BioLabs · Attuniq</p>
        </div>
      </motion.div>
    </div>
  )
}
