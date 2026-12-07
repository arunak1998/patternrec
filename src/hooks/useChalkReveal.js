import { useEffect } from 'react'

// Adds .is-drawn to every [data-chalk] heading the first time it scrolls into view.
// The CSS only hides headings when the user allows motion, so this is safe either way.
export function useChalkReveal() {
  useEffect(() => {
    const headings = document.querySelectorAll('[data-chalk]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-drawn')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [])
}
