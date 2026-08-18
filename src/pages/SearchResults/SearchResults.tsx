import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import SearchWidget from '../../components/SearchWidget/SearchWidget'
import SeatSelectModal from '../../components/SeatMap/SeatSelectModal'
import { generateSearchResults, type SearchResultBus } from '../../data/mockData'
import './SearchResults.css'

type SortKey = 'departure' | 'price' | 'rating'

interface ResultCardProps {
  bus: SearchResultBus
  passengers: number
  from: string
  to: string
  date: string
}

function ResultCard({ bus, passengers, from, to, date }: ResultCardProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [bookedSeats, setBookedSeats] = useState<string[] | null>(null)

  const isBooked = bookedSeats !== null

  return (
    <div className={`result-card${isBooked ? ' selected' : ''}`}>
      <div className="result-main">
        <div className="result-operator">
          <span className="operator-name">{bus.operator}</span>
          <span className="type-badge">{bus.type}</span>
        </div>

        <div className="result-timing">
          <div className="time-block">
            <span className="time">{bus.departure}</span>
            <span className="time-label">Departs</span>
          </div>
          <div className="duration-block">
            <span className="duration-line" />
            <span className="duration-label">{bus.duration}</span>
          </div>
          <div className="time-block">
            <span className="time">{bus.arrival}</span>
            <span className="time-label">Arrives</span>
          </div>
        </div>

        <div className="result-meta">
          <span className="rating-chip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
            </svg>
            {bus.rating}
          </span>
          <span className="seats-left">{bus.seatsLeft} seats left</span>
        </div>
      </div>

      <div className="result-amenities">
        {bus.amenities.map((a) => (
          <span key={a} className="amenity-chip">
            {a}
          </span>
        ))}
      </div>

      <div className="result-price-col">
        <span className="result-price">${bus.price}</span>
        {isBooked ? (
          <div className="booked-summary">
            <button type="button" className="btn btn-selected" onClick={() => setModalOpen(true)}>
              Seats {bookedSeats.join(', ')} ✓
            </button>
            <button type="button" className="change-seats-link" onClick={() => setModalOpen(true)}>
              Change seats
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
            Select Seat
          </button>
        )}
      </div>

      {modalOpen && (
        <SeatSelectModal
          bus={bus}
          passengers={passengers}
          from={from}
          to={to}
          date={date}
          initialSelected={bookedSeats ?? undefined}
          onClose={() => setModalOpen(false)}
          onConfirm={(seatIds) => setBookedSeats(seatIds)}
        />
      )}
    </div>
  )
}

export default function SearchResults() {
  const [params] = useSearchParams()
  const from = params.get('from') ?? 'Meridian'
  const to = params.get('to') ?? 'Northgate'
  const date = params.get('date') ?? new Date().toISOString().slice(0, 10)
  const passengers = params.get('passengers') ?? '1'

  const allResults = useMemo(() => generateSearchResults(from, to, date), [from, to, date])

  const [sortKey, setSortKey] = useState<SortKey>('departure')
  const [typeFilter, setTypeFilter] = useState<string[]>([])

  const busTypes = useMemo(() => Array.from(new Set(allResults.map((r) => r.type))), [allResults])

  const results = useMemo(() => {
    let list = allResults
    if (typeFilter.length) {
      list = list.filter((r) => typeFilter.includes(r.type))
    }
    const sorted = [...list]
    if (sortKey === 'price') sorted.sort((a, b) => a.price - b.price)
    else if (sortKey === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    else sorted.sort((a, b) => a.departure.localeCompare(b.departure))
    return sorted
  }, [allResults, typeFilter, sortKey])

  const toggleType = (t: string) => {
    setTypeFilter((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
  }

  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="search-results-page">
      <div className="search-results-hero container">
        <SearchWidget initialFrom={from} initialTo={to} initialDate={date} initialPassengers={Number(passengers)} variant="compact" />
      </div>

      <div className="container results-layout">
        <aside className="results-filters">
          <h3>Bus Type</h3>
          <div className="filter-list">
            {busTypes.map((t) => (
              <label className="filter-checkbox" key={t}>
                <input type="checkbox" checked={typeFilter.includes(t)} onChange={() => toggleType(t)} />
                {t}
              </label>
            ))}
          </div>

          <h3>Sort By</h3>
          <div className="filter-list">
            {(
              [
                ['departure', 'Earliest Departure'],
                ['price', 'Lowest Price'],
                ['rating', 'Highest Rated'],
              ] as [SortKey, string][]
            ).map(([key, label]) => (
              <label className="filter-radio" key={key}>
                <input type="radio" name="sort" checked={sortKey === key} onChange={() => setSortKey(key)} />
                {label}
              </label>
            ))}
          </div>
        </aside>

        <div className="results-main">
          <div className="results-summary">
            <h1>
              {from} <span className="arrow">→</span> {to}
            </h1>
            <p>
              {results.length} buses found &middot; {formattedDate} &middot; {passengers}{' '}
              {passengers === '1' ? 'passenger' : 'passengers'}
            </p>
          </div>

          {results.length === 0 ? (
            <p className="no-results">No buses match those filters. Try clearing a filter above.</p>
          ) : (
            <Reveal as="div" className="results-list" stagger={0.06} y={24}>
              {results.map((bus) => (
                <ResultCard bus={bus} passengers={Number(passengers) || 1} from={from} to={to} date={date} key={bus.id} />
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </div>
  )
}
