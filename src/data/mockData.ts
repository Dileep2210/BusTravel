export const CITIES = [
  'Meridian',
  'Northgate',
  'Rivermouth',
  'Old Harbor',
  'Sunset Valley',
  'Crestwood',
  'Bayport',
  'Millbrook',
  'Fairhaven',
  'Stonecliff',
] as const

export type City = (typeof CITIES)[number]

export interface PopularRoute {
  from: City
  to: City
  duration: string
  fare: number
  frequency: string
}

export const POPULAR_ROUTES: PopularRoute[] = [
  { from: 'Meridian', to: 'Northgate', duration: '4h 30m', fare: 18, frequency: '24 trips/day' },
  { from: 'Rivermouth', to: 'Old Harbor', duration: '3h 15m', fare: 14, frequency: '18 trips/day' },
  { from: 'Sunset Valley', to: 'Crestwood', duration: '5h 45m', fare: 22, frequency: '12 trips/day' },
  { from: 'Bayport', to: 'Millbrook', duration: '2h 20m', fare: 11, frequency: '30 trips/day' },
  { from: 'Fairhaven', to: 'Stonecliff', duration: '6h 10m', fare: 27, frequency: '9 trips/day' },
  { from: 'Meridian', to: 'Bayport', duration: '3h 50m', fare: 16, frequency: '20 trips/day' },
]

export interface FleetType {
  id: string
  name: string
  tagline: string
  amenities: string[]
  color: string
  priceFrom: number
}

export const FLEET_TYPES: FleetType[] = [
  {
    id: 'seater',
    name: 'AC Seater',
    tagline: 'Reclining seats and quick city hops.',
    amenities: ['Air Conditioning', 'USB Charging', 'Reading Light', 'Extra Legroom'],
    color: '#ff6a3d',
    priceFrom: 9,
  },
  {
    id: 'sleeper',
    name: 'Sleeper',
    tagline: 'Flat berths for long overnight runs.',
    amenities: ['Private Berth', 'Curtains', 'Blanket & Pillow', 'Charging Port'],
    color: '#0ea5a4',
    priceFrom: 19,
  },
  {
    id: 'luxury',
    name: 'Luxury Volvo',
    tagline: 'Premium cabin with the widest seats.',
    amenities: ['Wi-Fi Onboard', 'Snack Service', 'Entertainment Screen', 'Live Tracking'],
    color: '#8b5cf6',
    priceFrom: 29,
  },
  {
    id: 'semi',
    name: 'Semi-Sleeper',
    tagline: 'The comfort/price sweet spot.',
    amenities: ['Air Conditioning', 'Reclining Seats', 'USB Charging', 'Reading Light'],
    color: '#ffc857',
    priceFrom: 15,
  },
]

export interface Operator {
  name: string
  rating: number
  trips: number
}

export const OPERATORS: Operator[] = [
  { name: 'Northline Coaches', rating: 4.6, trips: 12400 },
  { name: 'Harbor Express', rating: 4.4, trips: 9800 },
  { name: 'Valley Cruiser', rating: 4.8, trips: 15200 },
  { name: 'Crestway Travels', rating: 4.3, trips: 7600 },
  { name: 'Bayline Motors', rating: 4.7, trips: 11100 },
]

export interface Offer {
  code: string
  title: string
  copy: string
  discount: string
  color: string
}

export const OFFERS: Offer[] = [
  {
    code: 'FIRST50',
    title: 'First Ride Discount',
    copy: 'New to Roadly? Take a flat discount on your very first booking.',
    discount: '50% OFF',
    color: '#ff6a3d',
  },
  {
    code: 'WEEKEND20',
    title: 'Weekend Getaway',
    copy: 'Book any Friday-to-Sunday trip and save on every seat.',
    discount: '20% OFF',
    color: '#0ea5a4',
  },
  {
    code: 'GROUP15',
    title: 'Group Travel',
    copy: 'Traveling with 4 or more? Unlock a group fare automatically.',
    discount: '15% OFF',
    color: '#8b5cf6',
  },
  {
    code: 'NIGHTOWL',
    title: 'Night Rider',
    copy: 'Overnight sleeper departures after 10pm, discounted.',
    discount: '25% OFF',
    color: '#ffc857',
  },
]

