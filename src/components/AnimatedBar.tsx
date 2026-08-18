import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface AnimatedBarProps {
  width: string
  className?: string
  delay?: number
}

/** A track-fill bar that animates its width from 0 to the target once visible. */
export default function AnimatedBar({ width, className, delay = 0 }: AnimatedBarProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { width: '0%' },
        {
          width,
          duration: 1.4,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [width, delay])

  return <div className={className} ref={ref} />
}
