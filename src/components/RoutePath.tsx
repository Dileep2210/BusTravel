import { useEffect, useRef } from 'react'

interface RoutePathProps {
  className?: string
  duration?: number
}

/** A dashed curve between two cities with a small marker looping along it. */
export default function RoutePath({ className, duration = 3200 }: RoutePathProps) {
  const pathRef = useRef<SVGPathElement>(null)
  const dotRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const path = pathRef.current
    const dot = dotRef.current
    if (!path || !dot) return
    const length = path.getTotalLength()
    let raf = 0
    let start: number | null = null

    const tick = (t: number) => {
      if (start === null) start = t
      const elapsed = (t - start) % duration
      const progress = elapsed / duration
      const point = path.getPointAtLength(progress * length)
      dot.setAttribute('cx', String(point.x))
      dot.setAttribute('cy', String(point.y))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [duration])

  return (
    <svg className={className} viewBox="0 0 400 100" aria-hidden="true">
      <path
        ref={pathRef}
        d="M20 70 C 120 10, 280 10, 380 70"
        fill="none"
        stroke="#D9DEEA"
        strokeWidth="3"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <circle cx="20" cy="70" r="6" fill="#FF6A3D" />
      <circle cx="380" cy="70" r="6" fill="#0EA5A4" />
      <circle ref={dotRef} cx="20" cy="70" r="7" fill="#10162A" />
    </svg>
  )
}
