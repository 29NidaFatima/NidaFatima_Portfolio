import { useCallback, type HTMLAttributes, type MouseEvent } from 'react'

/** A card wrapper whose border glows toward the cursor (see .spotlight in index.css). */
export function Spotlight({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const onMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])

  return (
    <div onMouseMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </div>
  )
}
