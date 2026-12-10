import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildProductCatalogSchema,
  buildWebPageSchema,
} from '../data/seoData'
import { PRODUCT_PROJECTS } from '../data/siteData'

const FILTERS = [
  { id: 'all', label: 'All Products' },
  { id: 'rebar-fiber', label: 'Rebar & Chopped Fiber' },
  { id: 'mesh-fabric', label: 'Meshes & Fabrics' },
  { id: 'insulation-rope', label: 'Insulation, Board & Rope' },
]

function matchesFilter(slug: string, filterId: string) {
  if (filterId === 'all') return true
  if (filterId === 'rebar-fiber') return ['basalt-rebar', 'chopped-fiber'].includes(slug)
  if (filterId === 'mesh-fabric')
    return ['basalt-meshes', 'unidirectional-basalt-fabric'].includes(slug)
  if (filterId === 'insulation-rope')
    return ['basalt-needle-felt-mat', 'basalt-rigid-board', 'basalt-rope'].includes(slug)
  return true
}

const CATALOG_TITLE =
  'Basalt Product Catalog — BFRP Rebar, Chopped Fiber, Geo-Mesh & Fabrics | Diamond Basalt'
const CATALOG_DESC =
  'Browse 7 factory-direct volcanic basalt lines (27+ SKUs): BFRP rebar coils (4–12mm), chopped basalt fiber, geo-mesh, unidirectional fabric, 982°C needle felt mat, rigid board & 3-ply rope.'
const CATALOG_KEYWORDS = [
  'basalt rebar catalog',
  'buy basalt rebar coils',
  'basalt chopped fiber 25kg bags',
  'basalt geo-mesh rolls',
  'unidirectional basalt fabric',
  'basalt needle felt insulation mat',
  'basalt rigid board sheets',
  '3-ply basalt rope',
  'BFRP concrete reinforcement products',
]

export function ProductListPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleProducts = PRODUCT_PROJECTS.filter((p) => matchesFilter(p.slug, activeFilter))

  return (
    <article>
      <SeoHead
        title={CATALOG_TITLE}
        description={CATALOG_DESC}
        path="/basalt-product-list"
        keywords={CATALOG_KEYWORDS}
        ogImage="/uploads/2016/06/Basalt-Reinforcing-Bar-Pack.jpg"
        ogImageAlt="Diamond Basalt Rebar, Chopped Fiber, Geo-Mesh and Basalt Composite Product Catalog"
        jsonLd={[
          buildWebPageSchema({
            name: CATALOG_TITLE,
            description: CATALOG_DESC,
            path: '/basalt-product-list',
            type: 'CollectionPage',
            image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack.jpg',
          }),
          buildProductCatalogSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Basalt Product List', path: '/basalt-product-list' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Basalt Product List' }]}
        eyebrow="Full Product Catalog"
        eyebrowSub="7 Industrial Systems"
        title="Industrial Basalt"
        titleAccent="Reinforcement Systems"
        subtitle="Engineered continuous-filament basalt rebar, meshes, chopped fibers, fabrics, high-temperature needle felt mats, rigid boards, and 3-ply rope supplied direct."
        stats={[
          { label: '7 Product Lines', tone: 'crimson' },
          { label: '27+ Active SKUs', tone: 'azure' },
          { label: 'Direct Nashville Supply', tone: 'azure' },
        ]}
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div className="ip-filter-toolbar">
            <div className="filter-bar" role="group" aria-label="Filter basalt products by category">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="filter-pill"
                  aria-pressed={activeFilter === f.id}
                  onClick={() => setActiveFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="ip-filter-count">
              Showing {visibleProducts.length} of {PRODUCT_PROJECTS.length} Systems
            </span>
          </div>

          <div className="product-grid">
            {visibleProducts.map((project, idx) => {
              const variantCount = project.rows
                ? project.rows.reduce((sum, r) => sum + r.length, 0)
                : project.variants.length
              return (
                <Link
                  key={project.id}
                  to={`/project/${project.slug}`}
                  className="ip-product-card"
                >
                  <div className="ip-product-card__media">
                    <img
                      src={project.featuredImage}
                      alt={`${project.heading} — ${project.subheading} by Diamond Basalt Rebar`}
                      loading={idx < 3 ? undefined : 'lazy'}
                      fetchPriority={idx === 0 ? 'high' : undefined}
                    />
                    <div className="ip-product-card__scrim" aria-hidden="true" />
                    <span className="ip-product-card__badge">
                      {variantCount} {variantCount === 1 ? 'SPEC' : 'SPECS'}
                    </span>
                    <span className="ip-product-card__idx">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="ip-product-card__body">
                    <div className="ip-product-card__cats">{project.categories.join(' · ')}</div>
                    <h2 className="ip-product-card__title">{project.title}</h2>
                    <p className="ip-product-card__sub">{project.subheading}</p>
                    <div className="ip-product-card__footer">
                      <span>Inspect Specifications</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
