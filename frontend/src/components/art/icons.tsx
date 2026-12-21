import type { ReactNode } from 'react'

// Every icon here sits next to a text label, so all of them are hidden from screen readers.

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-7 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

export function HomeIcon() {
  return (
    <LineIcon>
      <path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6" />
    </LineIcon>
  )
}

export function LeafIcon() {
  return (
    <LineIcon>
      <path d="M5 19C4 10 10 4 20 4c0 10-5 16-13 14M5 20c2-5 5-8 9-10" />
    </LineIcon>
  )
}

export function ChartIcon() {
  return (
    <LineIcon>
      <path d="M4 4v16h16M7 15l4-4 3 2 6-7M16 6h4v4" />
    </LineIcon>
  )
}

export function BasketIcon() {
  return (
    <LineIcon>
      <path d="M3 10h18l-2 10H5L3 10ZM7 10l4-6M17 10l-4-6M9 14v3M15 14v3" />
    </LineIcon>
  )
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-9" fill="currentColor">
      <rect x="8.5" y="2" width="7" height="12" rx="3.5" />
      <path
        d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SproutLogo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="size-11 shrink-0">
      <circle cx="20" cy="20" r="20" fill="#f2a900" />
      <path
        d="M8 31q12-6 24 0"
        fill="none"
        stroke="#4e342e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M20 29V17" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 19C20 11 14 8 7 9c0 7 5 11 13 10Z" fill="#2e7d32" />
      <path d="M20 17c0-7 5-11 13-10 0 7-5 11-13 10Z" fill="#2e7d32" />
    </svg>
  )
}
