import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import Counter from '../../components/Counter'
import RoutePath from '../../components/RoutePath'
import { POPULAR_ROUTES, TESTIMONIALS } from '../../data/mockData'
import './HomeSections.css'

const FEATURES = [
  {
    title: 'Live Bus Tracking',
    copy: 'Watch your bus move in real time and get accurate arrival windows, not guesses.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 21c4-4.5 7-8 7-11a7 7 0 10-14 0c0 3 3 6.5 7 11z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Comfortable Seating',
    copy: 'From reclining seaters to flat sleeper berths, pick the ride that fits your trip.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M6 4v9a2 2 0 002 2h8a2 2 0 002-2V4M6 13H4v6h2M18 13h2v6h-2M6 19h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Best Fares, Guaranteed',
    copy: 'Transparent pricing with no hidden fees — what you see at search is what you pay.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M20 12l-8 8-9-9V4h7l10 8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="8" cy="8" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: '24/7 Support',
    copy: 'Real humans on call around the clock if a trip changes or plans go sideways.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M4 13a8 8 0 0116 0M4 13v4a2 2 0 002 2h1v-6H5a1 1 0 00-1 1v-1zM20 13v4a2 2 0 01-2 2h-1v-6h1a1 1 0 011 1v-1z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const STATS: { to: number; decimals?: number; suffix: string; label: string }[] = [
  { to: 45, suffix: '+', label: 'Cities Served' },
  { to: 1200, suffix: '+', label: 'Daily Departures' },
  { to: 2.4, decimals: 1, suffix: 'M', label: 'Happy Travelers' },
  { to: 96, suffix: '%', label: 'On-Time Rate' },
]

function Stars({ rating }: { rating: number }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill={i < rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  )
}

export default function HomeSections() {
  const today = new Date().toISOString().slice(0, 10)

  return (
    <>
      <section className="section routes-section container">
        <Reveal as="div" className="section-head" y={20}>
          <span className="section-eyebrow">Popular Routes</span>
          <h2 className="section-heading">Where travelers are headed</h2>
        </Reveal>

        <Reveal as="div" className="route-grid" stagger={0.12} y={40}>
          {POPULAR_ROUTES.map((r) => (
            <Link
              key={`${r.from}-${r.to}`}
              to={`/search?from=${r.from}&to=${r.to}&date=${today}&passengers=1`}
              className="route-card"
            >
              <div className="route-card-top">
                <span className="route-city">{r.from}</span>
                <span className="route-city">{r.to}</span>
              </div>
              <RoutePath className="route-path-visual" />
              <div className="route-card-bottom">
                <span>{r.duration}</span>
                <span>{r.frequency}</span>
                <span className="route-fare">from ${r.fare}</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="section features-section container">
        <Reveal as="div" className="section-head" y={20}>
          <span className="section-eyebrow">Why Roadly</span>
          <h2 className="section-heading">Built for the whole trip, not just the ticket</h2>
        </Reveal>

        <Reveal as="div" className="feature-grid" stagger={0.12} y={40}>
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
            </div>
          ))}
        </Reveal>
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

      <section className="section testimonials-section container">
        <Reveal as="div" className="section-head" y={20}>
          <span className="section-eyebrow">Rider Stories</span>
          <h2 className="section-heading">Loved by people who actually ride</h2>
        </Reveal>

        <Reveal as="div" className="testimonial-grid" stagger={0.1} y={40}>
          {TESTIMONIALS.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <Stars rating={t.rating} />
              <p>&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-author">
                <span className="author-name">{t.name}</span>
                <span className="author-role">{t.role}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <Reveal as="section" className="home-cta container" y={30}>
        <h2 className="section-heading">
          Ready for your next trip?
        </h2>
        <p>Search a route, compare buses, and book in under a minute — no account required.</p>
        <Link to="/routes" className="btn btn-primary">
          Explore Routes
        </Link>
      </Reveal>
    </>
  )
}
