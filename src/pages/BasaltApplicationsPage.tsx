import { TechnicalDocsLayout } from '../components/TechnicalDocsLayout'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildTechArticleSchema,
  buildWebPageSchema,
} from '../data/seoData'

const APPS_TITLE =
  'Basalt Fiber Applications — Fire Protection, 982°C Insulation & Composites | Diamond Basalt'
const APPS_DESC =
  'Industrial applications for volcanic basalt fiber: 1,450°C fireproof textiles, high-temperature & cryogenic (−260°C) insulation for turbines and nuclear plants, and recyclable FRP composites.'
const APPS_KEYWORDS = [
  'basalt fiber applications',
  'fireproof basalt textile 1450C',
  'high temperature basalt insulation HTI',
  'cryogenic basalt insulation -260C',
  'nuclear radiation resistant basalt insulation',
  'automotive exhaust basalt felt',
  'basalt fiber reinforced composites',
]

export function BasaltApplicationsPage() {
  return (
    <>
      <SeoHead
        title={APPS_TITLE}
        description={APPS_DESC}
        path="/basalt-applications"
        keywords={APPS_KEYWORDS}
        ogType="article"
        jsonLd={[
          buildWebPageSchema({
            name: APPS_TITLE,
            description: APPS_DESC,
            path: '/basalt-applications',
          }),
          buildTechArticleSchema({
            headline: 'Industrial Basalt Fiber Applications — Fire Protection, HTI & Composites',
            description: APPS_DESC,
            path: '/basalt-applications',
            keywords: APPS_KEYWORDS,
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Technical Info', path: '/technical-info' },
            { name: 'Basalt Applications', path: '/basalt-applications' },
          ]),
        ]}
      />
      <TechnicalDocsLayout
      eyebrow="Industry Use Cases"
      title="Basalt Applications"
      subtitle="From 1,450°C fire protection textiles and nuclear-grade high-temperature insulation to weather-resistant structural composites."
      breadcrumb="Basalt Applications"
    >
      <h2>1. Textile Applications for Fire Protection</h2>
      <p>
        Basalt does not melt nor shrink in the flame and, when not mechanically stressed, keeps its
        geometric integrity.
      </p>
      <p>
        When it comes to heat resistance, Basalt is exceptionally suited to block fire. Basalt
        products resist the open flame and melt at approximately <strong>1,450&deg;C</strong>. A
        fabric made of Basalt, with a Bunsen burner pointed at it (1,100&ndash;1,200&deg;C), becomes
        red hot as a metal fabric would — and this can last for hours. For reference, an E-glass
        fabric of the same surface density gets pierced by the same flame in a matter of seconds.
      </p>

      <h2>2. High Temperature Insulation (HTI)</h2>
      <p>
        Basalt fibers exhibit a resistance to temperature superior to E-glass fibers in the range
        300&ndash;500&deg;C, opening the sector of high temperature insulation (HTI). Chopped Basalt
        fibers and non-woven Basalt needled mats (lined or not with BCF fabrics) find their place in
        the construction of car and bike exhaust mufflers and industrial ovens.
      </p>
      <p>
        They are used for the heat insulation of gas turbines, including in nuclear plant locations,
        as basalt is known to resist degradation caused by radiation, unlike synthesized materials
        such as glasses. Basalt is also functional down to very low cryogenic temperatures (down to
        &minus;260&deg;C), making it ideal for insulating liquid nitrogen tanks and pipes.
      </p>

      <h2>3. As Reinforcement in Composite Materials</h2>
      <p>
        The good mechanical properties of Basalt (strength &amp; rigidity), the easy wetting of the
        filament surface, and their recyclability make them particularly suitable for composites
        applications.
      </p>
      <p>
        The UV resistance, superior acid resistance, better alkaline resistance, and very low water
        absorption of Basalt fibers ensure excellent weatherability for outdoor Basalt
        fiber-reinforced composites.
      </p>
      <p>
        The higher thermal conductivity and equally high electrical resistivity of Basalt fibers
        also allow making reinforced composites with strong dielectric properties and better heat
        diffusion. Basalt fiber reinforced injection-molded parts achieve a better surface finish
        for the same fiber volume fraction, allowing direct metallization for automotive interior
        decoration components.
      </p>
      <p>
        Basalt continuous fibers have a melting temperature higher than that of the flame, which
        allows separation of composite constituents by fire at the recycling stage (e.g. in the
        automotive industry). Being a natural volcanic mineral product, there is no disposal issue
        at the recycling stage after separation.
      </p>
    </TechnicalDocsLayout>
    </>
  )
}
