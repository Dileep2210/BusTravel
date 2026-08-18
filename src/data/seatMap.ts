import { seededRandom, CAPACITY_BY_TYPE } from './mockData'
import type { SearchResultBus } from './mockData'

export type SeatKind = 'seater' | 'sleeper'
export type Deck = 'lower' | 'upper'

export interface ColumnDef {
  key: string
  /** Adds an aisle gap after this column. */
  aisle?: boolean
}

export interface Seat {
  id: string
  row: number
  col: number
  deck?: Deck
  booked: boolean
}

export interface SeatLayout {
  kind: SeatKind
  columns: ColumnDef[]
  rows: number
  decks: Deck[]
  seats: Seat[]
  capacity: number
}

const SEATER_COLUMNS: ColumnDef[] = [{ key: 'A' }, { key: 'B', aisle: true }, { key: 'C' }, { key: 'D' }]
const LUXURY_COLUMNS: ColumnDef[] = [{ key: 'A', aisle: true }, { key: 'B' }, { key: 'C' }]
const SLEEPER_COLUMNS: ColumnDef[] = [{ key: 'A' }, { key: 'B', aisle: true }, { key: 'C' }]

function hashString(s: string) {
  let hash = 0
  for (let i = 0; i < s.length; i += 1) hash += s.charCodeAt(i) * (i + 7)
  return hash || 1
}

/**
 * Builds a deterministic seat map for a given bus: layout (rows/columns,
 * single vs. double deck) is chosen from the bus type, and the same bus id
 * always produces the same booked/available pattern — matching the
 * `seatsLeft` count already shown on the search result card.
 */
export function generateSeatMap(bus: SearchResultBus): SeatLayout {
  const rand = seededRandom(hashString(bus.id))

  let kind: SeatKind = 'seater'
  let columns = SEATER_COLUMNS
  let seatsPerRow = 4
  let decks: Deck[] = ['lower']

  if (bus.type === 'Sleeper') {
    kind = 'sleeper'
    columns = SLEEPER_COLUMNS
    seatsPerRow = 3
    decks = ['lower', 'upper']
  } else if (bus.type === 'Luxury Volvo') {
    columns = LUXURY_COLUMNS
    seatsPerRow = 3
  } else if (bus.type === 'Semi-Sleeper') {
    columns = SEATER_COLUMNS
    seatsPerRow = 4
  }

  // Single source of truth for capacity, shared with the result-card
  // "seats left" count — derive row count from it rather than duplicating
  // a magic number per type.
  const targetCapacity = CAPACITY_BY_TYPE[bus.type] ?? seatsPerRow * decks.length * 9
  const rowsPerDeck = Math.max(1, Math.round(targetCapacity / seatsPerRow / decks.length))
  const totalCapacity = rowsPerDeck * seatsPerRow * decks.length

  const bookedCount = Math.max(0, Math.min(totalCapacity, totalCapacity - bus.seatsLeft))
  const bookedIndices = new Set<number>()
  while (bookedIndices.size < bookedCount) {
    bookedIndices.add(Math.floor(rand() * totalCapacity))
  }

  const seats: Seat[] = []
  let index = 0
  decks.forEach((deck) => {
    for (let row = 0; row < rowsPerDeck; row += 1) {
      columns.forEach((col, colIdx) => {
        const deckPrefix = decks.length > 1 ? (deck === 'lower' ? 'L' : 'U') : ''
        seats.push({
          id: `${deckPrefix}${row + 1}${col.key}`,
          row,
          col: colIdx,
          deck: decks.length > 1 ? deck : undefined,
          booked: bookedIndices.has(index),
        })
        index += 1
      })
    }
  })

  return { kind, columns, rows: rowsPerDeck, decks, seats, capacity: totalCapacity }
}
