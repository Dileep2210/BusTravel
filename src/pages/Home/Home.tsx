import RoadScene from '../../components/road-scene/RoadScene'
import SearchWidget from '../../components/SearchWidget/SearchWidget'
import HomeSections from './HomeSections'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero">
        <RoadScene />
        <div className="hero-overlay container">
          <div className="hero-copy">
            <span className="pill-tag">✨ 500+ routes across the region</span>
            <h1 className="hero-title">
              Travel beyond
              <br />
              <span className="accent">the horizon.</span>
            </h1>
            <p className="hero-sub">
              Book comfortable, on-time buses in seconds. Live tracking, real seat maps, and fares that don't
              surprise you at checkout.
            </p>
          </div>
        </div>
        <div className="hero-search container">
          <SearchWidget />
        </div>
      </section>

      <HomeSections />
    </>
  )
}
