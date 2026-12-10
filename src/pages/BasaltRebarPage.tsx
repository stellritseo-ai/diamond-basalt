import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Layers,
  Leaf,
  Maximize2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { DiviTabs } from '../components/DiviTabs'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildTechArticleSchema,
  buildWebPageSchema,
} from '../data/seoData'

const TOP_REASONS = [
  'Basalt rebar is stronger than fiberglass and steel in tensile strength.',
  'Basalt continuous fibers are non-respirable, inert and safer to work with.',
  'Basalt has an 18 percent better elastic modulus.',
  'Basalt is UV immune and nonconductive.',
  'Basalt will not harbor bacterial or microbial growth.',
  'Basalt has better impact and does not shatter like carbon fibers.',
  'Basalt is ten times better as an electrical insulator than fiberglass.',
  'Basalt is very resistant to aggressive liquids, acids and alkalis.',
  'Basalt is longer lasting and more economical.',
  'Many times lighter than steel and yet 2-3 times stronger than steel.',
]

const SPECIAL_PILLARS = [
  {
    code: '01 / BIOLOGICAL SAFETY',
    title: '100% Natural, Inert & Non-Toxic',
    accent: 'azure' as const,
    icon: Leaf,
    body: 'Basalt fibers are 100% natural and inert. They have been tested and proven to be noncarcinogenic and nontoxic. Manmade fibers with a diameter of six microns or less are considered an inhalant hazard.',
  },
  {
    code: '02 / EXTREME LONGEVITY',
    title: 'It Is Durable Beyond Synthetic Fibers',
    accent: 'crimson' as const,
    icon: ShieldCheck,
    body: 'Tough and long-lasting, fibers deliver acid, alkali, moisture and solvent resistance surpassing most mineral and synthetic fibers. They are immune to nuclear radiation, UV light, biologic and fungal contamination.',
  },
  {
    code: '03 / STRUCTURAL TENACITY',
    title: 'Stronger & More Stable Than Steel',
    accent: 'azure' as const,
    icon: RefreshCw,
    body: 'It is stronger and more stable than alternative minerals, with tenacity that exceeds steel rebar many times over.',
  },
]

