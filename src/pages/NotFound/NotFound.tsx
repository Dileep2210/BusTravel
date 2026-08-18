import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import Bus from '../../components/road-scene/Bus'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found">
      <Reveal as="div" className="not-found-content" y={30}>
        <div className="not-found-bus">
          <Bus label={false} />
        </div>
        <span className="section-eyebrow">404</span>
        <h1 className="section-heading">Looks like this route doesn't exist.</h1>
        <p>The page you're looking for must have taken a detour. Let's get you back on the road.</p>
        <Link to="/" className="btn btn-primary">
          Back Home
        </Link>
      </Reveal>
    </div>
  )
}
