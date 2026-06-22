import { useRef } from 'react'

import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useReveal } from './hooks/useReveal'

import SiteNav from './components/SiteNav'
import FlightVideo from './components/FlightVideo'
import Hero from './components/Hero'
import Concept from './components/Concept'
import Mission from './components/Mission'
import Impact from './components/Impact'
import DonateCTA from './components/DonateCTA'
import SiteFooter from './components/SiteFooter'

import './components/FlightVideo.css'
import './styles/sections.css'

export default function App() {
  const pageRef = useRef(null)

  useSmoothScroll()
  const revealScope = useReveal()

  return (
    <>
      <SiteNav />

      {/* Fixed, scroll-scrubbed flight film sits behind everything */}
      <FlightVideo scrollRef={pageRef} />

      {/* The scrollable narrative — its length is the flight's timeline */}
      <main ref={pageRef} className="page">
        <div ref={revealScope}>
          <Hero />
          <Concept />
          <Mission />
          <Impact />
          <DonateCTA />
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
