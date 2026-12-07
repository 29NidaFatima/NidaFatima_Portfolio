import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

type Props = { isDark: boolean; onToggle: () => void }

const trackShadow = {
  dark: `inset 5px 5px 12px rgba(0,0,0,.9), inset -5px -5px 12px rgba(71,85,105,.4),
    inset 8px 8px 16px rgba(0,0,0,.7), inset -8px -8px 16px rgba(100,116,139,.2),
    inset 0 2px 4px rgba(0,0,0,1), inset 0 -2px 4px rgba(71,85,105,.4),
    inset 0 0 20px rgba(0,0,0,.6), 0 1px 1px rgba(255,255,255,.05), 0 2px 4px rgba(0,0,0,.4)`,
  light: `inset 5px 5px 12px rgba(148,163,184,.5), inset -5px -5px 12px rgba(255,255,255,1),
    inset 8px 8px 16px rgba(100,116,139,.3), inset -8px -8px 16px rgba(255,255,255,.9),
    inset 0 2px 4px rgba(148,163,184,.4), inset 0 -2px 4px rgba(255,255,255,1),
    inset 0 0 20px rgba(203,213,225,.3), 0 1px 2px rgba(255,255,255,1), 0 2px 4px rgba(0,0,0,.1)`,
}

const knobShadow = {
  dark: `inset 2px 2px 4px rgba(100,116,139,.4), inset -2px -2px 4px rgba(0,0,0,.8),
    inset 0 1px 1px rgba(255,255,255,.15), 0 1px 2px rgba(255,255,255,.1),
    0 4px 12px rgba(0,0,0,.5), 0 2px 4px rgba(0,0,0,.4)`,
  light: `inset 2px 2px 4px rgba(203,213,225,.3), inset -2px -2px 4px rgba(255,255,255,1),
    inset 0 1px 2px rgba(255,255,255,1), 0 1px 2px rgba(255,255,255,1),
    0 4px 12px rgba(0,0,0,.12), 0 2px 4px rgba(0,0,0,.08)`,
}

/**
 * Pill-shaped, inset "physical" switch: sun and moon engraved in the track,
 * a raised knob that springs across, and a short glow ripple on each click.
 * Drawn at 104×64 and scaled down to fit the navbar.
 */
export function ThemeToggle({ isDark, onToggle }: Props) {
  const [ripples, setRipples] = useState<{ id: number; delay: number; duration: number }[]>([])
  const mode = isDark ? 'dark' : 'light'

  const handleClick = () => {
    setRipples([0, 1, 2].map((i) => ({ id: Date.now() + i, delay: 0.1 * i, duration: 0.6 + 0.1 * i })))
    window.setTimeout(() => setRipples([]), 1000)
    onToggle()
  }

  return (
    <div className="relative h-10 w-[68px] shrink-0 sm:h-11 sm:w-[72px]">
      <div className="absolute top-1/2 left-1/2 origin-center -translate-x-1/2 -translate-y-1/2 scale-[0.62] sm:scale-[0.66]">
        <motion.button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          onClick={handleClick}
          whileTap={{ scale: 0.98 }}
          className="relative flex h-[64px] w-[104px] items-center rounded-full p-[6px] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse at top left, #1e293b 0%, #0f172a 40%, #020617 100%)'
              : 'radial-gradient(ellipse at top left, #ffffff 0%, #f1f5f9 40%, #cbd5e1 100%)',
            boxShadow: trackShadow[mode],
            border: isDark ? '2px solid rgba(51,65,85,.6)' : '2px solid rgba(203,213,225,.6)',
          }}
        >
          <span
            className="pointer-events-none absolute inset-[3px] rounded-full"
            style={{
              boxShadow: isDark
                ? 'inset 0 2px 6px rgba(0,0,0,.9), inset 0 -1px 3px rgba(71,85,105,.3)'
                : 'inset 0 2px 6px rgba(100,116,139,.4), inset 0 -1px 3px rgba(255,255,255,.8)',
            }}
          />
          <span
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse at top, rgba(71,85,105,.15) 0%, transparent 50%), linear-gradient(to bottom, rgba(71,85,105,.2) 0%, transparent 30%, transparent 70%, rgba(0,0,0,.3) 100%)'
                : 'radial-gradient(ellipse at top, rgba(255,255,255,.8) 0%, transparent 50%), linear-gradient(to bottom, rgba(255,255,255,.7) 0%, transparent 30%, transparent 70%, rgba(148,163,184,.15) 100%)',
              mixBlendMode: 'overlay',
            }}
          />

          {/* Icons engraved in the track */}
          <span className="absolute inset-0 flex items-center justify-between px-4" aria-hidden="true">
            <Sun size={20} className={isDark ? 'text-yellow-100' : 'text-amber-600'} />
            <Moon size={20} className={isDark ? 'text-yellow-100' : 'text-slate-700'} />
          </span>

          {/* Sliding knob */}
          <motion.span
            className="relative z-10 flex size-[44px] items-center justify-center overflow-hidden rounded-full"
            style={{
              background: isDark
                ? 'linear-gradient(145deg, #64748b 0%, #475569 50%, #334155 100%)'
                : 'linear-gradient(145deg, #ffffff 0%, #fefefe 50%, #f8fafc 100%)',
              boxShadow: knobShadow[mode],
              border: isDark ? '2px solid rgba(148,163,184,.3)' : '2px solid rgba(255,255,255,.9)',
            }}
            initial={false}
            animate={{ x: isDark ? 46 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,.4) 0%, transparent 40%, rgba(0,0,0,.1) 100%)',
                mixBlendMode: 'overlay',
              }}
            />
            {ripples.map((r) => (
              <motion.span
                key={r.id}
                className="pointer-events-none absolute size-[10px] rounded-full"
                style={{
                  background: isDark
                    ? 'radial-gradient(circle, rgba(147,197,253,.5) 0%, rgba(147,197,253,0) 70%)'
                    : 'radial-gradient(circle, rgba(251,191,36,.7) 0%, rgba(251,191,36,0) 70%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isDark ? 6 : 8, opacity: [0, 1, 0] }}
                transition={{ duration: isDark ? 0.5 : r.duration, delay: r.delay, ease: 'easeOut' }}
              />
            ))}
            <span className="relative z-10" aria-hidden="true">
              {isDark ? <Moon size={20} className="text-yellow-200" /> : <Sun size={20} className="text-amber-500" />}
            </span>
          </motion.span>
        </motion.button>
      </div>
    </div>
  )
}
