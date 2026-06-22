import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Reveals any descendant carrying a [data-reveal] attribute as it scrolls
 * into view, with an optional stagger when multiple are grouped under a
 * [data-reveal-group]. Returns a ref to attach to the section root.
 */
export function useReveal() {
  const scope = useRef(null)

  useEffect(() => {
    const el = scope.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Grouped, staggered reveals.
      el.querySelectorAll('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal]')
        if (!items.length) return
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: 'top 80%' },
        })
      })

      // Standalone reveals (not inside a group).
      el.querySelectorAll('[data-reveal]').forEach((item) => {
        if (item.closest('[data-reveal-group]')) return
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 85%' },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return scope
}
