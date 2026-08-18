interface CloudProps {
  className?: string
  tint?: string
}

export default function Cloud({ className, tint = '#ffffff' }: CloudProps) {
  return (
    <svg className={className} viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="40" cy="38" rx="35" ry="20" fill={tint} opacity="0.85" />
      <ellipse cx="80" cy="28" rx="45" ry="26" fill={tint} opacity="0.85" />
      <ellipse cx="110" cy="40" rx="30" ry="16" fill={tint} opacity="0.85" />
    </svg>
  )
}
