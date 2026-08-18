import { Link } from 'react-router-dom'
import PageIntro from '../../components/PageIntro'
import Reveal from '../../components/Reveal'
import Bus from '../../components/road-scene/Bus'
import { FLEET_TYPES } from '../../data/mockData'
import './Fleet.css'

export default function Fleet() {
  return (
    <div className="fleet-page">
      <PageIntro
        eyebrow="Our Fleet"
        title={
          <>
            A seat for every
            <br />
            kind of trip.
          </>
        }
        copy="From a quick city hop to an overnight haul, pick the cabin that matches your journey."
      />

      <Reveal as="section" className="container fleet-grid" stagger={0.12} y={40}>
        {FLEET_TYPES.map((f) => (
          <div className="fleet-card" key={f.id}>
            <div className="fleet-card-visual" style={{ background: `${f.color}14` }}>
              <Bus className="fleet-bus-icon" bodyColor={f.color} label={false} />
            </div>
            <div className="fleet-card-body">
              <h3>{f.name}</h3>
              <p className="fleet-tagline">{f.tagline}</p>
              <ul className="fleet-amenities">
                {f.amenities.map((a) => (
                  <li key={a}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke={f.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {a}
                  </li>
                ))}
              </ul>
              <div className="fleet-card-footer">
                <span className="fleet-price">
                  from <strong>${f.priceFrom}</strong>
                </span>
                <Link to="/routes" className="btn btn-outline fleet-btn">
                  Find a Bus
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Reveal>

      <Reveal as="section" className="container fleet-note" y={20}>
        <span className="section-eyebrow">Good To Know</span>
        <h2 className="section-heading">Every seat comes standard with</h2>
        <div className="fleet-note-grid">
          {['Verified Operators', 'Sanitized Cabins', 'On-Board Safety Kit', 'Free Cancellation'].map((n) => (
            <div className="fleet-note-item" key={n}>
              {n}
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
