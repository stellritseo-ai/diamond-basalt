import { ExternalLink } from 'lucide-react'
import { TechnicalDocsLayout } from '../components/TechnicalDocsLayout'
import { DiviGallery } from '../components/DiviGallery'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildTechArticleSchema,
  buildWebPageSchema,
} from '../data/seoData'
import { MORE_INFO_GALLERY } from '../data/siteData'

const MORE_INFO_TITLE =
  'Basalt vs. Steel & Fiberglass Rebar — Engineering Studies & Photo Gallery | Diamond Basalt'
const MORE_INFO_DESC =
  'In-depth comparison of steel, galvanized, fiberglass (GFRP) & basalt (BFRP) rebar: 1,700°C manufacturing, 30x lap splices, NCHRP86 & Akron University studies, plus 28 field photos.'
const MORE_INFO_KEYWORDS = [
  'basalt rebar vs steel rebar',
  'basalt rebar vs fiberglass GFRP rebar',
  'concrete spalling prevention rebar',
  'how basalt rebar is manufactured',
  'basalt rebar lap splice 30x diameter',
  'NCHRP86 basalt rebar report',
  'University of Akron basalt testing',
  'basalt rebar installation photos',
]

const STUDY_LINKS = [
  {
    label: 'NCHRP86 Final Report — Highway Infrastructure Study (TRB)',
    href: 'http://onlinepubs.trb.org/onlinepubs/archive/studies/idea/finalreports/highway/NCHRP86_Final_Report.pdf',
  },
  {
    label: 'University of Akron, Ohio — Basalt Rebar Testing Report (PDF)',
    href: 'https://provenperformancechemical.com/pdf/University_of_Akron_Oh_Basalt_Testing.pdf',
  },
  {
    label: 'Ghent University — Basalt Fibres as Reinforcement for Composites (PDF)',
    href: 'http://www.basaltex.com/files/cms1/Basalt-Fibres-as-reinforcement-for-composites_Ugent.pdf',
  },
  {
    label: 'Basalt Rebar Structural Design & Stirrup Techniques',
    href: 'http://www.carnationconstruction.com/Techniques/03-08-Techniques-Structure-BasaltRebarDesign.html',
  },
  {
    label: 'CompositesWorld — Composites and Concrete',
    href: 'http://www.compositesworld.com/articles/composites-and-concrete',
  },
  {
    label: 'Proven Performance Chemical — Basalt Study (PDF)',
    href: 'http://www.provenperformancechemical.com/pdf/Basalt_Study.pdf',
  },
]

