import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Layers, PackageCheck } from 'lucide-react'

const FLAGSHIP_SYSTEMS = [
  {
    index: '01',
    series: 'Primary Structural',
    slug: 'basalt-rebar',
    title: 'Basalt Rebar',
    badge: 'Flagship Line',
    accent: 'crimson' as const,
    image: '/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg',
    imageAlt: 'Diamond Basalt Rebar structural reinforcement coils',
    rangePill: '4mm – 12mm · 100m Coils',
    skuCount: '5 SKUs',
    desc: 'Non-corrosive helical volcanic basalt reinforcement delivering 2.5× the tensile strength of steel in lightweight 100-meter coils.',
    specs: [
      { label: 'SKU Series', value: 'BRB-4 to BRB-12' },
      { label: 'Supply Format', value: 'Roll, Foot or Meter' },
    ],
  },
  {
    index: '02',
    series: 'Concrete Matrix',
    slug: 'chopped-fiber',
    title: 'Chopped Fiber',
    badge: 'Alkali-Sized',
    accent: 'azure' as const,
    image: '/uploads/2016/06/BCF-12-16-2-Basalt-Chopped-Fiber.jpg',
    imageAlt: 'Basalt Chopped Fiber continuous filament for Portland cement',
    rangePill: '12mm – 50mm · 25kg Bags',
    skuCount: '4 SKUs',
    desc: 'Alkali-resistant continuous volcanic filament cut specifically for Portland cement dispersion, precast castings, and high-temp composites.',
    specs: [
      { label: 'SKU Series', value: 'BCF-12 to BCF-50' },
      { label: 'Filament Gauge', value: '16–17 µm · 55 lb Bags' },
    ],
  },
  {
    index: '03',
    series: 'Composite Roving',
    slug: 'unidirectional-basalt-fabric',
    title: 'Uni-Directional Fabrics',
    badge: '13-Micron',
    accent: 'azure' as const,
    image: '/uploads/2016/05/IMG_5918.jpg',
    imageAlt: 'Basalt Uni-Directional high-tensile roving fabric',
    rangePill: '200g – 300g/m² · 100m Rolls',
    skuCount: '4 SKUs',
    desc: 'High-tensile 13-micron basalt roving fabrics engineered for structural wrapping, seismic retrofitting, and composite layups.',
    specs: [
      { label: 'SKU Series', value: 'UD-200 / UD-300' },
      { label: 'Roll Widths', value: '10cm – 60cm Rolls' },
    ],
  },
]

const ADDITIONAL_SYSTEMS = [
  {
    index: '04',
    slug: 'basalt-meshes',
    title: 'Basalt Meshes',
    spec: '5mm – 50mm Grid · 6 SKUs',
    image: '/uploads/2016/06/Mesh-5-100-Basalt-Mesh.jpg',
  },
  {
    index: '05',
    slug: 'basalt-needle-felt-mat',
    title: 'Needle Felt Mat',
    spec: '6mm – 25mm · 4 SKUs',
    image: '/uploads/2016/05/Screen-Shot-2016-05-27-at-11.51.26-AM.png',
  },
  {
    index: '06',
    slug: 'basalt-rigid-board',
    title: 'Basalt Rigid Board',
    spec: '8mm – 18mm Sheets · 3 SKUs',
    image: '/uploads/2016/06/BB-9-Basalt-Rigid-Board.jpg',
  },
  {
    index: '07',
    slug: 'basalt-rope',
    title: 'Basalt 3-Ply Rope',
    spec: '19,200 Tex · 7kg Bobbins',
    image: '/uploads/2016/06/Basalt-Rope.jpg',
  },
]

export function FlagshipProducts() {
  return (
    <section className="products-showcase" aria-labelledby="flagship-products-heading">
      <div className="products-showcase__grid-bg" aria-hidden="true" />

      <div className="wrap products-showcase__wrap">
        {/* Precision Section Header */}
        <div className="products-showcase__header">
          <div className="products-showcase__intro">
            <div className="products-showcase__kicker">
              <span className="products-showcase__kicker-dot" aria-hidden="true" />
              <span>Flagship Product Lines</span>
              <span className="products-showcase__kicker-sep" aria-hidden="true" />
              <span className="products-showcase__kicker-count">7 Industrial Systems</span>
            </div>

            <h2 id="flagship-products-heading" className="products-showcase__title">
              Precision-Engineered{' '}
              <span className="products-showcase__title-accent">Basalt Systems</span>
            </h2>

            <p className="products-showcase__lead">
              From structural coiled rebar and chopped concrete fibers to uni-directional fabrics,
              geo-meshes, needle felt mats, rigid boards, and 3-ply ropes.
            </p>
          </div>

          <div className="products-showcase__header-actions">
            <div className="products-showcase__supply-note">
              <PackageCheck size={14} aria-hidden="true" />
              <span>Direct Nashville Supply &middot; 27+ Active SKUs</span>
            </div>
            <Link to="/basalt-product-list" className="products-showcase__all-btn">
              <span>View All 7 Products</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3 Flagship Hero Product Cards */}
        <div className="flagship-grid">
          {FLAGSHIP_SYSTEMS.map((item) => (
            <Link
              key={item.slug}
              to={`/project/${item.slug}`}
              className={`flagship-card flagship-card--${item.accent}`}
            >
              <div className="flagship-card__media">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
                <div className="flagship-card__media-scrim" aria-hidden="true" />

                <div className="flagship-card__top-badges">
                  <span className="flagship-card__series">
                    <span className="flagship-card__series-dot" aria-hidden="true" />
                    {item.index} &middot; {item.series}
                  </span>
                  <span className="flagship-card__sku-count">{item.skuCount}</span>
                </div>

                <div className="flagship-card__range-pill">{item.rangePill}</div>
              </div>

              <div className="flagship-card__body">
                <div className="flagship-card__heading-row">
                  <h3>{item.title}</h3>
                  <span className={`flagship-card__tag flagship-card__tag--${item.accent}`}>
                    {item.badge}
                  </span>
                </div>

                <p className="flagship-card__desc">{item.desc}</p>

                <div className="flagship-card__specs">
                  {item.specs.map((spec) => (
                    <div key={spec.label} className="flagship-card__spec-cell">
                      <span className="flagship-card__spec-label">{spec.label}</span>
                      <strong className="flagship-card__spec-val">{spec.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="flagship-card__footer">
                  <span className="flagship-card__cta-text">View Specifications</span>
                  <span className="flagship-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Compact Complementary Systems Dock (Products 04–07) */}
        <div className="catalog-dock">
          <div className="catalog-dock__header">
            <span className="catalog-dock__label">
              <Layers size={13} aria-hidden="true" />
              Complete System Lineup &middot; Lines 04 – 07
            </span>
            <Link to="/contact" className="catalog-dock__quote-link">
              Need custom cut lengths or freight pricing? Request Quote{' '}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="catalog-dock__grid">
            {ADDITIONAL_SYSTEMS.map((prod) => (
              <Link key={prod.slug} to={`/project/${prod.slug}`} className="catalog-dock__item">
                <span className="catalog-dock__thumb">
                  <img src={prod.image} alt={prod.title} loading="lazy" />
                </span>
                <span className="catalog-dock__info">
                  <span className="catalog-dock__code">{prod.index} / BASALT</span>
                  <strong className="catalog-dock__name">{prod.title}</strong>
                  <span className="catalog-dock__spec">{prod.spec}</span>
                </span>
                <ArrowUpRight size={15} className="catalog-dock__icon" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
