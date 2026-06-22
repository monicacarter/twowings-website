const AMOUNTS = [
  { amount: '€25', note: 'School supplies for a child for a year' },
  { amount: '€60', note: 'A term of teaching support' },
  { amount: '€150', note: 'A full scholarship year' },
]

export default function DonateCTA() {
  return (
    <section id="donate" className="section donate">
      <div className="container container--narrow donate__inner" data-reveal-group>
        <p className="eyebrow" data-reveal>
          Lift the second wing
        </p>
        <h2 className="display donate__title" data-reveal>
          Give a child<br />their <span className="em">flight.</span>
        </h2>
        <p className="lead donate__lead" data-reveal>
          Every gift develops the second wing — and a balanced bird can soar.
          Choose an amount, or give what you can.
        </p>

        <div className="donate__amounts" data-reveal>
          {AMOUNTS.map((a) => (
            <button type="button" className="amount" key={a.amount}>
              <span className="amount__value">{a.amount}</span>
              <span className="amount__note">{a.note}</span>
            </button>
          ))}
        </div>

        <div className="donate__actions" data-reveal>
          <a href="#donate" className="btn btn--primary donate__primary">
            Donate now
          </a>
          <p className="donate__fineprint">
            TwoWings is a registered education charity. Donations may be
            tax-deductible where applicable.
          </p>
        </div>
      </div>
    </section>
  )
}
