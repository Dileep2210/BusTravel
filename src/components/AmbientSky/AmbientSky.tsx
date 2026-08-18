import { useEffect, useRef } from 'react'
import './AmbientSky.css'

/**
 * A continuous, very subtle stream of drifting clouds behind every page —
 * the site-wide ambient layer, playing the same role the rising bubbles
 * play on the soda site. Sits behind all content (negative z-index) so it
 * never needs any other component to be aware of it.
 */
export default function AmbientSky() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const spawn = () => {
      const cloud = document.createElement('div')
      cloud.className = 'ambient-cloud'
      const size = Math.random() * 90 + 70
      cloud.style.width = `${size}px`
      cloud.style.top = `${Math.random() * 70}%`
      cloud.style.setProperty('--peak-opacity', String(Math.random() * 0.3 + 0.35))

      const duration = Math.random() * 40 + 50
      cloud.style.animation = `ambientDrift ${duration}s linear forwards`

      container.appendChild(cloud)
      setTimeout(() => cloud.remove(), duration * 1000)
    }

    // Seed a few immediately so the layer doesn't feel empty on first paint.
    spawn()
    const seedTimeouts = [800, 2200, 4000].map((t) => setTimeout(spawn, t))
    const interval = window.setInterval(spawn, 7000)

    return () => {
      window.clearInterval(interval)
      seedTimeouts.forEach(clearTimeout)
    }
  }, [])

  return <div className="ambient-sky" ref={containerRef} aria-hidden="true" />
}