export function MoreInfoPage() {
  return (
    <>
      <SeoHead
        title={MORE_INFO_TITLE}
        description={MORE_INFO_DESC}
        path="/more-info"
        keywords={MORE_INFO_KEYWORDS}
        ogType="article"
        ogImage="/uploads/2014/11/Finished-rebar-installation-runway.jpg"
        ogImageAlt="Basalt Rebar runway installation and engineering comparison gallery"
        jsonLd={[
          buildWebPageSchema({
            name: MORE_INFO_TITLE,
            description: MORE_INFO_DESC,
            path: '/more-info',
            image: '/uploads/2014/11/Finished-rebar-installation-runway.jpg',
          }),
          buildTechArticleSchema({
            headline: 'Basalt vs. Steel & Fiberglass Rebar — Engineering Comparison & Field Studies',
            description: MORE_INFO_DESC,
            path: '/more-info',
            keywords: MORE_INFO_KEYWORDS,
            image: '/uploads/2014/11/Finished-rebar-installation-runway.jpg',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Technical Info', path: '/technical-info' },
            { name: 'More Info & Photo Gallery', path: '/more-info' },
          ]),
        ]}
      />
      <TechnicalDocsLayout
      eyebrow="Engineering Deep-Dive & Media"
      title="More Info & Field Photo Gallery"
      subtitle="Comprehensive material comparison (Steel vs. Galvanized vs. Fiberglass vs. Basalt), manufacturing process, structural design guidelines, research studies, and 28 installation photos."
      breadcrumb="More Info"
    >
      <h2>Why Not Use Regular Steel Rebar?</h2>
      <p>
        The biggest factor with rebar is avoiding corrosion. A particular concern is rebar that
        spans a cold joint in the concrete. There will be a cold joint between the footing slab and
        the bottom of the ICF wall and in the wall between stories. Cold joints let in water as
        fresh concrete does not stick to hardened concrete.{' '}
        <a
          href="http://www.carnationconstruction.com/Misc/LatexBondingAgent.html"
          target="_blank"
          rel="noreferrer"
        >
          Latex bonding agent
        </a>{' '}
        can be used between pours and is worth doing, but even so it is worth assuming that water
        can get in the joint.
      </p>
      <p>
        When steel rebar rusts it expands and splits open the concrete, letting yet more water in
        that causes even more rusting. This fairly common concrete failure mode is called{' '}
        <strong>spalling</strong>. Using steel rebar is not compatible with structures designed to
        last centuries.
      </p>

      <h2>Comparing Reinforcement Alternatives</h2>
      <h3>Galvanizing</h3>
      <p>
        If using steel rebar then it should be galvanized after cutting and bending to slow down
        rusting. Galvanizing companies charge by weight, making it an expensive choice overall.
      </p>

      <h3>Fiberglass Rebar (GFRP)</h3>
      <p>
        Fiberglass rebar is a better choice than steel rebar, but there are questions regarding
        long-term stability in the high-pH alkaline environment of concrete. In contrast, basalt
        rebar does not need a special coating to resist the high pH from exposure to concrete like
        fiberglass rod requires.
      </p>
      <div className="standard-card" style={{ marginBlock: 18 }}>
        <span className="standard-card__code">TYPICAL 12MM FIBERGLASS REBAR SPEC</span>
        <p>
          Weight: 0.22&plusmn;0.05 kg/m &middot; Tensile strength: &ge;500 MPa &middot; Shear
          strength: &ge;100 MPa &middot; E-modulus: 35&ndash;45 GPa &middot; Elongation:
          1.5%~2.5%
        </p>
      </div>

      <h2>How Basalt Rebar Is Manufactured</h2>
      <div className="standards-grid">
        <div className="standard-card">
          <span className="standard-card__code">STEP 01 / VOLCANIC RAW MATERIAL</span>
          <p>
            Made from pure crushed volcanic basalt rock — magma from the earth&apos;s core — melted
            to <strong>1,700&deg;C for 6 hours</strong> in a single-stage process.
          </p>
        </div>
        <div className="standard-card">
          <span className="standard-card__code">STEP 02 / PLATINUM BUSHINGS</span>
          <p>
            White-hot molten basalt is drawn through precision platinum bushings and cooled into
            hexagonal continuous mineral filaments stronger than steel or fiberglass.
          </p>
        </div>
        <div className="standard-card">
          <span className="standard-card__code">STEP 03 / 80% FIBER + 20% RESIN</span>
          <p>
            Continuous basalt filaments are bound in epoxy polymers (80% basalt fiber / 20% resin)
            with a wound spiral thread or surface-embedded sand for superior concrete grip.
          </p>
        </div>
        <div className="standard-card">
          <span className="standard-card__code">STEP 04 / FACTORY MOLDED BENDS</span>
          <p>
            Bends and stirrups (90&deg;, 135&deg;, 180&deg;) are molded during manufacturing. On
            site, attach corner pieces with a 20&times;&ndash;30&times; diameter overlap.
          </p>
        </div>
      </div>

      <h2>Key Advantages &amp; Structural Characteristics</h2>
      <ul>
        <li>
          <strong>Not harmed by harsh environments:</strong> Developed for seawalls and road
          bridges; completely immune to corrosion.
        </li>
        <li>
          <strong>2.5&times; stronger than Grade 60 steel:</strong> And twice the tensile strength
          of E-glass with 15&ndash;30% higher elastic modulus.
        </li>
        <li>
          <strong>High chemical stability:</strong> In 70&deg;C water, basalt fibers retain strength
          for 1,200 hours vs. only 200 hours for glass fibers.
        </li>
        <li>
          <strong>7.5&times; better strength-to-weight ratio:</strong> Roughly one-third the weight
          of steel while 2.5&times; stronger, slashing freight and labor costs.
        </li>
        <li>
          <strong>Thermal breaks &amp; electrical insulation:</strong> Ideal for thermally isolated
          balconies and non-conductive environments.
        </li>
        <li>
          <strong>Fire stability:</strong> Retains structural strength at 600&deg;C in fire
          scenarios.
        </li>
        <li>
          <strong>Design &amp; splicing rule:</strong> Follow ACI 440.1R-06; lap splices should be
          at least 30&times; bar diameter (e.g., #4 = 1/2&Prime; &times; 30 = 15&Prime; lap) with
          3/4&Prime; minimum concrete cover per ACI 440-6.
        </li>
      </ul>

      <h2>Notable Structures &amp; Research Studies</h2>
      <p>
        <strong>Center for Nanoscale Material (Illinois):</strong> This U.S. Department of Energy
        government-owned concrete multistory facility is entirely reinforced with Basalt Rebar.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBlock: 20 }}>
        {STUDY_LINKS.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="standard-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              color: 'var(--ink-primary)',
              fontWeight: 600,
              fontSize: 14.5,
            }}
          >
            <span>{s.label}</span>
            <ExternalLink size={16} color="#e11d48" style={{ flexShrink: 0 }} aria-hidden="true" />
          </a>
        ))}
      </div>

      <h2>Field Installations &amp; Product Photo Gallery</h2>
      <p>
        Explore 28 verified photographs of Diamond Basalt coils, runway installations, pours,
        basalt fabrics, rigid boards, meshes, and engineering charts. Click any photo to inspect
        full size.
      </p>
      <DiviGallery images={MORE_INFO_GALLERY} />
    </TechnicalDocsLayout>
    </>
  )
}
