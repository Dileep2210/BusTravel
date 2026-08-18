import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Bus from './Bus'
import Car from './Car'
import Cloud from './Cloud'
import './RoadScene.css'

/**
 * The site's signature animated moment: a sunset road scene with a hero bus
 * and traffic looping continuously left-to-right, drifting clouds, a
 * scrolling dashed lane line, and mouse-reactive parallax on the sky and
 * cloud layers — all built from hand-drawn SVG, no external assets required.
 */
export default function RoadScene() {
  const busRef = useRef<HTMLDivElement>(null)
  const car1Ref = useRef<HTMLDivElement>(null)
  const car2Ref = useRef<HTMLDivElement>(null)
  const car3Ref = useRef<HTMLDivElement>(null)
  const cloud1Ref = useRef<HTMLDivElement>(null)
  const cloud2Ref = useRef<HTMLDivElement>(null)
  const cloud3Ref = useRef<HTMLDivElement>(null)
  const skyRef = useRef<SVGSVGElement>(null)
  const cloudsLayerRef = useRef<HTMLDivElement>(null)
  const hillsRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const drive = (el: HTMLElement | null, duration: number, delay = 0) => {
        if (!el) return
        gsap.fromTo(el, { left: '-25%' }, { left: '120%', duration, delay, ease: 'none', repeat: -1 })
        const svg = el.querySelector('svg')
        if (svg) {
          gsap.to(svg, { y: -4, duration: 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut' })
        }
      }
      drive(busRef.current, 9, 0)
      drive(car1Ref.current, 12, 2.2)
      drive(car2Ref.current, 15.5, 5)
      drive(car3Ref.current, 20, 1)

      const drift = (el: HTMLElement | null, duration: number, delay = 0) => {
        if (!el) return
        gsap.fromTo(el, { left: '-18%' }, { left: '115%', duration, delay, ease: 'none', repeat: -1 })
      }
      drift(cloud1Ref.current, 55, 0)
      drift(cloud2Ref.current, 70, 10)
      drift(cloud3Ref.current, 85, 25)
    }, undefined)
    return () => ctx.revert()
  }, [])

  // Mouse-reactive parallax: the sky/hills drift a little, the cloud layer
  // drifts more (closer = faster), mirroring the depth cues used elsewhere
  // on the site.
  useEffect(() => {
    const mouse = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('mousemove', onMove)

    let raf = 0
    const tick = () => {
      current.x += (mouse.x - current.x) * 0.06
      current.y += (mouse.y - current.y) * 0.06

      if (skyRef.current) {
        skyRef.current.style.transform = `translate(${current.x * -10}px, ${current.y * -6}px) scale(1.02)`
      }
      if (hillsRef.current) {
        hillsRef.current.style.transform = `translate(${current.x * 14}px, 0)`
      }
      if (cloudsLayerRef.current) {
        cloudsLayerRef.current.style.transform = `translate(${current.x * -22}px, ${current.y * -12}px)`
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="road-scene" aria-hidden="true">
      <svg className="road-scene-sky" ref={skyRef} viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2b3570" />
            <stop offset="45%" stopColor="#ff8a5c" />
            <stop offset="75%" stopColor="#ffd08a" />
            <stop offset="100%" stopColor="#fff3e0" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff6d8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="700" fill="url(#skyGrad)" />
        <circle cx="1180" cy="330" r="230" fill="url(#sunGlow)" />
        <circle cx="1180" cy="330" r="70" fill="#ffe9b8" />

        <g ref={hillsRef}>
          <path d="M0 460 Q200 380 420 450 T900 430 T1600 470 V700 H0 Z" fill="#f2b98a" opacity="0.7" />
          <path d="M0 520 Q260 430 560 500 T1100 480 T1600 520 V700 H0 Z" fill="#e08a63" opacity="0.85" />
        </g>
      </svg>

      <div className="clouds-layer" ref={cloudsLayerRef}>
        <div className="cloud cloud-1" ref={cloud1Ref}>
          <Cloud />
        </div>
        <div className="cloud cloud-2" ref={cloud2Ref}>
          <Cloud />
        </div>
        <div className="cloud cloud-3" ref={cloud3Ref}>
          <Cloud />
        </div>
      </div>

      <div className="road-strip">
        <div className="road-lane-lines" />
      </div>

      <div className="vehicle vehicle-lane-3" ref={car3Ref}>
        <Car bodyColor="#8b5cf6" />
      </div>
      <div className="vehicle vehicle-lane-2" ref={car2Ref}>
        <Car bodyColor="#0ea5a4" />
      </div>
      <div className="vehicle vehicle-lane-1" ref={car1Ref}>
        <Car bodyColor="#ffc857" />
      </div>
      <div className="vehicle vehicle-bus" ref={busRef}>
        <Bus />
      </div>
    </div>
  )
}
