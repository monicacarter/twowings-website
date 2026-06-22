import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#concept', label: 'The Two Wings' },
  { href: '#mission', label: 'Mission' },
  { href: '#impact', label: 'Impact' },
]

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a className="nav__brand" href="#top" aria-label="TwoWings home">
          <span className="nav__mark" aria-hidden="true">
            <svg viewBox="0 0 40 24" width="40" height="24">
              <path
                d="M2 14C8 6 14 6 20 12C26 6 32 6 38 14C32 12 26 14 20 10C14 14 8 12 2 14Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="nav__name">Two<span className="nav__name-accent">Wings</span></span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#donate" className="btn btn--primary nav__cta">
          Donate
        </a>
      </div>
    </header>
  )
}
