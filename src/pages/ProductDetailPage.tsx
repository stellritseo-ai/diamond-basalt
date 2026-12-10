import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import {
  buildBreadcrumbSchema,
  buildProductSchema,
  buildWebPageSchema,
  PRODUCT_SEO_MAP,
} from '../data/seoData'
import { PRODUCT_PROJECTS, SITE_INFO, type ProductVariant } from '../data/siteData'

function VariantSpecCard({ variant }: { variant: ProductVariant }) {
  const [sku, ...details] = variant.specs
  return (
    <div className="ip-variant-card">
      <div className="ip-variant-card__img">
        <img src={variant.image} alt={variant.title} loading="lazy" />
      </div>
      <div className="ip-variant-card__body">
        {sku && <span className="ip-sku-pill">SKU: {sku}</span>}
        <h3 className="ip-variant-card__title">{variant.title}</h3>
        <ul className="spec-list">
          {details.map((spec, i) => (
            <li key={i}>
              <CheckCircle2
                size={15}
                color={i % 2 === 0 ? '#0284c7' : '#e11d48'}
                style={{ flexShrink: 0, marginTop: 3 }}
                aria-hidden="true"
              />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = PRODUCT_PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    return (
      <article>
        <SeoHead
          title={`Product Not Found | ${SITE_INFO.name}`}
          description="The requested basalt product specification could not be located in the active Diamond Basalt Rebar catalog."
          path={`/project/${slug ?? ''}`}
          canonicalPath="/basalt-product-list"
          noindex
        />
        <PageHero
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/basalt-product-list' },
            { label: 'Not Found' },
          ]}
          eyebrow="Catalog Lookup"
          title="Product Specification"
          titleAccent="Not Found"
          subtitle="The requested basalt product specification could not be located in the active catalog."
        />
        <section className="ip-band">
          <div className="wrap" style={{ textAlign: 'center' }}>
            <Link to="/basalt-product-list" className="btn btn--primary">
              <ArrowLeft size={16} aria-hidden="true" /> Back to Basalt Product List
            </Link>
          </div>
        </section>
      </article>
    )
  }

  const allVariants: ProductVariant[] = project.rows
    ? project.rows.flat()
    : project.variants

  const gridClass =
    allVariants.length === 1
      ? 'variant-grid variant-grid--1'
      : project.columns === 3 || allVariants.length === 3
        ? 'variant-grid variant-grid--3'
        : 'variant-grid'

  const related = PRODUCT_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3)
  const seo = PRODUCT_SEO_MAP[project.slug]
  const pageTitle = seo?.title ?? `${project.heading} Specifications | ${SITE_INFO.name}`
  const pageDesc =
    seo?.description ??
    `${project.heading} (${project.subheading}). Factory-direct volcanic basalt composite reinforcement from Diamond Basalt Rebar.`
  const productPath = `/project/${project.slug}`

  return (
    <article>
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        path={productPath}
        keywords={seo?.keywords}
        ogType="product"
        ogImage={project.featuredImage}
        ogImageAlt={`${project.heading} — Diamond Basalt Rebar`}
        jsonLd={[
          buildWebPageSchema({
            name: pageTitle,
            description: pageDesc,
            path: productPath,
            type: 'ItemPage',
            image: project.featuredImage,
          }),
          buildProductSchema(project),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Basalt Product List', path: '/basalt-product-list' },
            { name: project.heading, path: productPath },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/basalt-product-list' },
          { label: project.title },
        ]}
        eyebrow={project.categories.join(' · ')}
        eyebrowSub={`${allVariants.length} ${allVariants.length === 1 ? 'SKU Spec' : 'SKU Specs'}`}
        title={project.heading}
        titleAccent="Specifications"
        subtitle={`${project.subheading.charAt(0).toUpperCase() + project.subheading.slice(1)}. Continuous volcanic basalt mineral fiber supplied direct from our Nashville headquarters.`}
        stats={[
          {
            label: `${allVariants.length} ${allVariants.length === 1 ? 'Specification' : 'Specifications'}`,
            tone: 'crimson',
          },
          { label: '100% Volcanic Basalt', tone: 'azure' },
          { label: 'Factory-Direct Supply', tone: 'azure' },
        ]}
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 20,
              marginBottom: 36,
            }}
          >
            <div>
              <div className="ip-kicker">
                <span className="ip-kicker__dot" aria-hidden="true" />
                <span>Available Specifications</span>
                <span className="ip-kicker__sep" aria-hidden="true" />
                <span className="ip-kicker__sub">Direct Supply</span>
              </div>
              <h2 className="ip-heading">
                {project.heading}{' '}
                <span className="ip-heading__accent">Variants &amp; Packaging</span>
              </h2>
              <p className="ip-lead" style={{ textTransform: 'capitalize' }}>
                {project.subheading}. All grades are 100% continuous volcanic basalt mineral fiber.
              </p>
            </div>
            <Link to="/contact" className="btn btn--primary">
              Request Pricing &amp; Specs <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {project.rows ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {project.rows.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className={row.length === 3 ? 'variant-grid variant-grid--3' : 'variant-grid'}
                >
                  {row.map((v, cIdx) => (
                    <VariantSpecCard key={`${v.title}-${cIdx}`} variant={v} />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className={gridClass}>
              {allVariants.map((variant, idx) => (
                <VariantSpecCard key={`${variant.title}-${idx}`} variant={variant} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="ip-band ip-band--subtle">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: 32,
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <div className="ip-kicker ip-kicker--white">
                <span className="ip-kicker__dot" aria-hidden="true" />
                <span>Explore More</span>
                <span className="ip-kicker__sep" aria-hidden="true" />
                <span className="ip-kicker__sub">Basalt Catalog</span>
              </div>
              <h2 className="ip-heading" style={{ marginBottom: 0 }}>
                Other <span className="ip-heading__accent">Basalt Systems</span>
              </h2>
            </div>
            <Link to="/basalt-product-list" className="btn btn--outline">
              <Layers size={15} aria-hidden="true" /> All 7 Products{' '}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="product-grid">
            {related.map((item) => (
              <Link key={item.id} to={`/project/${item.slug}`} className="ip-product-card">
                <div className="ip-product-card__media">
                  <img src={item.featuredImage} alt={item.title} loading="lazy" />
                  <div className="ip-product-card__scrim" aria-hidden="true" />
                </div>
                <div className="ip-product-card__body">
                  <div className="ip-product-card__cats">{item.categories.join(' · ')}</div>
                  <h3 className="ip-product-card__title">{item.title}</h3>
                  <div className="ip-product-card__footer">
                    <span>View Specifications</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
