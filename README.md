# Roadly — Bus Travel Made Simple

A full multi-page bus-travel booking site built with React + TypeScript + Vite. The signature visual is a hand-illustrated, fully animated road scene (no external assets or 3D libraries) — a bus and cars loop continuously across a sunset skyline with drifting clouds and a scrolling dashed lane line.

## Pages

- **Home** (`/`) — animated road-scene hero with a working route search, popular routes, features, stats, and testimonials.
- **Routes** (`/routes`) — full route list with a live city filter, each card showing an animated dashed route-path with a traveling marker.
- **Fleet** (`/fleet`) — bus types (AC Seater, Sleeper, Luxury Volvo, Semi-Sleeper) with amenities and pricing.
- **Search Results** (`/search`) — reads `from`/`to`/`date`/`passengers` from the URL, generates a deterministic mock list of buses (same query always returns the same results), with sort (price/time/rating) and bus-type filters, and a full seat-selection modal per row (see below).
- **Offers** (`/offers`) — promo codes with copy-to-clipboard.
- **About** (`/about`) — company story, timeline, values, stats.
- **Contact** (`/contact`) — contact form.

## The road scene

[`src/components/road-scene/RoadScene.tsx`](src/components/road-scene/RoadScene.tsx) renders a sunset-gradient SVG sky, drifting cloud shapes, and a scrolling dashed road, then GSAP-loops a hero [`Bus`](src/components/road-scene/Bus.tsx) and three [`Car`](src/components/road-scene/Car.tsx)s left-to-right on staggered durations for a parallax effect. [`RoutePath`](src/components/RoutePath.tsx) is a lighter reusable version — a dashed curve between two points with a marker animated along it via `getPointAtLength`, used on every route card.

## Site-wide animation

Beyond the homepage hero, the whole site stays in motion, the same way the soda site's rising bubbles ran on every page:

- **[`AmbientSky`](src/components/AmbientSky/AmbientSky.tsx)** — mounted once in `App.tsx`, spawns soft drifting clouds continuously behind every page (`z-index: -1`, so no other component needs to know it exists). The direct analog of the soda site's bubble stream.
- **[`RoadDivider`](src/components/road-scene/RoadDivider.tsx)** — a slim looping road strip with its own bus and car, placed once between the routed content and the footer in `App.tsx`, so the core "vehicles driving" motif recurs on every page, not only Home.
- **Mouse parallax on the hero** — `RoadScene`'s sky/hills and cloud layers now drift opposite the cursor at different depths (hills fastest/closest, clouds slowest/farthest), on top of the vehicles already looping.
- **[`PageTransition`](src/components/PageTransition.tsx)** — fades and lifts each route's content into place on navigation instead of an abrupt swap.
- Hover micro-interactions throughout (card lifts, the Fleet bus icon nudging forward on hover, etc.).

⚠️ One thing worth knowing if you extend this: `PageTransition`'s wrapper `<div>` never unmounts between routes, so its GSAP entrance tween calls `clearProps: 'transform'` on completion. Without that, the lingering inline `transform` GSAP leaves behind would make that div the containing block for any `position: fixed` descendant — which is exactly the bug that had to be fixed in `SeatSelectModal` (solved there with a `createPortal` to `document.body`). Any new `position: fixed` element added inside routed page content should either portal out or account for this.

## Seat selection

Clicking "Select Seat" on a result opens [`SeatSelectModal`](src/components/SeatMap/SeatSelectModal.tsx), rendered through a React portal (`createPortal` to `document.body`) so it always covers the full viewport regardless of any transformed ancestor. [`src/data/seatMap.ts`](src/data/seatMap.ts) builds a deterministic seat map per bus — layout (2+2 seater, 2+1 luxury, or dual-deck sleeper berths) is chosen from the bus type, and the booked/available pattern is seeded from the bus id, so it always matches the "N seats left" already shown on the card and stays stable across re-opens.

Selecting seats is capped at the passenger count from the search, with an inline warning if you try to pick more; the summary panel shows live running totals and removable seat chips. Confirming closes the modal and turns the result card into a booked state ("Seats 1A, 2A, 3A ✓") with a "Change seats" link that reopens the modal pre-filled with the existing selection.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
```

## Notes

- All city/route/fleet/offer/review data is mock data in [`src/data/mockData.ts`](src/data/mockData.ts) — no backend required.
- Every route is code-split with `React.lazy`.
- Scroll-triggered reveals use GSAP `ScrollTrigger` via the shared [`Reveal`](src/components/Reveal.tsx) component.
