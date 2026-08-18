import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Bus from './Bus'
import Car from './Car'
import './RoadDivider.css'

/**
 * A slim, continuously-animated road strip reused between the last section
 * and the footer on every page — so the site's signature motion carries
 * through the whole experience, not just the homepage hero.
 */
export default function RoadDivider() {
  const busRef = useRef<HTMLDivElement>(null)
  const carRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const drive = (el: HTMLElement | null, duration: number, delay: number) => {
        if (!el) return
        gsap.fromTo(el, { left: '-20%' }, { left: '115%', duration, delay, ease: 'none', repeat: -1 })
        const svg = el.querySelector('svg')
        if (svg) gsap.to(svg, { y: -3, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      }
      drive(busRef.current, 11, 0)
      drive(carRef.current, 8, 4)
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="road-divider" aria-hidden="true">
      <div className="road-divider-lines" />
      <div className="road-divider-vehicle road-divider-car" ref={carRef}>
        <Car bodyColor="#0ea5a4" />
      </div>
      <div className="road-divider-vehicle road-divider-bus" ref={busRef}>
        <Bus label={false} />
      </div>
    </div>
  )
}
