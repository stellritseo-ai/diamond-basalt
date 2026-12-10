import { useLocation } from 'react-router-dom'
import { HeroSection } from '../components/HeroSection'
import { MaterialOverview } from '../components/MaterialOverview'
import { FlagshipProducts } from '../components/FlagshipProducts'
import { EngineeringAdvantages } from '../components/EngineeringAdvantages'
import { PerformanceBenchmark } from '../components/PerformanceBenchmark'
import { MaterialScience } from '../components/MaterialScience'
import { LabVerification } from '../components/LabVerification'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import {
  buildHomeVideoSchema,
  buildProductCatalogSchema,
  buildWebPageSchema,
} from '../data/seoData'

const HOME_TITLE =
  'Diamond Basalt Rebar | BFRP Non-Corrosive Concrete Reinforcement (ASTM D7957 & ACI 440)'
const HOME_DESCRIPTION =
  'Factory-direct Basalt Rebar (BFRP), Chopped Fiber & Geo-Mesh. 2.5x stronger than steel, 4x lighter, 100% rust-proof. ASTM D7957 & ACI 440 compliant. Nashville HQ.'
const HOME_KEYWORDS = [
  'basalt rebar',
  'BFRP rebar',
  'basalt fiber reinforced polymer rebar',
  'non-corrosive rebar',
  'corrosion-proof concrete reinforcement',
  'steel rebar alternative',
  'fiberglass GFRP rebar alternative',
  'BasaFlex BFRP rebar',
  'ASTM D7957 basalt rebar',
  'ACI 440 basalt rebar',
  'swimming pool shotcrete basalt rebar',
  'marine seawall basalt rebar',
  'bridge deck FRP reinforcement',
  'basalt chopped fiber',
  'basalt geo-mesh',
  'Nashville TN basalt rebar supplier',
]

export function HomePage() {
  const { pathname } = useLocation()
  const isDevAlias = pathname === '/home-dev'

  return (
    <article>
      <SeoHead
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        path="/"
        canonicalPath="/"
        keywords={HOME_KEYWORDS}
        noindex={isDevAlias}
        ogImage="/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg"
        ogImageAlt="Diamond Basalt Rebar BFRP concrete reinforcement coils and bars"
        jsonLd={[
          buildWebPageSchema({
            name: HOME_TITLE,
            description: HOME_DESCRIPTION,
            path: '/',
            image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
          }),
          buildHomeVideoSchema(),
          buildProductCatalogSchema(),
        ]}
      />

      {/* 1. MONUMENTAL VOLCANIC HERO + INTEGRATED TELEMETRY DOCK */}
      <HeroSection />

      {/* 2. MATERIAL OVERVIEW ("WELCOME") — ARCHITECTURAL EDITORIAL & DOSSIER */}
      <MaterialOverview />

      {/* 3. FLAGSHIP PRODUCT LINES — ARCHITECTURAL SHOWCASE & 7-SYSTEM DOCK */}
      <FlagshipProducts />

      {/* 4. ENGINEERING ADVANTAGES — PRECISION STRUCTURAL BENTO & ACI SPEC */}
      <EngineeringAdvantages />

      {/* 5. PERFORMANCE BENCHMARK — HEAD-TO-HEAD MATERIAL COMPARISON MATRIX */}
      <PerformanceBenchmark />

      {/* 6. MATERIAL SCIENCE — VOLCANIC BASALT BACKDROP & FROSTED PILLARS */}
      <MaterialScience />

      {/* 7. INDEPENDENT LAB VERIFICATION — BASAFLEX / UNIVERSITY OF SHERBROOKE */}
      <LabVerification />

      {/* 8. ENTERPRISE QUOTE CTA — DIAMOND OBSIDIAN BOOKEND & DIRECT DESK */}
      <QuoteCtaSection />
    </article>
  )
}
