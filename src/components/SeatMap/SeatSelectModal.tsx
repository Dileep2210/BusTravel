import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'
import SeatMap from './SeatMap'
import { generateSeatMap } from '../../data/seatMap'
import type { SearchResultBus } from '../../data/mockData'
import './SeatSelectModal.css'

interface SeatSelectModalProps {
  bus: SearchResultBus
  passengers: number
  from: string
  to: string
  date: string
  initialSelected?: string[]
  onClose: () => void
  onConfirm: (seatIds: string[]) => void
}

export default function SeatSelectModal({
  bus,
  passengers,
  from,
  to,
  date,
  initialSelected,
  onClose,
  onConfirm,
}: SeatSelectModalProps) {
  const layout = useMemo(() => generateSeatMap(bus), [bus])
  const [selected, setSelected] = useState<Set<string>>(() => new Set(initialSelected ?? []))
  const [warning, setWarning] = useState('')
  const backdropRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const warningTimeout = useRef<number | undefined>(undefined)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out' },
      )
    })
    return () => {
      document.body.style.overflow = ''
      ctx.revert()
      window.clearTimeout(warningTimeout.current)
    }
  }, [])

  const runClose = (after?: () => void) => {
    gsap.to(panelRef.current, { opacity: 0, y: 16, scale: 0.97, duration: 0.22, ease: 'power2.in' })
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: () => {
        onClose()
        after?.()
      },
    })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') runClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleSeat = (seatId: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(seatId)) {
        next.delete(seatId)
        return next
      }
      if (next.size >= passengers) {
        setWarning(`You can select up to ${passengers} seat${passengers === 1 ? '' : 's'}.`)
        window.clearTimeout(warningTimeout.current)
        warningTimeout.current = window.setTimeout(() => setWarning(''), 2200)
        return prev
      }
      next.add(seatId)
      return next
    })
  }

  const totalPrice = selected.size * bus.price
  const canConfirm = selected.size === passengers
  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return createPortal(
    <div className="seat-modal-backdrop" ref={backdropRef} onClick={() => runClose()}>
      <div
        className="seat-modal"
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Select seats"
      >
        <button type="button" className="seat-modal-close" onClick={() => runClose()} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="seat-modal-header">
          <div>
            <h2>{bus.operator}</h2>
            <p>
              {bus.type} &middot; {from} → {to} &middot; {formattedDate}
            </p>
          </div>
          <div className="seat-modal-time">
            <span>{bus.departure}</span>
            <small>Departs</small>
          </div>
        </div>

        <div className="seat-modal-body">
          <div className="seat-modal-map">
            <SeatMap layout={layout} selected={selected} maxReached={selected.size >= passengers} onToggle={toggleSeat} />
            <div className="seat-legend">
              <span>
                <i className="legend-dot available" />
                Available
              </span>
              <span>
                <i className="legend-dot selected" />
                Selected
              </span>
              <span>
                <i className="legend-dot booked" />
                Booked
              </span>
            </div>
            {warning && <p className="seat-warning">{warning}</p>}
          </div>

          <aside className="seat-summary">
            <h3>Your Seats</h3>
            {selected.size === 0 ? (
              <p className="seat-summary-empty">
                Tap up to {passengers} available seat{passengers === 1 ? '' : 's'} on the map.
              </p>
            ) : (
              <ul className="seat-chip-list">
                {Array.from(selected)
                  .sort()
                  .map((id) => (
                    <li key={id} className="seat-chip">
                      {id}
                      <button type="button" onClick={() => toggleSeat(id)} aria-label={`Remove seat ${id}`}>
                        ×
                      </button>
                    </li>
                  ))}
              </ul>
            )}

            <div className="seat-summary-price">
              <div className="price-row">
                <span>
                  {selected.size} × ${bus.price}
                </span>
                <span>${totalPrice}</span>
              </div>
              <div className="price-row total">
                <span>Total</span>
                <span>${totalPrice}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary seat-confirm"
              disabled={!canConfirm}
              onClick={() => runClose(() => onConfirm(Array.from(selected)))}
            >
              {canConfirm ? 'Confirm Seats' : `Select ${passengers - selected.size} more`}
            </button>
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  )
}
