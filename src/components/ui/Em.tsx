import type { ReactNode } from 'react'

/** One or two words in a heading picked out in the accent colour. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="text-accent not-italic">{children}</em>
}
