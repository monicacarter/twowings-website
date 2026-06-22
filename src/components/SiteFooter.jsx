export default function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">
            Two<span className="nav__name-accent">Wings</span>
          </span>
          <p className="footer__tag">
            When equality takes flight, humanity soars.
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          <a href="#concept">The Two Wings</a>
          <a href="#mission">Mission</a>
          <a href="#impact">Impact</a>
          <a href="#donate">Donate</a>
        </nav>

        <p className="footer__legal">
          © {year} TwoWings. A registered education charity.
        </p>
      </div>
    </footer>
  )
}
