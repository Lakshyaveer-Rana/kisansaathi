const SUN_RAYS = Array.from({ length: 20 }, (_, index) => index * 18)

// [x, y, size] of each plant, back row first.
const CROPS = [
  [30, 268, 0.8],
  [78, 262, 0.8],
  [126, 263, 0.8],
  [176, 268, 0.8],
  [228, 271, 0.8],
  [282, 270, 0.8],
  [336, 266, 0.8],
  [22, 306, 1.1],
  [70, 301, 1.1],
  [408, 296, 1.1],
  [454, 293, 1.1],
] as const

const BRANCH_ANGLES = [-64, -40, -16, 10, 34, 60]

/** Sunrise over a field, with a farmer and bullock drawn in the style of Warli painting. */
export function FieldIllustration() {
  return (
    <svg
      viewBox="0 0 480 360"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax slice"
      className="h-42 w-full rounded-3xl md:h-auto"
    >
      <defs>
        <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6c15a" />
          <stop offset=".6" stopColor="#fde9bd" />
        </linearGradient>
      </defs>
      <path fill="url(#dawn)" d="M0 0h480v360H0z" />

      <g className="sun-rise">
        <circle cx="236" cy="178" r="44" fill="#f2a900" />
        <circle
          cx="236"
          cy="178"
          r="32"
          fill="none"
          stroke="#fbf7ee"
          strokeWidth="2.5"
          strokeDasharray="3 6"
        />
        {SUN_RAYS.map((angle) => (
          <path
            key={angle}
            d="m231 128 5-15 5 15z"
            fill="#c65d3b"
            transform={`rotate(${angle} 236 178)`}
          />
        ))}
      </g>

      <path
        d="M76 118q8-9 14 0 6-9 14 0M112 96q6-7 11 0 5-7 11 0M352 104q7-8 12 0 5-8 12 0"
        fill="none"
        stroke="#4e342e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path fill="#9cc069" d="M0 205c80-50 150-35 220-10s160-50 260-8v173H0z" />
      <path fill="#5c9f4a" d="M0 242c100-48 190-10 270-16s150-26 210 2v132H0z" />

      <g transform="translate(410 252)" fill="none" strokeLinecap="round">
        <path d="M0 6v-66" stroke="#4e342e" strokeWidth="7" />
        {BRANCH_ANGLES.map((angle) => (
          <g key={angle} transform={`translate(0 -52) rotate(${angle})`}>
            <path d="M0 0v-52" stroke="#4e342e" strokeWidth="2.5" />
            <path
              d="M0-14v-42"
              stroke="#1b5e20"
              strokeWidth="13"
              strokeLinecap="butt"
              strokeDasharray="3 4"
            />
          </g>
        ))}
      </g>

      <path fill="#2e7d32" d="M0 270c120-26 260 14 480-14v104H0z" />
      {CROPS.map(([x, y, size], index) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size})`}>
          <g className="sway" style={{ animationDelay: `${index * -0.7}s` }}>
            <path d="M0 0v-30" stroke="#c5e08a" strokeWidth="2.5" />
            <path
              fill="#c5e08a"
              d="M0-2c-3-9-9-13-15-14 0 8 6 14 15 14ZM0-2c3-9 9-13 15-14 0 8-6 14-15 14ZM0-13c-2-7-6-10-11-11 0 6 4 11 11 11ZM0-13c2-7 6-10 11-11 0 6-4 11-11 11Z"
            />
            <ellipse cy="-33" rx="4" ry="8" fill="#f2a900" />
          </g>
        </g>
      ))}

      <path fill="#a8482a" d="M0 326c160-18 320 2 480-16v50H0z" />

      {/* Warli figures: people and animals built from circles, triangles and lines. */}
      <g
        transform="translate(140 332) scale(1.15)"
        fill="#fff"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="0" cy="-67" r="6" />
        <path d="M-12-57h24L0-38zM0-39l9 17H-9z" />
        <g fill="none">
          <path d="m-5-22-9 11 2 11M5-22l7 11-1 11M12-57l10 13 14 6M-12-57l-9 12 11 6" />
          <path d="m34-46 14 42M44-15 152-41M40-3h16" />
          <path d="M104-40q-9 8-5 21M114-22l-4 22M121-22l3 22M144-22l-3 22M151-22l5 22" />
          <path d="M160-55q-3-9 4-13M167-54q6-7 3-14" />
        </g>
        <path d="M104-41h52l-8 19h-36zM150-42l12-14 16 9-6 6-10-2-6 6z" />
      </g>
    </svg>
  )
}
