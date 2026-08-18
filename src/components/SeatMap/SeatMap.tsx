import { Fragment } from 'react'
import type { Deck, SeatLayout } from '../../data/seatMap'
import './SeatMap.css'

interface SeatMapProps {
  layout: SeatLayout
  selected: Set<string>
  maxReached: boolean
  onToggle: (seatId: string) => void
}

function SeatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 10.5V6.8a2 2 0 012-2h8a2 2 0 012 2v3.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="4.3" y="10.2" width="15.4" height="6.6" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5.4 16.8v2.4M18.6 16.8v2.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function BerthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="8.5" width="18" height="8" rx="2.4" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12.2h5.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}

export default function SeatMap({ layout, selected, maxReached, onToggle }: SeatMapProps) {
  const seatAt = (deck: Deck | undefined, row: number, col: number) =>
    layout.seats.find((s) => s.deck === deck && s.row === row && s.col === col)

  return (
    <div className={`seat-map${layout.decks.length > 1 ? ' two-deck' : ''}`}>
      {layout.decks.map((deck) => (
        <div className="seat-deck" key={deck}>
          {layout.decks.length > 1 && (
            <div className="deck-label">{deck === 'lower' ? 'Lower Deck' : 'Upper Deck'}</div>
          )}

          <div className="driver-row">
            <svg viewBox="0 0 24 24" fill="none" className="wheel-icon" aria-hidden="true">
              <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <path d="M12 4.5V8M12 16v3.5M4.5 12H8M16 12h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span>Front</span>
          </div>

          <div className="seat-grid">
            {Array.from({ length: layout.rows }).map((_, row) => (
              <div className="seat-row" key={row}>
                {layout.columns.map((col, colIdx) => {
                  const seat = seatAt(layout.decks.length > 1 ? deck : undefined, row, colIdx)
                  if (!seat) return null
                  const isSelected = selected.has(seat.id)
                  const disabled = seat.booked || (!isSelected && maxReached)
                  const status = seat.booked ? 'booked' : isSelected ? 'selected' : 'available'

                  return (
                    <Fragment key={seat.id}>
                      <button
                        type="button"
                        className={`seat seat-${status}${layout.kind === 'sleeper' ? ' seat-berth' : ''}`}
                        disabled={seat.booked}
                        aria-pressed={isSelected}
                        aria-label={`Seat ${seat.id}${seat.booked ? ', booked' : isSelected ? ', selected' : ', available'}`}
                        title={seat.id}
                        onClick={() => !disabled && onToggle(seat.id)}
                      >
                        {layout.kind === 'sleeper' ? <BerthIcon /> : <SeatIcon />}
                        <span className="seat-label">{seat.id}</span>
                      </button>
                      {col.aisle && <div className="aisle-gap" aria-hidden="true" />}
                    </Fragment>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
