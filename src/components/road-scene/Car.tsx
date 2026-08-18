interface CarProps {
  className?: string
  bodyColor?: string
}

/** Flat-illustration car, side profile, facing right. */
export default function Car({ className, bodyColor = '#0EA5A4' }: CarProps) {
  return (
    <svg className={className} viewBox="0 0 140 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="70" cy="64" rx="60" ry="5" fill="rgba(16,22,42,0.15)" />

      {/* lower body */}
      <rect x="8" y="34" width="124" height="20" rx="10" fill={bodyColor} />
      {/* cabin */}
      <path d="M32 34 Q36 12 52 12 H92 Q106 12 112 34 Z" fill={bodyColor} />
      {/* windows */}
      <path d="M40 32 Q43 18 54 18 H88 Q98 18 103 32 Z" fill="#EAF6FF" />
      <rect x="70" y="18" width="4" height="14" fill={bodyColor} />

      {/* lights */}
      <ellipse cx="126" cy="44" rx="3.5" ry="5" fill="#FFD873" />
      <ellipse cx="12" cy="44" rx="3.5" ry="5" fill="#FF4D4D" />

      {/* wheels */}
      <circle cx="34" cy="54" r="10" fill="#1B2540" />
      <circle cx="34" cy="54" r="4" fill="#C7CEDD" />
      <circle cx="104" cy="54" r="10" fill="#1B2540" />
      <circle cx="104" cy="54" r="4" fill="#C7CEDD" />
    </svg>
  )
}
