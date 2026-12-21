import type { CSSProperties, ReactNode } from 'react'
import { useSeenOnce } from '../hooks/useSeenOnce'

type RevealItemProps = {
  children: ReactNode
  /** Position in the list. Later items start slightly later. */
  order: number
}

/** A list item that fades up the first time it scrolls into view. */
export function RevealItem({ children, order }: RevealItemProps) {
  const { ref, seen } = useSeenOnce<HTMLLIElement>()

  return (
    <li
      ref={ref}
      data-visible={seen}
      className="reveal"
      style={{ '--order': order } as CSSProperties}
    >
      {children}
    </li>
  )
}
