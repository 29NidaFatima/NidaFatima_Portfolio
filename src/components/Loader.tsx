import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import avatar from '../assets/avatar.webp'
import { profile } from '../data/profile'

const DURATION = 1700 // ms for the counter to reach 100
const curtain = [0.76, 0, 0.24, 1] as const

const stages = [
  { at: 0, label: 'booting up' },
  { at: 30, label: 'fetching projects' },
  { at: 60, label: 'styling components' },
  { at: 90, label: 'ready' },
]

/**
 * Intro screen: avatar in a spinning lavender ring, the name revealed letter by
 * letter and a terminal-style progress counter. When it reaches 100 it calls
 * onDone, and the parent's AnimatePresence plays the curtain-lift exit.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const total = reduceMotion ? 300 : DURATION
    let frame = 0
    let finished = false
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / total, 1)
      // ease-out cubic: fast at first, settling into 100
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
      } else if (!finished) {
        finished = true
        window.setTimeout(onDone, 250)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onDone, reduceMotion])

  // Keep the page from scrolling underneath while the loader is visible
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const stage = [...stages].reverse().find((s) => progress >= s.at)?.label ?? stages[0].label
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.join(' ')

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio, ${progress}%`}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-bg"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.9, ease: curtain }}
    >
      {/* Ambient lavender blobs and grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_20%,transparent_100%)]" />
        <motion.div
          className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        className="relative flex flex-col items-center px-6"
        exit={{ opacity: 0, y: -40, scale: 0.96 }}
        transition={{ duration: 0.45, ease: 'easeIn' }}
      >
        {/* Avatar inside a spinning gradient ring */}
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="relative grid size-28 place-items-center sm:size-32"
        >
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,var(--accent),transparent_40%,var(--accent-2)_70%,var(--accent))] p-[3px]"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          >
            <span className="block size-full rounded-full bg-bg" />
          </motion.span>
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[conic-gradient(var(--accent),var(--accent-2),var(--accent))] opacity-30 blur-xl" />
          <span className="relative grid size-[88%] place-items-end overflow-hidden rounded-full bg-surface-2">
            <img src={avatar} alt="" width={277} height={306} className="h-[92%] w-auto" />
          </span>
        </motion.div>

        {/* Name, letter by letter */}
        <h2 className="mt-8 flex items-baseline gap-3 text-4xl font-semibold tracking-tight sm:text-5xl" aria-label={profile.name}>
          <span aria-hidden="true" className="flex">
            {first.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="text-gradient flex">
            {last.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.5 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </h2>

        {/* Terminal status + counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 w-64 sm:w-72"
        >
          <div className="flex items-center justify-between font-mono text-xs text-muted">
            <span>
              <span className="text-accent">&gt;</span> {stage}
              <span className="caret ml-0.5 inline-block h-3 w-[6px] translate-y-0.5 bg-accent" />
            </span>
            <span className="tabular-nums text-fg">{String(progress).padStart(3, '0')}%</span>
          </div>
          <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 shadow-[0_0_12px_var(--accent)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
