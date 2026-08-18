import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'

/**
 * Fades + lifts each route's content into place on navigation, so moving
 * between pages feels like part of the same animated experience instead of
 * an abrupt swap.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power2.out',
        // This wrapper never unmounts between routes, so a lingering inline
        // transform would silently turn it into the containing block for
        // any `position: fixed` element rendered inside a page (a real bug
        // hit elsewhere in this app — see SeatSelectModal's use of a
        // portal). Clear it once the entrance finishes.
        clearProps: 'transform',
      },
    )
  }, [pathname])

  return <div ref={ref}>{children}</div>
}
