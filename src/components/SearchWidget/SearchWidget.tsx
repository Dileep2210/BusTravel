import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CITIES } from '../../data/mockData'
import './SearchWidget.css'

interface SearchWidgetProps {
  initialFrom?: string
  initialTo?: string
  initialDate?: string
  initialPassengers?: number
  variant?: 'hero' | 'compact'
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

export default function SearchWidget({
  initialFrom = 'Meridian',
  initialTo = 'Northgate',
  initialDate,
  initialPassengers = 1,
  variant = 'hero',
}: SearchWidgetProps) {
  const navigate = useNavigate()
  const [from, setFrom] = useState(initialFrom)
  const [to, setTo] = useState(initialTo)
  const [date, setDate] = useState(initialDate ?? today())
  const [passengers, setPassengers] = useState(initialPassengers)
  const [error, setError] = useState('')

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (from === to) {
      setError('Pick two different cities to search a route.')
      return
    }
    setError('')
    const params = new URLSearchParams({ from, to, date, passengers: String(passengers) })
    navigate(`/search?${params.toString()}`)
  }

  return (
    <form className={`search-widget ${variant}`} onSubmit={handleSubmit}>
      <div className="search-field">
        <label htmlFor="sw-from">From</label>
        <select id="sw-from" value={from} onChange={(e) => setFrom(e.target.value)}>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="swap-btn" onClick={swap} aria-label="Swap cities">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M7 7h13M7 7l4-4M7 7l4 4M17 17H4M17 17l-4-4M17 17l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="search-field">
        <label htmlFor="sw-to">To</label>
        <select id="sw-to" value={to} onChange={(e) => setTo(e.target.value)}>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="search-field">
        <label htmlFor="sw-date">Date</label>
        <input id="sw-date" type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="search-field passengers-field">
        <label htmlFor="sw-pax">Passengers</label>
        <select id="sw-pax" value={passengers} onChange={(e) => setPassengers(Number(e.target.value))}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'Passenger' : 'Passengers'}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-primary search-submit">
        Search Buses
      </button>

      {error && <p className="search-error">{error}</p>}
    </form>
  )
}
