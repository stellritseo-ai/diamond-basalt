import { TechnicalDocsLayout } from '../components/TechnicalDocsLayout'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildTechArticleSchema,
  buildWebPageSchema,
} from '../data/seoData'

const ACI_TITLE =
  'Basalt Rebar ACI Codes & ASTM Standards (ACI 440.1R, 440.6-08, ASTM D7205) | Diamond Basalt'
const ACI_DESC =
  'Building inspector approval guide for BFRP basalt rebar: ACI 440.1R-06, ACI 440.6-08, ACI 440.5-08, ACI 440R-07, ASTM D7205, ASTM D7957, ISO 9001, and AASHTO T-21 standards.'
const ACI_KEYWORDS = [
  'basalt rebar ACI codes',
  'ACI 440.1R-06 basalt rebar',
  'ACI 440.6-08 BFRP',
  'ACI 440.5-08',
  'ACI 440R-07 basalt FRP',
  'ASTM D7205 basalt rebar testing',
  'ASTM D7957 basalt rebar',
  'building inspector approval basalt rebar',
  'ISIS Design Manual No 3 FRP',
]

const ASTM_STANDARDS = [
  { code: 'ASTM D7205', desc: 'Standard Test Method for Tensile Properties of Fiber Reinforced Polymer Matrix Composite Bars' },
  { code: 'ASTM D570', desc: 'Standard test method for water absorption of plastics' },
  { code: 'ASTM D619', desc: 'Standard practice for conditioning plastics for testing' },
  { code: 'ASTM D695', desc: 'Standard test method for compressive properties of rigid plastics' },
  { code: 'ASTM D790', desc: 'Standard test methods for flexural properties of unreinforced and reinforced plastics' },
  { code: 'ASTM D792', desc: 'Standard test methods for density and specific gravity' },
  { code: 'ASTM D2734', desc: 'Void content of reinforced plastics' },
  { code: 'ASTM D3410', desc: 'Standard test method for compressive properties of polymer matrix composite materials' },
]

