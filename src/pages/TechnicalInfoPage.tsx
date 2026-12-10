import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TechnicalDocsLayout } from '../components/TechnicalDocsLayout'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildTechArticleSchema,
  buildWebPageSchema,
} from '../data/seoData'

const TECH_TITLE =
  'Basalt Rebar Technical Info — ACI 440.6-08 Cover, Pervious Concrete & Weight | Diamond Basalt'
const TECH_DESC =
  'Engineering installation guidelines for BFRP basalt rebar: 0.75-inch concrete cover per ACI 440.6-08, pervious concrete reinforcement without rust spalling, and #5 bar weight vs. steel.'
const TECH_KEYWORDS = [
  'basalt rebar technical specifications',
  'ACI 440.6-08 concrete cover 0.75 inch',
  'pervious concrete basalt rebar',
  'basalt rebar weight vs steel rebar',
  '650ft basalt rebar coil handling',
  'BFRP rebar installation guidelines',
]

export function TechnicalInfoPage() {
  return (
    <>
      <SeoHead
        title={TECH_TITLE}
        description={TECH_DESC}
        path="/technical-info"
        keywords={TECH_KEYWORDS}
        ogType="article"
        jsonLd={[
          buildWebPageSchema({
            name: TECH_TITLE,
            description: TECH_DESC,
            path: '/technical-info',
          }),
          buildTechArticleSchema({
            headline: 'Basalt Rebar Technical Info — Coverage, Pervious Concrete & Field Weight',
            description: TECH_DESC,
            path: '/technical-info',
            keywords: TECH_KEYWORDS,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Technical Info', path: '/technical-info' },
          ]),
        ]}
      />
      <TechnicalDocsLayout
      eyebrow="Engineering Reference"
      title="Technical Info"
      subtitle="ACI 440.6-08 installation guidelines, reduced 0.75-inch concrete coverage, pervious concrete compatibility, and field weight savings."
      breadcrumb="Technical Info"
    >
      <div className="standards-grid" style={{ marginTop: 0, marginBottom: 32 }}>
        <div className="standard-card">
          <span className="standard-card__code">MINIMUM CONCRETE COVER</span>
          <p>
            <strong>0.75&Prime; (3/4&Prime;)</strong> coverage per ACI 440-6 thanks to 100%
            non-rusting basalt fibers.
          </p>
        </div>
        <div className="standard-card">
          <span className="standard-card__code">FIELD WEIGHT SAVINGS</span>
          <p>
            40&prime; #5 Basalt rebar weighs <strong>~12 lbs</strong> vs. over 41 lbs for steel —
            at least 2.2&times; stronger in tension.
          </p>
        </div>
      </div>

      <h2>Code Compliance &amp; Concrete Coverage</h2>
      <p>
        Basalt rebar can be placed to meet code requirements by using the calculations and
        installation guidelines for fiberglass reinforcement of concrete as defined in{' '}
        <strong>ACI 440.6-08</strong>. No rusting allows basalt rebar to be placed with only{' '}
        <strong>3/4&Prime; coverage</strong> between the rod and the surface of the concrete as per
        ACI 440-6. This reduction in coverage requirements allows for more flexible designs
        potentially resulting in using less heavy and expensive concrete.
      </p>

      <h2>Pervious Concrete &amp; Stiffness Design</h2>
      <p>
        Basalt rebar is the perfect reinforcement for today&apos;s popular pervious concrete (low
        fines, 25% porous, water passing concrete). Pervious concrete reduces water retention or
        run-off problems. Basalt rebar allows reinforcement with no fear of rust spalling
        (splitting).
      </p>
      <p>
        Since there is no rusting issue, basalt rebar may be placed within only{' '}
        <strong>0.75&Prime; of surfaces</strong> where its tensile strength and high cycle tenacity
        can add stiffness without weight. Generally speaking, to add panel or beam stiffness it is
        recommended that more rods in small size be installed in critical structural designs as
        opposed to going with larger diameter reinforcement. The inherent design flexibility in
        adopting basalt rebar as non-rusting concrete reinforcement provides potential for many
        creative options.
      </p>

      <h2>Weight, Handling &amp; Tensile Strength</h2>
      <p>
        Basalt rebar is much lighter than steel rebar. One person can easily lift a{' '}
        <strong>650&prime; coil</strong> of #2, #3 &amp; #4 rebar. As a result, many jobs will no
        longer require hoists or forklifts to handle reinforcement. Workers comment they feel much
        less fatigue installing basalt as compared to steel.
      </p>
      <p>
        A 40&prime; piece of #5 steel rebar weighs over <strong>41 pounds</strong>. Basalt rebar
        weighs about <strong>12 pounds</strong>. Lighter weight to handle, basalt rebar is at least{' '}
        <strong>2.2 times stronger than steel in tension</strong>.
      </p>

      <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link to="/basalt-rebar-aci-codes" className="btn btn--primary">
          Review ACI Codes &amp; Standards <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link to="/basalt-applications" className="btn btn--outline">
          Explore Basalt Applications
        </Link>
      </div>
    </TechnicalDocsLayout>
    </>
  )
}