export interface Testimonial {
  name: string
  role: string
  rating: number
  quote: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priyanka M.',
    role: 'Frequent Traveler',
    rating: 5,
    quote: 'Live tracking meant I knew exactly when to head to the stop. No more guessing games waiting outside.',
  },
  {
    name: 'Tomás R.',
    role: 'Verified Rider',
    rating: 5,
    quote: 'Booked a sleeper for an overnight run and actually slept the whole way. Seats are genuinely comfortable.',
  },
  {
    name: 'Aisha K.',
    role: 'Weekend Commuter',
    rating: 4,
    quote: 'Prices beat every other app I checked for the same route. Booking took under a minute.',
  },
  {
    name: 'Daniel O.',
    role: 'Verified Rider',
    rating: 5,
    quote: 'Support actually picked up when my bus was delayed and rebooked me on the next one, no charge.',
  },
]

export interface FaqItem {
  q: string
  a: string
}

export const FAQS: FaqItem[] = [
  {
    q: 'How far in advance can I book?',
    a: 'Tickets open up to 60 days before departure, and most routes run multiple times a day so last-minute bookings are usually available too.',
  },
  {
    q: 'Can I track my bus in real time?',
    a: 'Yes — every trip includes live GPS tracking so you can see exactly where your bus is and get an accurate arrival estimate.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Free cancellation up to 6 hours before departure, with a full refund credited back to your original payment method.',
  },
  {
    q: 'Do you offer discounts for groups?',
    a: 'Automatic group pricing kicks in for bookings of 4 or more passengers on the same trip — no code needed.',
  },
]

const OPERATOR_NAMES = OPERATORS.map((o) => o.name)
const BUS_TYPES = FLEET_TYPES.map((f) => f.name)

// Total seats per bus type — shared with the seat-map generator so the
// "N seats left" shown on a result card always matches what the seat map
// can actually offer.
export const CAPACITY_BY_TYPE: Record<string, number> = {
  'AC Seater': 36,
  'Semi-Sleeper': 36,
  Sleeper: 30,
  'Luxury Volvo': 27,
}

export interface SearchResultBus {
  id: string
  operator: string
  type: string
  departure: string
  arrival: string
  duration: string
  rating: number
  seatsLeft: number
  price: number
  amenities: string[]
}

// Deterministic pseudo-random mock results so the same From/To/Date always
// produces the same list (feels real, no backend required).
export function seededRandom(seed: number) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

export function generateSearchResults(from: string, to: string, date: string): SearchResultBus[] {
  const seedStr = `${from}-${to}-${date}`
  let seed = 0
  for (let i = 0; i < seedStr.length; i += 1) seed += seedStr.charCodeAt(i) * (i + 1)
  const rand = seededRandom(seed || 42)

  const count = 5 + Math.floor(rand() * 4)
  const results: SearchResultBus[] = []

  for (let i = 0; i < count; i += 1) {
    const operator = OPERATOR_NAMES[Math.floor(rand() * OPERATOR_NAMES.length)]
    const type = BUS_TYPES[Math.floor(rand() * BUS_TYPES.length)]
    const depHour = Math.floor(rand() * 24)
    const depMin = Math.floor(rand() * 4) * 15
    const durationHours = 2 + Math.floor(rand() * 6)
    const durationMins = Math.floor(rand() * 4) * 15
    const arrHour = (depHour + durationHours + Math.floor((depMin + durationMins) / 60)) % 24
    const arrMin = (depMin + durationMins) % 60
    const price = 8 + Math.floor(rand() * 30)
    const rating = Math.round((3.6 + rand() * 1.4) * 10) / 10
    const capacity = CAPACITY_BY_TYPE[type] ?? 36
    const seatsLeft = 1 + Math.floor(rand() * (capacity - 1))

    const allAmenities = ['Wi-Fi', 'Charging Port', 'AC', 'Blanket', 'Live Tracking', 'Snacks']
    const amenities = allAmenities.filter(() => rand() > 0.45)

    results.push({
      id: `${seedStr}-${i}`,
      operator,
      type,
      departure: `${String(depHour).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`,
      arrival: `${String(arrHour).padStart(2, '0')}:${String(arrMin).padStart(2, '0')}`,
      duration: `${durationHours}h ${durationMins}m`,
      rating,
      seatsLeft,
      price,
      amenities: amenities.length ? amenities : ['AC'],
    })
  }

  return results.sort((a, b) => a.departure.localeCompare(b.departure))
}
