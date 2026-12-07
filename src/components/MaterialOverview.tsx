import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Layers, RefreshCw, ShieldCheck } from 'lucide-react'

const BRIEF_CHAPTERS = [
  {
    num: '01',
    accent: 'azure' as const,
    icon: Layers,
    kicker: 'Marine & Geo-Polymer Synergy',
    title: '2–3× Stronger Green Concrete Systems',
    paragraphs: [
      'The future is here, it is ready and proven and we can make sea walls and buildings safe and strong and long lasting.',
      'Protects structures from the elements with advanced concretes such as geo-polymers which are 2–3 times stronger than CO₂-producing Portland cement, while also being a greener and waterproof solution to many problems.',
    ],
  },
  {
    num: '02',
    accent: 'crimson' as const,
    icon: ShieldCheck,
    kicker: 'Corrosion & Dead-Load Elimination',
    title: 'Ending Costly Steel Rebar Degradation',
    paragraphs: [
      'Basalt in geo-polymers is the strongest thing for construction. The use of traditional steel rebar has demonstrated that this “preferred” steel reinforcement can cause expensive maintenance, repair and replacement problems.',
      'Reinforced concrete structures are facing serious degradation problems due to the corrosion of the steel rebar inside of the concrete structures. Reinforced concrete structures have to be able to support the load and its own weight. As such, the greater the total weight to be supported, the more rebar and concrete required.',
    ],
  },
  {
    num: '03',
    accent: 'azure' as const,
    icon: RefreshCw,
    kicker: 'Elastic Memory & Resilience',
    title: 'Returns Straight Under Structural Load',
    paragraphs: [
      'The problems associated with steel rebar (corrosion, weight, etc.) are avoided with the use of basalt. This new alternative to steel rebar also wants to return to a straight state. Steel when bent, stays bent, and does not want to return to being straight like basalt.',
    ],
  },
]

const PRODUCT_FORMS = ['Basalt Rebars', 'Basalt Mesh', 'Chopped Fibers', 'Rope Twine']

export function MaterialOverview() {
  return (
    <section className="overview-section" aria-labelledby="material-overview-heading">
      <div className="overview-section__grid-bg" aria-hidden="true" />
      <div className="wrap overview-section__wrap">
        <div className="overview-grid">
          {/* LEFT COLUMN — Editorial Manifesto, Callout & Material Provenance */}
          <div className="overview-left">
            <div className="overview-kicker">
              <span className="overview-kicker__dot" aria-hidden="true" />
              <span>Material Overview</span>
              <span className="overview-kicker__sep" aria-hidden="true" />
              <span className="overview-kicker__sub">Volcanic Basalt</span>
            </div>

            <h2 id="material-overview-heading" className="overview-title">
              Ready Now. Proven Worldwide.
              <br />
              <span className="overview-title__accent">Built to Outlast Steel.</span>
            </h2>

            <div className="overview-callout">
              <p className="overview-callout__lead">
                Basalt is the future, it is ready now and proven. Basalt rebars, basalt mesh, basalt
                chopped fibers and basalt rope twine are stronger than steel and will never rust or
                corrode.
              </p>
              <p className="overview-callout__sub">
                Basalt is much stronger and yet lighter and lasting many dozens of years longer than
                the structures of today that are considered by DOTs to be the “standard”.
              </p>
              <div className="overview-forms" aria-label="Basalt reinforcement forms">
                {PRODUCT_FORMS.map((form) => (
                  <span key={form} className="overview-form-chip">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    {form}
                  </span>
                ))}
              </div>
            </div>

            {/* Dual Authentic Material Provenance Showcase */}
            <div className="overview-media">
              <figure className="overview-photo overview-photo--volcanic">
                <img
                  src="/uploads/2014/11/Basalt_columns.jpg"
                  alt="Natural hexagonal volcanic basalt columns"
                  loading="lazy"
                />
                <figcaption className="overview-photo__caption">
                  <span className="overview-photo__tag overview-photo__tag--azure">Raw Origin</span>
                  <strong>Volcanic Basalt Rock</strong>
                </figcaption>
              </figure>

              <figure className="overview-photo overview-photo--rebar">
                <img
                  src="/uploads/2016/06/Basalt-Reinforcing-Bar-Pack.jpg"
                  alt="Diamond Basalt helical structural rebar diameters"
                  loading="lazy"
                />
                <figcaption className="overview-photo__caption overview-photo__caption--light">
                  <span className="overview-photo__tag overview-photo__tag--crimson">Engineered</span>
                  <strong>4mm – 12mm Helical Rebar</strong>
                </figcaption>
              </figure>
            </div>

            <div className="overview-actions">
              <Link to="/contact" className="btn btn--primary">
                Request A Quote <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/basalt-rebar" className="btn btn--outline">
                Read Technical Profile
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — Precision Architectural Engineering Dossier */}
          <div className="overview-dossier">
            <div className="overview-dossier__head">
              <div className="overview-dossier__head-left">
                <span className="overview-dossier__code">ENGINEERING BRIEF</span>
                <span className="overview-dossier__meta">Structural Concrete Performance</span>
              </div>
              <span className="overview-dossier__badge">DOT &middot; Marine &middot; Civil</span>
            </div>

            <div className="overview-chapters">
              {BRIEF_CHAPTERS.map((ch) => {
                const Icon = ch.icon
                return (
                  <div key={ch.num} className="overview-chapter">
                    <div className="overview-chapter__rail">
                      <span
                        className={`overview-chapter__icon overview-chapter__icon--${ch.accent}`}
                        aria-hidden="true"
                      >
                        <Icon size={17} strokeWidth={2} />
                      </span>
                      <span className="overview-chapter__num">{ch.num}</span>
                    </div>
                    <div className="overview-chapter__body">
                      <span
                        className={`overview-chapter__kicker overview-chapter__kicker--${ch.accent}`}
                      >
                        {ch.kicker}
                      </span>
                      <h3 className="overview-chapter__title">{ch.title}</h3>
                      {ch.paragraphs.map((text, idx) => (
                        <p key={idx} className="overview-chapter__text">
                          {text}
                        </p>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="overview-dossier__foot">
              <div className="overview-dossier__mantra">
                <CheckCircle2
                  size={18}
                  color="#26a7ff"
                  style={{ flexShrink: 0, marginTop: 2 }}
                  aria-hidden="true"
                />
                <p>
                  Build safe, build green, and build smarter because it makes monetary sense and
                  keeps us alive and healthy.
                </p>
              </div>
              <div className="overview-dossier__pills">
                <span>Zero Rust</span>
                <span>Elastic Recovery</span>
                <span>Geo-Polymer Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
