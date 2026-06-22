import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Boots Lenis smooth scrolling and binds it to GSAP's ticker so that
 * ScrollTrigger and Lenis share a single source of truth for scroll
 * position. Returns nothing — it just owns the lifecycle.
 *
 * Honours prefers-reduced-motion by skipping Lenis entirely (native
 * scroll), while ScrollTrigger reveals still resolve to their end state.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReduced) {
      ScrollTrigger.refresh()
      return
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    // Drive ScrollTrigger off Lenis's scroll events.
    lenis.on('scroll', ScrollTrigger.update)

    // Single RAF loop, owned by GSAP's ticker.
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Make `window` the scroller proxy reference point.
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])
}
