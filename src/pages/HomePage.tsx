import { useEffect } from 'react'
import { HeroSection } from '../components/HeroSection'
import { MaterialOverview } from '../components/MaterialOverview'
import { FlagshipProducts } from '../components/FlagshipProducts'
import { EngineeringAdvantages } from '../components/EngineeringAdvantages'
import { PerformanceBenchmark } from '../components/PerformanceBenchmark'
import { MaterialScience } from '../components/MaterialScience'
import { LabVerification } from '../components/LabVerification'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SITE_INFO } from '../data/siteData'

export function HomePage() {
  useEffect(() => {
    document.title = `${SITE_INFO.name} | Next-Generation Structural Concrete Reinforcement`
  }, [])

  return (
    <article>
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
