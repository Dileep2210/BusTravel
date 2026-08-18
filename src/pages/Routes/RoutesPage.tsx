import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageIntro from '../../components/PageIntro'
import Reveal from '../../components/Reveal'
import RoutePath from '../../components/RoutePath'
import SearchWidget from '../../components/SearchWidget/SearchWidget'
import { POPULAR_ROUTES } from '../../data/mockData'
import './RoutesPage.css'

export default function RoutesPage() {
  const [query, setQuery] = useState('')
  const today = new Date().toISOString().slice(0, 10)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return POPULAR_ROUTES
    return POPULAR_ROUTES.filter(
      (r) => r.from.toLowerCase().includes(q) || r.to.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="routes-page">
      <PageIntro
        eyebrow="All Routes"
        title={
          <>
            Every road we <span style={{ color: 'var(--primary)' }}>cover.</span>
          </>
        }
        copy="Search a route directly, or browse everywhere Roadly runs today."
      />

      <div className="container search-widget-wrap">
        <SearchWidget variant="compact" />
      </div>

      <section className="container routes-list-section">
        <div className="routes-list-head">
          <h2 className="section-heading">Popular routes</h2>
          <input
            type="text"
            className="route-filter"
            placeholder="Filter by city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="no-results">No routes match "{query}". Try another city.</p>
        ) : (
          <Reveal as="div" className="route-grid" stagger={0.1} y={30}>
            {filtered.map((r) => (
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
        )}
      </section>
    </div>
  )
}
