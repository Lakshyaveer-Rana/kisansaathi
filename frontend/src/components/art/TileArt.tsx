const TILE_ART_CLASS = 'wiggle size-28 shrink-0'

/** A spotted leaf under a magnifying glass. */
export function LeafLensArt() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={TILE_ART_CLASS}>
      <path d="M10 82C4 40 30 12 80 10c2 46-22 74-62 66Z" fill="#a5d66f" />
      <path
        d="M10 86C24 58 42 38 66 24M30 60 28 40M44 45l-1-18M34 56l20 4M48 42l20 1"
        fill="none"
        stroke="#1b5e20"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="m70 74 16 16" stroke="#4e342e" strokeWidth="9" strokeLinecap="round" />
      <circle
        cx="56"
        cy="58"
        r="21"
        fill="#fbf7ee"
        fillOpacity=".88"
        stroke="#f2a900"
        strokeWidth="6"
      />
      <g fill="#a8482a">
        <circle cx="50" cy="54" r="5" />
        <circle cx="62" cy="61" r="6" />
        <circle cx="52" cy="67" r="3" />
      </g>
    </svg>
  )
}

/** Rising price bars with an arrow above them. */
export function PriceChartArt() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={TILE_ART_CLASS}>
      <rect x="6" y="6" width="84" height="84" rx="12" fill="#fbf7ee" />
      <path fill="#c65d3b" d="M16 60h13v20H16z" />
      <path fill="#283593" d="M34 52h13v28H34z" />
      <path fill="#2e7d32" d="M52 48h13v32H52zM70 36h13v44H70z" />
      <path
        d="m16 48 18-13 14 6 28-23M64 16h14v14"
        fill="none"
        stroke="#4e342e"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** A grain sack above two hands meeting in a handshake. */
export function SackHandshakeArt() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={TILE_ART_CLASS}>
      <path d="M34 18C16 32 16 62 26 66h44c10-4 10-34-8-48Z" fill="#f0d9a8" />
      <path d="M34 18c-6-6-6-10-4-12 6 4 10-2 18 0s12-4 18 0c2 2 2 6-4 12Z" fill="#e2c07c" />
      <path d="M32 18h32" stroke="#4e342e" strokeWidth="4" strokeLinecap="round" />
      <path d="M48 58V32" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" />
      <g fill="#f2a900">
        <circle cx="48" cy="29" r="4" />
        <circle cx="42" cy="36" r="4" />
        <circle cx="54" cy="36" r="4" />
        <circle cx="42" cy="45" r="4" />
        <circle cx="54" cy="45" r="4" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="m4 88 14-6" stroke="#fbf7ee" strokeWidth="17" />
        <path d="m92 88-14-6" stroke="#283593" strokeWidth="17" />
        <path d="m22 81 24-7" stroke="#8d5a3c" strokeWidth="13" />
        <path d="m74 81-24-7" stroke="#c98a5e" strokeWidth="13" />
        <path d="m45 70 8 9M51 69l7 9" stroke="#8d5a3c" strokeWidth="4" />
      </g>
    </svg>
  )
}
