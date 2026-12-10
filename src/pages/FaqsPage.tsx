import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import { buildBreadcrumbSchema, buildFaqSchema } from '../data/seoData'

const FAQS_TITLE =
  'Basalt Rebar FAQs — ACI Codes, Geo-Mesh, Chopped Fiber & Safety | Diamond Basalt'
const FAQS_DESC =
  'Engineering answers on volcanic basalt rebar (BFRP), ACI 440.1R & 440.6-08 compliance, Basalt Geo-Mesh asphalt reinforcement, chopped concrete fiber, and 982°C fireproof basalt fabrics.'
const FAQS_KEYWORDS = [
  'basalt rebar FAQ',
  'what is basalt rebar',
  'does basalt rebar meet ACI 440 codes',
  'what is basalt geo-mesh',
  'basalt chopped fiber concrete uses',
  'basalt woven fabric fire protection',
  'is basalt fiber safe non-carcinogenic',
  'basalt rebar vs fiberglass vs steel',
]

export function FaqsPage() {
  const accordionRef = useRef<HTMLElement>(null)
  const [allOpen, setAllOpen] = useState(false)

  const syncAllOpen = () => {
    const items = accordionRef.current?.querySelectorAll('details')
    if (!items || items.length === 0) return
    setAllOpen(Array.from(items).every((d) => d.open))
  }

  const toggleAll = () => {
    const items = accordionRef.current?.querySelectorAll('details')
    if (!items) return
    const next = !allOpen
    items.forEach((d) => {
      d.open = next
    })
    setAllOpen(next)
  }

  return (
    <article>
      <SeoHead
        title={FAQS_TITLE}
        description={FAQS_DESC}
        path="/faqs"
        keywords={FAQS_KEYWORDS}
        jsonLd={[
          buildFaqSchema({
            name: FAQS_TITLE,
            description: FAQS_DESC,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Basalt FAQs', path: '/faqs' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Basalt FAQs' }]}
        eyebrow="Knowledge Base"
        eyebrowSub="6 Technical Topics"
        title="Frequently Asked"
        titleAccent="Questions"
        subtitle="Technical answers on volcanic basalt composition, thermal protection, Geo-Mesh, ACI 440 building codes, chopped fiber, and fireproof basalt woven fabrics."
        stats={[
          { label: '−260°C to +982°C Thermal', tone: 'crimson' },
          { label: 'ACI 440.1R & 440.6-08', tone: 'azure' },
          { label: '100% Inert Mineral', tone: 'azure' },
        ]}
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap wrap--narrow ip-band__wrap">
          <div className="ip-faq-bar">
            <div>
              <div className="ip-kicker ip-kicker--white" style={{ marginBottom: 0 }}>
                <span className="ip-kicker__dot" aria-hidden="true" />
                <span>Engineering Reference</span>
                <span className="ip-kicker__sep" aria-hidden="true" />
                <span className="ip-kicker__sub">6 Topics</span>
              </div>
            </div>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              aria-expanded={allOpen}
              onClick={toggleAll}
            >
              {allOpen ? 'Collapse All' : 'Expand All'}
            </button>
          </div>

          <section
            ref={accordionRef}
            className="faq-accordion"
            aria-label="Basalt Frequently Asked Questions"
          >
            <details open onToggle={syncAllOpen}>
              <summary>Q. What is Basalt?</summary>
              <div className="faq-answer">
                <p>
                  A. Basalt is a common extrusive volcanic rock. An inert rock found worldwide,
                  basalt is the generic term for solidified volcanic lava. Safe and abundant, basalt
                  rock has long been known for its thermal properties, strength and durability.
                </p>
                <p>
                  We offer basalt fibers in a 100 percent mineral, continuous-filament form.
                </p>
              </div>
            </details>

            <details onToggle={syncAllOpen}>
              <summary>Q. What makes Basalt special?</summary>
              <div className="faq-answer">
                <p>
                  A. <strong>Superior Thermal Protection.</strong> Our Basalt has a thermal range of
                  &minus;260&deg;C to +982&deg;C (1800&deg;F) and melt point of 1450&deg;C. Fibers
                  are ideal for fire protection and insulative applications.
                </p>
                <p>
                  Basalt fibers are 100% natural and inert. They have been tested and proven to be
                  non-carcinogenic and non-toxic. Manmade fibers with a diameter of six microns or
                  less are considered an inhalant hazard.
                </p>
                <p>
                  <strong>Durable:</strong> Tough and long-lasting, fibers deliver acid, alkali,
                  moisture and solvent resistance surpassing most mineral and synthetic fibers. They
                  are immune to nuclear radiation, UV light, biologic and fungal contamination.
                </p>
                <p>
                  Fibers and fabrics can take the heat and take a pounding. They&apos;re stronger
                  and more stable than alternative mineral and glass fibers, with tenacity that
                  exceeds steel fibers many times over.
                </p>
                <p>
                  We partner with our fiber manufacturing facilities, ensuring customers reliable,
                  consistent supply of fiber products at predictable prices.
                </p>
              </div>
            </details>

            <details onToggle={syncAllOpen}>
              <summary>Q. What is Basalt Geo-Mesh?</summary>
              <div className="faq-answer">
                <p>
                  A. Basalt Geo-Mesh offers a number of advantages over metal or glass fiber used
                  for pavement reinforcement:
                </p>
                <ul>
                  <li>Ecologically safe.</li>
                  <li>Withstands very high temperature of molten asphalt.</li>
                  <li>Very high strength and durability. Alkali-resistant and chemically inert.</li>
                  <li>Corrosion-resistant. Will not damage tires if exposed to road surface.</li>
                  <li>
                    2.7 times lighter than metallic mesh, for easier handling and reduced transport
                    costs. Up to 47% increase in asphalt surface life on roads and highways.
                  </li>
                  <li>
                    Basalt Geo-Mesh is also ideal for soil and embankment stabilization and
                    land-fill coverings due to its high strength and environmental and ecological
                    safety.
                  </li>
                </ul>
              </div>
            </details>

            <details onToggle={syncAllOpen}>
              <summary>Q. Does Basalt Rebar meet ACI codes?</summary>
              <div className="faq-answer">
                <p>
                  Yes, basalt FRP rebar is used as per ACI 440.1R-06. The construction use is
                  dictated by code 440.6-08. It is specified by 440.5-08 and tested according to
                  ASTM D7205 and several other test methods. ASTM testing of Basalt FRP rebar shows
                  that Basalt FRP rebar easily meets the performance requirements of ACI 440.6-08.{' '}
                  <Link to="/basalt-rebar-aci-codes" style={{ fontWeight: 600 }}>
                    Click here for more basalt rebar ACI Code details &rarr;
                  </Link>
                </p>
              </div>
            </details>

            <details onToggle={syncAllOpen}>
              <summary>Q. What is Basalt Chopped Fiber used for?</summary>
              <div className="faq-answer">
                <p>
                  A. Used to strengthen concrete pour and castings, Basalt fibers do not chip off
                  and are stronger than fiberglass. Basalt &lsquo;chopped&rsquo; fiber is continuous
                  filament cut to predetermined lengths to suit a particular application.
                </p>
                <ul>
                  <li>
                    Usually coated with a sizing/binder to make them compatible with other materials
                    and elements with which it has to coexist in the primary end product (concrete
                    mix, for instance).
                  </li>
                  <li>
                    The ability of the basalt fiber to accept sizing is good. This is known as
                    &lsquo;wetout&rsquo;.
                  </li>
                  <li>High tensile strength, alkali resistant, and high thermal resistance.</li>
                  <li>No carcinogenic risk or other health hazards; completely inert.</li>
                  <li>Resistant to acids and aggressive chemicals.</li>
                  <li>
                    High E modulus resulting in excellent specific tenacity (three times that of
                    steel fiber), good fatigue resistance, and electro-magnetic resistance.
                  </li>
                </ul>
                <p style={{ fontWeight: 700, marginTop: 16 }}>
                  Typical uses for chopped fiber strands:
                </p>
                <ul>
                  <li>
                    Best reinforcement for concrete due to its tensile strength and natural
                    resistance to deterioration from alkali.
                  </li>
                  <li>
                    Reinforcement for composites, polyester/epoxy resins and plastics as used in
                    automotive body panels, boat hulls and pultruded products.
                  </li>
                  <li>Friction materials such as brake pads and linings.</li>
                  <li>Manufacture of basalt mat/felt and high-temperature insulation applications.</li>
                  <li>Passive fire protection materials and high-performance automotive muffler filler.</li>
                  <li>
                    Filler for gypsum and sheetrock board requiring increased &lsquo;burn-thru&rsquo;
                    capability to meet building regulations.
                  </li>
                </ul>
              </div>
            </details>

            <details onToggle={syncAllOpen}>
              <summary>Q. What is Basalt Woven Fabric?</summary>
              <div className="faq-answer">
                <p>
                  A. Fireproof fabrics woven from yarns made from continuous-filament basalt, these
                  fabrics are manufactured to varying thickness, weight, weave pattern and weaving
                  technique according to end-use requirements.
                </p>
                <ul>
                  <li>Good adhesion characteristics for coatings.</li>
                  <li>Non-combustible and fire-resistant.</li>
                  <li>Excellent tensile strength.</li>
                  <li>Maintains integrity at temperatures up to 1800&deg;F / 982&deg;C.</li>
                  <li>Resistant to electromagnetic radiation.</li>
                </ul>
                <p style={{ fontWeight: 700, marginTop: 16 }}>
                  High-performance applications from construction to clothing:
                </p>
                <ul>
                  <li>
                    Fire curtains for fire protection and containment (Tested and certified to BS
                    476).
                  </li>
                  <li>
                    Wall laminate to enhance burn-through times to meet building codes and
                    regulations.
                  </li>
                  <li>Filtration material for industrial emission stacks and bag-houses.</li>
                  <li>Roof protection from fire devastation &amp; fireproof clothing.</li>
                  <li>Reinforcement in composites &amp; electromagnetic shields.</li>
                </ul>
              </div>
            </details>
          </section>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
