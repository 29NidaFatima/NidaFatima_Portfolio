import type { Project } from '../data/profile'

/**
 * Lightweight, illustrative visuals for each project, built from markup only
 * (no image downloads), so they stay crisp at any size and in both themes.
 */
export function ProjectVisual({ variant, className = '' }: { variant: Project['visual']; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-52 shrink-0 overflow-hidden border-b border-line bg-surface-2/50 sm:h-60 ${className}`}
    >
      <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      <div className={`absolute inset-0 ${gradients[variant]}`} />
      <div className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
        {variant === 'calendar' && <CalendarVisual />}
        {variant === 'voice' && <VoiceVisual />}
        {variant === 'tenants' && <TenantsVisual />}
        {variant === 'rag' && <RagVisual />}
        {variant === 'study' && <StudyVisual />}
      </div>
    </div>
  )
}

const gradients: Record<Project['visual'], string> = {
  calendar: 'bg-[radial-gradient(70%_80%_at_20%_0%,var(--glow),transparent_70%)]',
  voice: 'bg-[radial-gradient(70%_80%_at_80%_0%,var(--glow-2),transparent_70%)]',
  tenants: 'bg-[radial-gradient(70%_80%_at_80%_100%,var(--glow),transparent_70%)]',
  rag: 'bg-[radial-gradient(70%_80%_at_20%_100%,var(--glow-2),transparent_70%)]',
  study: 'bg-[radial-gradient(60%_80%_at_50%_0%,var(--glow),transparent_70%),radial-gradient(50%_60%_at_100%_100%,var(--glow-2),transparent_70%)]',
}

const panel = 'rounded-xl border border-line bg-surface/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] backdrop-blur'

function CalendarVisual() {
  const booked = new Set([3, 8, 9, 15, 17, 22, 23])
  const holiday = 12
  return (
    <div className={`${panel} w-full max-w-[300px] p-4`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="h-2 w-20 rounded bg-fg/70" />
        <span className="flex gap-1">
          <span className="h-2 w-6 rounded bg-accent/70" />
          <span className="h-2 w-6 rounded bg-line-strong" />
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-md ${
              booked.has(i)
                ? 'bg-accent/80'
                : i === holiday
                  ? 'bg-accent-2/50'
                  : (i % 7) > 4
                    ? 'bg-line'
                    : 'bg-line-strong/60'
            }`}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="flex items-center gap-1.5 text-[10px] text-subtle"><i className="size-2 rounded-sm bg-accent/80" />Booked</span>
        <span className="flex items-center gap-1.5 text-[10px] text-subtle"><i className="size-2 rounded-sm bg-accent-2/60" />Holiday</span>
        <span className="flex items-center gap-1.5 text-[10px] text-subtle"><i className="size-2 rounded-sm bg-[#0078d4]" />Outlook</span>
      </div>
    </div>
  )
}

function VoiceVisual() {
  const bars = [0.4, 0.7, 1, 0.6, 0.85, 0.5, 0.95, 0.65, 0.8, 0.45, 0.9, 0.55, 0.75, 0.4, 0.7]
  return (
    <div className="flex w-full max-w-[300px] flex-col gap-3">
      <div className={`${panel} self-start px-3.5 py-2.5`}>
        <span className="block h-1.5 w-36 rounded bg-fg/50" />
        <span className="mt-1.5 block h-1.5 w-24 rounded bg-fg/30" />
      </div>
      <div className={`${panel} flex items-center gap-3 px-4 py-3.5`}>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-2/20">
          <span className="pulse-dot size-3 rounded-full bg-accent-2" />
        </span>
        <div className="flex h-9 flex-1 items-center justify-between">
          {bars.map((h, i) => (
            <span
              key={i}
              className="wave-bar w-[3px] rounded-full bg-gradient-to-t from-accent-2 to-accent"
              style={{ height: `${h * 100}%`, animationDelay: `${i * 0.09}s` }}
            />
          ))}
        </div>
      </div>
      <div className={`${panel} self-end px-3.5 py-2.5`}>
        <span className="block h-1.5 w-28 rounded bg-accent/60" />
      </div>
    </div>
  )
}

