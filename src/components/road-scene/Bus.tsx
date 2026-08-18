interface BusProps {
  className?: string
  bodyColor?: string
  label?: boolean
}

/** Flat-illustration bus, side profile, facing right. */
export default function Bus({ className, bodyColor = '#FF6A3D', label = true }: BusProps) {
  return (
    <svg className={className} viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="120" cy="110" rx="102" ry="7" fill="rgba(16,22,42,0.15)" />

      {/* main cabin */}
      <rect x="16" y="26" width="182" height="62" rx="20" fill={bodyColor} />
      {/* front nose */}
      <rect x="178" y="36" width="38" height="44" rx="16" fill={bodyColor} />

      {/* roof stripe */}
      <rect x="16" y="26" width="200" height="7" rx="3.5" fill="rgba(255,255,255,0.35)" />

      {/* side windows */}
      <rect x="28" y="40" width="150" height="24" rx="8" fill="#EAF6FF" />
      {[64, 100, 136].map((x) => (
        <rect key={x} x={x} y="40" width="4" height="24" fill={bodyColor} />
      ))}
      {/* windshield */}
      <rect x="190" y="42" width="20" height="20" rx="6" fill="#EAF6FF" />

      {/* skirt */}
      <rect x="16" y="78" width="200" height="13" rx="6" fill="rgba(16,22,42,0.2)" />
      {label && (
        <text
          x="103"
          y="88"
          textAnchor="middle"
          fontFamily="Sora, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.5"
          fill="#ffffff"
        >
          ROADLY
        </text>
      )}

      {/* lights */}
      <ellipse cx="212" cy="72" rx="4" ry="6" fill="#FFD873" />
      <ellipse cx="20" cy="72" rx="4" ry="6" fill="#FF4D4D" />

      {/* mirror */}
      <rect x="212" y="40" width="10" height="5" rx="2" fill={bodyColor} />

      {/* wheels */}
      <circle cx="56" cy="92" r="16" fill="#1B2540" />
      <circle cx="56" cy="92" r="6.5" fill="#C7CEDD" />
      <circle cx="172" cy="92" r="16" fill="#1B2540" />
      <circle cx="172" cy="92" r="6.5" fill="#C7CEDD" />
    </svg>
  )
}
