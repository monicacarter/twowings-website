/**
 * "The Two Wings" — the founding metaphor, told as a quiet, full-bleed beat
 * that lets the flight footage carry the moment.
 */
export default function Concept() {
  return (
    <section id="concept" className="section concept">
      <div className="container container--narrow concept__inner" data-reveal-group>
        <p className="eyebrow" data-reveal>
          The idea
        </p>
        <p className="display concept__line" data-reveal>
          “The world of humanity has two wings.”
        </p>
        <p className="lead concept__body" data-reveal>
          One wing is knowledge. The other is opportunity. A bird cannot fly on
          a single wing — and a society cannot rise while half its children are
          held to the ground.
        </p>
        <p className="lead concept__body" data-reveal>
          When both wings are <span className="em">equally developed</span>, the
          bird is ready to soar.
        </p>
      </div>
    </section>
  )
}