const TABS = [
  {
    title: '01 · Overview',
    content: (
      <div className="br-tab-overview">
        <div className="br-tab-overview__lead-col">
          <div className="br-tab-quote">
            <span className="br-tab-quote__tag">PROVEN CONCRETE ALTERNATIVE</span>
            <p className="br-tab-quote__primary">
              Basalt is the future, it is ready now and proven. Basalt rebars, basalt mesh, basalt
              chopped fibers and basalt rope twine are stronger than steel and will never rust or
              corrode.
            </p>
            <p className="br-tab-quote__secondary">
              Basalt is much stronger and yet lighter and lasting many dozens of years longer than
              the structures of today that are considered by DOTs to be the “standard”.
            </p>
          </div>

          <div className="br-tab-mantra">
            <CheckCircle2 size={18} color="#26a7ff" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <p>
              Build safe, build green, and build smarter because it makes monetary sense and keeps
              us alive and healthy.
            </p>
          </div>
        </div>

        <div className="br-tab-overview__detail-col">
          <div className="br-tab-block">
            <span className="br-tab-block__kicker br-tab-block__kicker--azure">
              01 / SEA WALLS &amp; GEO-POLYMER CONCRETE
            </span>
            <p>
              <strong>The future is here</strong>, it is ready and proven and we can make sea walls
              and buildings safe and strong and long lasting.
            </p>
            <p>
              Protects structures from the elements with advanced concretes such as geo-polymers
              which are 2-3 times stronger than CO2 producing Portland cement, while also being a
              greener and waterproof solution to many problems.
            </p>
          </div>

          <div className="br-tab-block">
            <span className="br-tab-block__kicker br-tab-block__kicker--crimson">
              02 / ELIMINATING STEEL CORROSION &amp; DEAD WEIGHT
            </span>
            <p>
              Basalt in geo-polymers is the strongest thing for construction. The use of traditional
              steel rebar has demonstrated that this “preferred” steel reinforcement can cause
              expensive maintenance, repair and replacement problems.
            </p>
            <p>
              Reinforced concrete structures are facing serious degradation problems due to the
              corrosion of the steel rebar inside of the concrete structures. Reinforced concrete
              structures have to be able to support the load and its own weight. As such, the
              greater the total weight to be supported, the more rebar and concrete required.
            </p>
          </div>

          <div className="br-tab-block">
            <span className="br-tab-block__kicker br-tab-block__kicker--azure">
              03 / ELASTIC RECOVERY VS. PERMANENT DEFORMATION
            </span>
            <p>
              The problems associated with steel rebar (corrosion, weight, etc.) are avoided with
              the use of basalt. This new alternative to steel rebar also wants to return to a
              straight state. Steel when bent, stays bent, and does not want to return to being
              straight like basalt.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: '02 · Top Reasons to Choose Basalt Rebar',
    content: (
      <div className="br-tab-reasons">
        <div className="br-reasons-grid">
          {TOP_REASONS.map((reason, idx) => {
            const isCrimson = idx % 2 === 0
            return (
              <div
                key={reason}
                className={`br-reason-card br-reason-card--${isCrimson ? 'crimson' : 'azure'}`}
              >
                <span className="br-reason-card__num">{String(idx + 1).padStart(2, '0')}</span>
                <CheckCircle2
                  size={16}
                  className={`br-reason-card__icon br-reason-card__icon--${isCrimson ? 'crimson' : 'azure'}`}
                  aria-hidden="true"
                />
                <p>{reason}</p>
              </div>
            )
          })}
        </div>

        <div className="br-thermal-callout">
          <div className="br-thermal-callout__icon" aria-hidden="true">
            <Flame size={19} />
          </div>
          <div>
            <span className="br-thermal-callout__tag">THERMAL COEFFICIENT &amp; JOB-SITE DESIGN</span>
            <p>
              Basalt rebar has the same thermal coefficient expansion as concrete! Allowing thinner,
              lighter panels and decks, basalt rebar reduces the thickness and spacing between the
              rods and the concrete and surface. Much more flexible design! Smaller rods allow for
              more critical spacing and designs. Basalt rebar is easily cut to length with regular
              tools.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: '03 · What Makes Basalt Rebar Special?',
    content: (
      <div className="br-special-grid">
        {SPECIAL_PILLARS.map((pillar) => {
          const Icon = pillar.icon
          return (
            <div key={pillar.code} className={`br-special-card br-special-card--${pillar.accent}`}>
              <div className="br-special-card__top">
                <span
                  className={`br-special-card__icon br-special-card__icon--${pillar.accent}`}
                  aria-hidden="true"
                >
                  <Icon size={19} strokeWidth={2} />
                </span>
                <span className={`br-special-card__code br-special-card__code--${pillar.accent}`}>
                  {pillar.code}
                </span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </div>
          )
        })}
      </div>
    ),
  },
]

const BASALT_REBAR_TITLE =
  'Basalt Rebar (BFRP) — Non-Corrosive Alternative to Steel & Fiberglass Rebar | Diamond Basalt'
const BASALT_REBAR_DESC =
  'Volcanic Basalt Rebar (BFRP) for seawalls, bridge decks, pools & geopolymer concrete. 2.5x stronger than steel, 18% higher modulus than GFRP, 0% rust, ASTM D7957 & ACI 440 compliant.'
const BASALT_REBAR_KEYWORDS = [
  'basalt rebar',
  'BFRP rebar',
  'volcanic basalt concrete reinforcement',
  'basalt rebar vs steel rebar',
  'basalt rebar vs fiberglass GFRP rebar',
  'sea wall non-corrosive rebar',
  'bridge deck BFRP rebar',
  'geopolymer concrete reinforcement',
  'thermal expansion coefficient basalt rebar',
  'ASTM D7957 BFRP rebar',
]

export function BasaltRebarPage() {
  return (
    <article>
      <SeoHead
        title={BASALT_REBAR_TITLE}
        description={BASALT_REBAR_DESC}
        path="/basalt-rebar"
        keywords={BASALT_REBAR_KEYWORDS}
        ogType="article"
        ogImage="/uploads/2014/11/Screen-Shot-2014-11-06-at-5.05.19-PM.png"
        ogImageAlt="Helical ribbed and sand-coated BFRP Basalt Rebar profiles"
        jsonLd={[
          buildWebPageSchema({
            name: BASALT_REBAR_TITLE,
            description: BASALT_REBAR_DESC,
            path: '/basalt-rebar',
            image: '/uploads/2014/11/Screen-Shot-2014-11-06-at-5.05.19-PM.png',
          }),
          buildTechArticleSchema({
            headline: 'Basalt Rebar (BFRP) — Volcanic Concrete Reinforcement Technology',
            description: BASALT_REBAR_DESC,
            path: '/basalt-rebar',
            keywords: BASALT_REBAR_KEYWORDS,
            image: '/uploads/2014/11/Screen-Shot-2014-11-06-at-5.05.19-PM.png',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Basalt Rebar', path: '/basalt-rebar' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Basalt Rebar' }]}
        eyebrow="Core Reinforcement Technology"
        eyebrowSub="ASTM D7957 · ACI 440"
        title="Basalt Rebar —"
        titleAccent="The Ultimate Structural Component"
        subtitle="Specifically developed for harsh environments such as sea walls and road bridges. Made from solidified volcanic basalt rock in a 100% mineral, continuous-filament form."
        backgroundImage="/uploads/hero-diamonds.jpg"
        stats={[
          { label: '2.5× Tensile vs. Steel', tone: 'crimson' },
          { label: '0% Rust & Corrosion', tone: 'azure' },
          { label: '100% Volcanic Mineral', tone: 'azure' },
        ]}
      />

      {/* BAND 1 — VOLCANIC ENGINEERING PROFILE SPLIT */}
      <section className="br-intro" aria-labelledby="volcanic-engineering-heading">
        <div className="br-intro__grid-bg" aria-hidden="true" />
        <div className="wrap br-intro__wrap">
          <div className="br-intro-grid">
            {/* Left Column — Architectural Specimen Card */}
            <div className="br-specimen">
              <div className="br-specimen__head">
                <span className="br-specimen__code">
                  <Layers size={14} color="#0284c7" aria-hidden="true" />
                  MATERIAL PROFILE &middot; CONTINUOUS FILAMENT
                </span>
                <span className="br-specimen__badge">
                  <span className="br-specimen__badge-dot" aria-hidden="true" />
                  100% MINERAL
                </span>
              </div>

              <a
                href="/uploads/2014/11/Screen-Shot-2014-11-06-at-5.05.19-PM.png"
                target="_blank"
                rel="noreferrer"
                className="br-specimen__media"
                aria-label="Open full-resolution Basalt Rebar structural profile photo"
              >
                <img
                  src="/uploads/2014/11/Screen-Shot-2014-11-06-at-5.05.19-PM.png"
                  alt="Basalt Rebar close-up helical ribbed and sand-coated structural profiles"
                  fetchPriority="high"
                />
                <div className="br-specimen__overlay">
                  <span className="br-specimen__caption">
                    Helical Ribbed &amp; Sand-Coated BFRP Bar Profiles
                  </span>
                  <span className="br-specimen__zoom" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </div>
              </a>

              <div className="br-specimen__specs">
                <div className="br-specimen__spec">
                  <strong className="br-specimen__val br-specimen__val--crimson">Volcanic</strong>
                  <span>Extrusive Basalt Origin</span>
                </div>
                <div className="br-specimen__spec">
                  <strong className="br-specimen__val br-specimen__val--azure">Marine</strong>
                  <span>Sea Walls &amp; Bridges</span>
                </div>
                <div className="br-specimen__spec">
                  <strong className="br-specimen__val br-specimen__val--azure">Zero Rust</strong>
                  <span>Inert Mineral Matrix</span>
                </div>
              </div>
            </div>

            {/* Right Column — Editorial Manifesto */}
            <div className="br-manifesto">
              <div className="br-kicker">
                <span className="br-kicker__dot" aria-hidden="true" />
                <span>Volcanic Engineering</span>
                <span className="br-kicker__sep" aria-hidden="true" />
                <span className="br-kicker__sub">Mineral Origin</span>
              </div>

              <h2 id="volcanic-engineering-heading" className="br-title">
                Born From Volcanic Rock.
                <br />
                <span className="br-title__accent">Engineered for Century-Scale Concrete.</span>
              </h2>

              <div className="br-callout">
                <Sparkles size={16} color="#0284c7" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                <p>
                  Basalt rebar was specifically developed for harsh environments such as sea walls
                  and road bridges.
                </p>
              </div>

              <p className="br-prose">
                It is made from volcanic rock called basalt. Magma in the earth&apos;s core is
                basalt. It is superior to steel in its weight, tensile strength and non-corrosive
                properties. Basalt is a common extrusive volcanic rock. An inert rock found
                worldwide, basalt is the generic term for solidified volcanic lava.
              </p>

              <p className="br-prose">
                Safe and abundant, basalt rock has long been known for its thermal properties,
                strength and durability. We offer basalt fibers in a 100 percent mineral,
                continuous-filament form.
              </p>

              <div className="br-actions">
                <Link to="/project/basalt-rebar" className="btn btn--primary">
                  View Rebar Coil Specs <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--outline">
                  Request Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2 — INTERACTIVE ENGINEERING DOSSIER TABS */}
      <section className="br-dossier" aria-labelledby="br-dossier-heading">
        <div className="br-dossier__grid-bg" aria-hidden="true" />
        <div className="wrap br-dossier__wrap">
          <div className="br-dossier__head">
            <div className="br-kicker br-kicker--white">
              <span className="br-kicker__dot" aria-hidden="true" />
              <span>Technical Specification Dossier</span>
              <span className="br-kicker__sep" aria-hidden="true" />
              <span className="br-kicker__sub">3 Engineering Modules</span>
            </div>
            <h2 id="br-dossier-heading" className="br-dossier__title">
              Deep Dive: <span className="br-title__accent">Basalt Rebar Engineering</span>
            </h2>
            <p className="br-dossier__lead">
              Explore complete structural overview, verified performance advantages, and volcanic
              mineral fiber science.
            </p>
          </div>

          <div className="br-tabs-frame">
            <DiviTabs tabs={TABS} label="Basalt Rebar Engineering Details" />
          </div>
        </div>
      </section>

      {/* BAND 3 — FULL-WIDTH QUOTE CTA BOOKEND */}
      <QuoteCtaSection />
    </article>
  )
}
