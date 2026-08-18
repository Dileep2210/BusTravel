import type { ReactNode } from 'react'
import Reveal from './Reveal'
import './PageIntro.css'

interface PageIntroProps {
  eyebrow: string
  title: ReactNode
  copy?: ReactNode
}

export default function PageIntro({ eyebrow, title, copy }: PageIntroProps) {
  return (
    <Reveal as="div" className="page-intro" y={30}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h1 className="section-heading">{title}</h1>
      {copy && <p className="page-intro-copy">{copy}</p>}
    </Reveal>
  )
}