export function BasaltAciCodesPage() {
  return (
    <>
      <SeoHead
        title={ACI_TITLE}
        description={ACI_DESC}
        path="/basalt-rebar-aci-codes"
        keywords={ACI_KEYWORDS}
        ogType="article"
        jsonLd={[
          buildWebPageSchema({
            name: ACI_TITLE,
            description: ACI_DESC,
            path: '/basalt-rebar-aci-codes',
          }),
          buildTechArticleSchema({
            headline: 'Basalt Rebar ACI 440 Building Codes & ASTM Test Standards',
            description: ACI_DESC,
            path: '/basalt-rebar-aci-codes',
            keywords: ACI_KEYWORDS,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Technical Info', path: '/technical-info' },
            { name: 'Basalt Rebar ACI Codes', path: '/basalt-rebar-aci-codes' },
          ]),
        ]}
      />
      <TechnicalDocsLayout
      eyebrow="Regulatory & Building Inspector Compliance"
      title="Basalt Rebar ACI Codes & Standards"
      subtitle="American Concrete Institute (ACI 440), ASTM test specifications, ISO 9001 certification, design manuals, and technical committees."
      breadcrumb="ACI Codes"
    >
      <h2>Inspector &amp; Building Department Approval Statement</h2>
      <p>
        To be allowed by your local building inspector department to use basalt rebar, reference the
        various ACI codes that apply. Here is the statement that applies to Basalt rebar:
      </p>
      <div className="prose-card" style={{ marginBlock: 22 }}>
        <p>
          <strong>Basalt FRP Rebar is used as per ACI 440.1R-06.</strong> The construction use is
          dictated by code <strong>440.6-08</strong>. It is specified by <strong>440.5-08</strong>{' '}
          and tested according to <strong>ASTM D7205</strong> and several other test methods. ASTM
          testing of Basalt FRP rebar shows that Basalt FRP rebar easily meets the performance
          requirements of ACI 440.6-08.
        </p>
      </div>

      <p>
        Also applicable to Basalt rebar is <strong>ACI 440R-07</strong> Report on Fiber-Reinforced
        Polymer (FRP) Reinforcement for Concrete Structures. The use of Basalt rebar came along
        after ACI 440.6-08 was published so the Basalt version of FRP was not specifically called
        out in that document. However, ACI 440R-07 (a later document) does specifically call out
        Basalt rebar as an FRP rebar. It says: &ldquo;Fibers commonly used to make FRP bars are
        glass, carbon, and aramid. Recently, continuous Basalt fibers have become commercially
        available as an alternative to glass fibers.&rdquo; It talks about Basalt FRP rebar all
        through the document and includes it in its various tables, establishing that it is classed
        as FRP.
      </p>
      <p>
        Basalt FRP rebar is approved as natural fiberglass, meeting the certification specifications
        of ACI 440.6-08 and signed off as fiberglass FRP rebar. In doing so, the job will simply be
        overbuilt because the physicals of Basalt rebar are higher than fiberglass, falling between
        fiberglass and carbon fiber.
      </p>
      <p>
        Basalt rebar can be placed to meet code requirements by using the calculations and
        installation guidelines for fiberglass reinforcement of concrete as defined in ACI 440.6-08.
        Recommendations for maximum deflection and shear of concrete elements reinforced with fiber
        reinforced polymer (FRP) rebars are presented in ACI 440.1R-06 (2006) &ldquo;Guide for the
        Design and Construction of Structural Concrete Reinforced with FRP Bars&rdquo;.
      </p>
      <p>
        Basalt rebar has been tested at various universities and approved by the American Concrete
        Institute under ACI 440-10. It has also been tested by several methods and approved by{' '}
        <strong>ISO 9001</strong>. In the ACI documentation, the term FRP (Fiber Reinforced Polymer)
        includes Basalt-based FRP, often referenced as <strong>BFRP</strong>.
      </p>

      <h2>USA — American Concrete Institute (ACI)</h2>
      <div className="standards-grid">
        <div className="standard-card">
          <span className="standard-card__code">ACI 440.3R-4</span>
          <p>
            Guide for the test methods for fiber reinforced polymers for reinforcing or
            strengthening concrete structures. Published by the American Concrete Institute.
          </p>
        </div>
        <div className="standard-card">
          <span className="standard-card__code">ACI 440.1R-06</span>
          <p>
            Guide for the design and construction of concrete reinforced with FRP Bars. Published by
            the American Concrete Institute.
          </p>
        </div>
      </div>

      <h2>ASTM Standards</h2>
      <div className="standards-grid">
        {ASTM_STANDARDS.map((s) => (
          <div key={s.code} className="standard-card">
            <span className="standard-card__code">{s.code}</span>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <h2>Design Manuals &amp; Technical Committees</h2>
      <ul>
        <li>
          <strong>ISIS Design Manual No. 3:</strong> Reinforcing concrete structures with fiber
          reinforced polymers
        </li>
        <li>American Concrete Institute (ACI): 440 Composites for Concrete</li>
        <li>American Concrete Institute (ACI): 400H Reinforced Concrete (rebar)</li>
        <li>American Concrete Institute (ACI): 440I Pre-stressed concrete (tendons)</li>
        <li>American Society of Civil Engineers (ASCE): Structural Composites and Plastics</li>
        <li>
          American Society of Testing and Materials (ASTM): ASTM D20.18.01 FRP Materials for
          concrete
        </li>
        <li>
          American Society of Testing and Materials (ASTM): ASTM D20.18.02 Pultruded Profiles
        </li>
        <li>
          American Society of Testing and Materials (ASTM): ASTM D30.30.01 Composites for Civil
          Engineering
        </li>
        <li>AASHTO Bridge Subcommittee: T-21 FRP Composites</li>
      </ul>
    </TechnicalDocsLayout>
    </>
  )
}
