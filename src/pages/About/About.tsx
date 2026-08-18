import { Link } from 'react-router-dom'
import PageIntro from '../../components/PageIntro'
import Reveal from '../../components/Reveal'
import Counter from '../../components/Counter'
import Bus from '../../components/road-scene/Bus'
import './About.css'

const TIMELINE = [
  { year: '2016', title: 'Two routes, one city', copy: 'Roadly started with a single overnight line between Meridian and Northgate.' },
  { year: '2019', title: 'Live tracking launches', copy: 'Real-time GPS rolled out fleet-wide, cutting reported no-shows by more than half.' },
  { year: '2022', title: '40+ cities connected', copy: 'Partnered with independent operators to expand coverage without cutting fares.' },
  { year: '2025', title: '2.4M riders and counting', copy: 'Now one of the region\'s largest booking platforms for intercity travel.' },
]

const VALUES = [
  { title: 'Radical Transparency', copy: 'The fare you see at search is the fare you pay — no surprise fees at checkout.' },
  { title: 'Safety First', copy: 'Every partner operator is vetted, insured, and audited on a recurring basis.' },
  { title: 'Real Support', copy: 'A live team, not a bot loop, whenever a trip needs to change.' },
]

const STATS: { to: number; decimals?: number; suffix: string; label: string }[] = [
  { to: 45, suffix: '+', label: 'Cities Served' },
  { to: 60, suffix: '+', label: 'Partner Operators' },
  { to: 2.4, decimals: 1, suffix: 'M', label: 'Riders in 2025' },
  { to: 9, suffix: '', label: 'Years on the Road' },
]

export default function About() {
  return (
    <div className="about-page">
      <PageIntro
        eyebrow="Our Story"
        title={
          <>
            Built by people who
            <br />
            hate missed buses.
          </>
        }
        copy="Roadly started as a side project to fix one bad commute. Nine years later, it's how a few million people get where they're going."
      />

      <Reveal as="section" className="container about-story" y={30}>
        <div className="about-story-visual">
          <Bus bodyColor="#ff6a3d" />
        </div>
        <div className="about-story-copy">
          <span className="section-eyebrow">Why We Started</span>
          <h2 className="section-heading">A commute that had no business being that hard.</h2>
          <p>
            Our founder missed three buses in one week — not because they were late, but because there was no way
            to know where they actually were. Roadly began as a scrappy tracking tool bolted onto one regional
            route. The booking platform came later, once it was clear that knowing where your bus is only solves
            half the problem.
          </p>
          <p>
            Today the same principle runs the whole company: show riders the truth — real positions, real prices,
            real availability — and get out of the way.
          </p>
        </div>
      </Reveal>

      <section className="container timeline-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">Milestones</span>
          <h2 className="section-heading">Nine years on the road</h2>
        </Reveal>

        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <Reveal as="div" className="timeline-item" y={30} delay={i * 0.05} key={item.year}>
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="stats-strip" stagger={0.1} y={20}>
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-value">
              <Counter to={s.to} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </Reveal>

      <section className="container values-section">
        <Reveal as="div" y={20}>
          <span className="section-eyebrow">What We Stand For</span>
          <h2 className="section-heading">The rules we don't break</h2>
        </Reveal>

        <Reveal as="div" className="values-grid" stagger={0.12} y={30}>
          {VALUES.map((v) => (
            <div className="value-card" key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.copy}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <Reveal as="section" className="container about-cta" y={30}>
        <h2 className="section-heading">Come ride with us</h2>
        <p>Search a route and see the fares, live tracking, and seat comfort for yourself.</p>
        <Link to="/routes" className="btn btn-primary">
          Explore Routes
        </Link>
      </Reveal>
    </div>
  )
}
