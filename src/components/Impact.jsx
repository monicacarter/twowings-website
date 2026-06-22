import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// NOTE: placeholder figures — replace with TwoWings' verified impact data.
const STATS = [
  { value: 48000, suffix: '+', label: 'Children in school' },
  { value: 320, suffix: '', label: 'Partner classrooms' },
  { value: 27, suffix: '', label: 'Communities reached' },
  { value: 94, suffix: '%', label: 'Stay enrolled year on year' },
]

function formatNumber(n) {
  return Math.round(n).toLocaleString('en-US')
}

export default function Impact() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      el.querySelectorAll('[data-count]').forEach((node) => {
        const end = Number(node.dataset.count)
        const suffix = node.dataset.suffix || ''
        const counter = { v: 0 }
        gsap.to(counter, {
          v: end,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: node, start: 'top 85%', once: true },
          onUpdate: () => {
            node.firstChild.textContent = formatNumber(counter.v) + suffix
          },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="impact" className="section impact" ref={ref}>
      <div className="container">
        <div className="impact__head" data-reveal-group>
          <p className="eyebrow" data-reveal>
            The lift so far
          </p>
          <h2 className="display impact__title" data-reveal>
            Equality, in numbers.
          </h2>
        </div>

        <dl className="impact__grid">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <dt
                className="display stat__value"
                data-count={s.value}
                data-suffix={s.suffix}
              >
                <span>0{s.suffix}</span>
              </dt>
              <dd className="stat__label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
