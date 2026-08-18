import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface RevealProps {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  y?: number
  stagger?: number
  start?: string
}

/** Fades + slides content into place the first time it scrolls into view. */
export default function Reveal({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  y = 50,
  stagger,
  start = 'top 85%',
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const targets = stagger ? Array.from(el.children) : el
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay,
          ease: 'power3.out',
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none reverse',
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [delay, y, stagger, start])

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  )
}
