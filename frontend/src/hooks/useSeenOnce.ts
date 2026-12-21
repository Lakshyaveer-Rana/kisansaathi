import { useEffect, useRef, useState } from 'react'

/** Report when an element first scrolls into view, to start its entrance animation. */
export function useSeenOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  // Old browsers without IntersectionObserver show the content straight away.
  const [seen, setSeen] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    if (seen || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true)
      },
      { threshold: 0.15 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen])

  return { ref, seen }
}