function TenantsVisual() {
  const tenants = ['org_a', 'org_b', 'org_c']
  return (
    <div className="flex w-full max-w-[320px] flex-col items-center gap-3">
      <div className={`${panel} flex items-center gap-2 px-4 py-2 font-mono text-[11px] text-muted`}>
        <span className="size-1.5 rounded-full bg-accent" /> admin.console
      </div>
      <svg width="220" height="22" viewBox="0 0 220 22" className="text-line-strong">
        <path d="M110 0 V8 M110 8 H36 V22 M110 8 V22 M110 8 H184 V22" stroke="currentColor" fill="none" strokeDasharray="3 3" />
      </svg>
      <div className="grid w-full grid-cols-3 gap-2.5">
        {tenants.map((t, i) => (
          <div key={t} className={`${panel} p-2.5`}>
            <p className="mb-2 font-mono text-[10px] text-subtle">{t}</p>
            <div className="space-y-1.5">
              <span className={`block h-1.5 rounded ${i === 1 ? 'bg-accent-2/60' : 'bg-accent/60'}`} />
              <span className="block h-1.5 w-3/4 rounded bg-line-strong" />
              <span className="block h-1.5 w-1/2 rounded bg-line-strong" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 font-mono text-[10px] text-subtle">
        <span className={`${panel} px-2 py-1`}>postgres</span>
        <span className={`${panel} px-2 py-1`}>redis</span>
        <span className={`${panel} px-2 py-1`}>docker</span>
      </div>
    </div>
  )
}

function RagVisual() {
  return (
    <div className="flex w-full max-w-[320px] items-center gap-3">
      <div className="flex flex-col gap-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`${panel} w-14 p-2`}>
            <span className="block h-1 rounded bg-fg/40" />
            <span className="mt-1 block h-1 w-2/3 rounded bg-fg/25" />
            <span className="mt-1 block h-1 w-4/5 rounded bg-fg/25" />
          </div>
        ))}
      </div>
      <svg width="28" height="60" viewBox="0 0 28 60" className="shrink-0 text-accent-2">
        <path d="M0 10 C14 10 14 30 28 30 M0 30 H28 M0 50 C14 50 14 30 28 30" stroke="currentColor" fill="none" strokeOpacity="0.6" />
      </svg>
      <div className={`${panel} grid shrink-0 grid-cols-4 gap-1 p-2`}>
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className={`size-2.5 rounded-sm ${[2, 5, 11].includes(i) ? 'bg-accent' : 'bg-line-strong'}`} />
        ))}
      </div>
      <svg width="20" height="12" viewBox="0 0 20 12" className="shrink-0 text-accent">
        <path d="M0 6 H18 M13 1 L18 6 L13 11" stroke="currentColor" fill="none" />
      </svg>
      <div className={`${panel} flex-1 p-2.5`}>
        <span className="block h-1.5 rounded bg-fg/50" />
        <span className="mt-1.5 block h-1.5 w-4/5 rounded bg-fg/30" />
        <span className="mt-1.5 block h-1.5 w-3/5 rounded bg-fg/30" />
        <div className="mt-2.5 flex gap-1">
          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[8px] text-accent">[1]</span>
          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[8px] text-accent">[2]</span>
        </div>
      </div>
    </div>
  )
}

function StudyVisual() {
  const filters = ['UK', 'Masters', 'IELTS 7.0', 'Budget']
  const unis = [
    { w: 'w-24', match: 92 },
    { w: 'w-20', match: 87 },
  ]
  return (
    <div className="flex w-full max-w-[330px] flex-col gap-2.5">
      <div className={`${panel} flex items-center gap-2 px-3 py-2.5`}>
        <span className="size-3 rounded-full border-2 border-subtle" />
        <span className="h-1.5 w-32 rounded bg-fg/40" />
        <span className="ml-auto rounded-md bg-accent px-2 py-0.5 text-[9px] font-semibold text-bg">Search</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {filters.map((f, i) => (
          <span
            key={f}
            className={`rounded-full border px-2 py-0.5 font-mono text-[9px] ${
              i < 2 ? 'border-accent/40 bg-accent-soft text-accent' : 'border-line bg-surface/80 text-subtle'
            }`}
          >
            {f}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {unis.map((u, i) => (
          <div key={i} className={`${panel} p-2.5`}>
            <div className="flex items-center gap-2">
              <span className={`size-5 rounded-md ${i === 0 ? 'bg-accent-2/60' : 'bg-accent/60'}`} />
              <span className={`h-1.5 ${u.w} rounded bg-fg/50`} />
            </div>
            <span className="mt-2 block h-1 w-4/5 rounded bg-line-strong" />
            <span className="mt-1 block h-1 w-3/5 rounded bg-line-strong" />
            <div className="mt-2.5 flex items-center justify-between">
              <span className="font-mono text-[9px] text-subtle">match</span>
              <span className="font-mono text-[10px] font-semibold text-accent">{u.match}%</span>
            </div>
            <span className="mt-1 block h-1 overflow-hidden rounded bg-line">
              <span className="block h-full rounded bg-gradient-to-r from-accent to-accent-2" style={{ width: `${u.match}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
