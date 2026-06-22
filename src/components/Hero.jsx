export default function Hero() {
  return (
    <section id="top" className="hero section">
      <div className="container hero__inner" data-reveal-group>
        <p className="eyebrow" data-reveal>
          An education charity
        </p>
        <h1 className="display hero__title" data-reveal>
          When equality<br />
          takes flight,<br />
          <span className="em">humanity soars.</span>
        </h1>
        <p className="lead hero__lead" data-reveal>
          Humanity has two wings — and only when both are equally developed can
          it rise. TwoWings exists to lift the second wing: education and
          opportunity for every child.
        </p>
        <div className="hero__actions" data-reveal>
          <a href="#donate" className="btn btn--primary">
            Give a child their wings
          </a>
          <a href="#concept" className="btn btn--ghost">
            See how
          </a>
        </div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span>Scroll to begin the flight</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}
