const PILLARS = [
  {
    title: 'Education',
    body: 'Classrooms, teachers, and learning materials that reach the children furthest from opportunity.',
  },
  {
    title: 'Opportunity',
    body: 'Scholarships, mentorship, and pathways that turn a year of school into a lifetime of choice.',
  },
  {
    title: 'Equality',
    body: 'Closing the gap for girls and marginalised children, so every wing develops together.',
  },
]

export default function Mission() {
  return (
    <section id="mission" className="section mission">
      <div className="container">
        <div className="mission__head" data-reveal-group>
          <p className="eyebrow" data-reveal>
            What we do
          </p>
          <h2 className="display mission__title" data-reveal>
            We build the second wing.
          </h2>
          <p className="lead" data-reveal>
            Empowered together, a child rises. We invest where it lifts whole
            communities — three pillars, one flight.
          </p>
        </div>

        <div className="mission__grid" data-reveal-group>
          {PILLARS.map((p, i) => (
            <article className="pillar" key={p.title} data-reveal>
              <span className="pillar__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display pillar__title">{p.title}</h3>
              <p className="pillar__body">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
