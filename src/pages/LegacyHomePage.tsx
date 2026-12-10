import { useState } from 'react'
import { Phone } from 'lucide-react'
import { DiviTabs } from '../components/DiviTabs'
import { SeoHead } from '../components/SeoHead'
import { SITE_INFO } from '../data/siteData'
import { submitForm } from '../lib/formApi'

const BASALT_REBAR_TABS = [
  {
    title: 'Overview',
    content: (
      <>
        <p>
          Basalt is the future, it is ready now and proven. Basalt rebars, basalt mesh, basalt
          chopped fibers and basalt rope twine are stronger than steel and will never rust or
          corrode.
        </p>
        <p>
          Basalt is much stronger and yet lighter and lasting many dozens of years longer than the
          structures of today that are considered by DOTs to be the “standard”.
        </p>
        <p>
          <strong>The future is here</strong>, it is ready and proven and we can make sea walls and
          buildings safe and strong and long lasting.
        </p>
        <p>
          Protects structures from the elements with advanced concretes such as geo-polymers which
          are 2-3 times stronger than CO2 producing Portland cement, while also being a greener and
          waterproof solution to many problems.
        </p>
        <p>
          Basalt in geo-polymers is the strongest thing for construction. The use of traditional
          steel rebar has demonstrated that this “preferred” steel reinforcement can cause expensive
          maintenance, repair and replacement problems.
        </p>
        <p>
          Reinforced concrete structures are facing serious degradation problems due to the
          corrosion of the steel rebar inside of the concrete structures. Reinforced concrete
          structures have to be able to support the load and its own weight. As such, the greater
          the total weight to be supported, the more rebar and concrete required.
        </p>
        <p>
          The problems associated with steel rebar (corrosion, weight, etc.) are avoided with the
          use of basalt. This new alternative to steel rebar also wants to return to a straight
          state. Steel when bent, stays bent, and does not want to return to being straight like
          basalt. Build safe, build green, and build smarter because it makes monetary sense and
          keeps us alive and healthy.
        </p>
      </>
    ),
  },
  {
    title: 'Top Reasons to Choose Basalt Rebar',
    content: (
      <>
        <ul>
          <li>Basalt rebar is stronger than fiberglass and steel in tensile strength.</li>
          <li>Basalt continuous fibers are non-respirable, inert and safer to work with.</li>
          <li>Basalt has an 18 percent better elastic modulus.</li>
          <li>Basalt is UV immune and nonconductive.</li>
          <li>Basalt will not harbor bacterial or microbial growth.</li>
          <li>Basalt has better impact and does not shatter like carbon fibers.</li>
          <li>Basalt is ten times better as an electrical insulator than fiberglass.</li>
          <li>Basalt is very resistant to aggressive liquids, acids and alkalis.</li>
          <li>Basalt is longer lasting and more economical.</li>
          <li>Many times lighter than steel and yet 2-3 times stronger than steel.</li>
        </ul>
        <p>
          Basalt rebar has the same thermal coefficient expansion as concrete! Allowing thinner,
          lighter panels and decks, basalt rebar reduces the thickness and spacing between the rods
          and the concrete and surface. Much more flexible design! Smaller rods allow for more
          critical spacing and designs. Basalt rebar is easily cut to length with regular tools.
        </p>
      </>
    ),
  },
  {
    title: 'What Makes Basalt Rebar Special?',
    content: (
      <>
        <p>
          Basalt fibers are 100% natural and inert. They have been tested and proven to be
          noncarcinogenic and nontoxic. Manmade fibers with a diameter of six microns or less are
          considered an inhalant hazard.
        </p>
        <p>
          <strong>It is durable:</strong> Tough and long-lasting, fibers deliver acid, alkali,
          moisture and solvent resistance surpassing most mineral and synthetic fibers. They are
          immune to nuclear radiation, UV light, biologic and fungal contamination.
        </p>
        <p>
          It is stronger and more stable than alternative minerals, with tenacity that exceeds steel
          rebar many times over.
        </p>
      </>
    ),
  },
]

export function LegacyHomePage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [website, setWebsite] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bestTime: '',
    comment: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitting(true)
    try {
      await submitForm({
        formType: 'legacy-quote',
        ...formData,
        website,
      })
      setSubmitted(true)
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your quote request right now. Please try again or call +1-615-568-3154.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <article>
      <SeoHead
        title={`Diamond Basalt Rebar | BFRP Structural Concrete Reinforcement`}
        description="Legacy overview of Diamond Basalt Rebar (BFRP) concrete reinforcement. Visit diamondbasalt.com for the complete catalog and ASTM D7957 specs."
        path="/40-2"
        canonicalPath="/"
        noindex
      />
      <section className="page-hero bg-arch-grid">
        <div className="page-hero__glow" />
        <div className="wrap page-hero__inner">
          <div className="eyebrow">Basalt Rebar — The Ultimate Structural Component</div>
          <h1 className="page-hero__title">The Structural Component of the Future</h1>
          <div className="hero-video-frame" style={{ maxWidth: 880, marginTop: 28 }}>
            <div className="hero-video-frame__box">
              <iframe
                src="https://www.youtube.com/embed/aPThdkyhbJA?rel=0"
                title="Diamond Basalt Rebar Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <DiviTabs tabs={BASALT_REBAR_TABS} label="Basalt Rebar Information" />
        </div>
      </section>

      <section className="section section--subtle">
        <div className="wrap wrap--narrow">
          <div className="form-card">
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div className="bento-card__icon" style={{ marginInline: 'auto' }} aria-hidden="true">
                <Phone size={20} />
              </div>
              <h2 style={{ fontSize: 28, marginBottom: 6 }}>Need a quote?</h2>
              <p style={{ color: 'var(--ink-muted)' }}>
                For more information contact <strong>{SITE_INFO.contactPerson}</strong> at{' '}
                <a href={`tel:${SITE_INFO.phoneFormatted}`} style={{ fontWeight: 700 }}>
                  {SITE_INFO.phone}
                </a>
              </p>
            </div>

            {submitted ? (
              <div className="alert-success" role="status">
                <strong>Thank you, please allow 48 hours for a response.</strong> You may also email{' '}
                <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> directly.
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                />
                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="legacy-name">Name *</label>
                    <input
                      id="legacy-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <span className="field-error">Please enter your name.</span>
                  </div>
                  <div className="field">
                    <label htmlFor="legacy-email">Email *</label>
                    <input
                      id="legacy-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <span className="field-error">Please enter a valid email address.</span>
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="legacy-phone">Phone Number</label>
                    <input
                      id="legacy-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="legacy-time">Best time to contact you?</label>
                    <input
                      id="legacy-time"
                      type="text"
                      value={formData.bestTime}
                      onChange={(e) => setFormData({ ...formData, bestTime: e.target.value })}
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="legacy-comment">Your question or comment *</label>
                  <textarea
                    id="legacy-comment"
                    required
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  />
                  <span className="field-error">Please enter your question or comment.</span>
                </div>
                <div>
                  <button type="submit" className="btn btn--primary btn--lg" disabled={submitting}>
                    {submitting ? 'Sending Request…' : 'Submit Quote Request'}
                  </button>
                </div>
                {submitError && (
                  <p role="alert" className="field-error" style={{ display: 'block' }}>
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </article>
  )
}
