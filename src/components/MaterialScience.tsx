import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Leaf, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'

const EXTRUSION_STEPS = [
  { step: '01', value: '1,700°C', label: 'Volcanic Melt', accent: 'crimson' as const },
  { step: '02', value: 'Platinum', label: 'Bushing Draw', accent: 'azure' as const },
  { step: '03', value: 'Hexagonal', label: 'Mineral Filament', accent: 'azure' as const },
]

const SCIENCE_PILLARS = [
  {
    code: '01 / BIOLOGICAL SAFETY',
    accent: 'azure' as const,
    icon: Leaf,
    badge: '>6-Micron Safe',
    title: '100% Natural & Inert',
    desc: 'Basalt fibers are 100% natural and inert. They have been tested and proven to be non-carcinogenic and non-toxic. Unlike manmade fibers under six microns, continuous basalt filaments pose no inhalant hazard.',
    tags: ['Non-Carcinogenic', 'Zero Inhalant Hazard'],
  },
  {
    code: '02 / EXTREME LONGEVITY',
    accent: 'crimson' as const,
    icon: ShieldCheck,
    badge: 'UV & Radiation Proof',
    title: 'Unrivaled Durability',
    desc: 'Tough and long-lasting, fibers deliver acid, alkali, moisture, and solvent resistance surpassing most mineral and synthetic fibers. Immune to nuclear radiation, UV light, biologic, and fungal contamination.',
    tags: ['Acid & Alkali Proof', 'Fungal Immune'],
  },
  {
    code: '03 / STRUCTURAL TENACITY',
    accent: 'azure' as const,
    icon: RefreshCw,
    badge: 'Elastic Recovery',
    title: 'Superior Stability',
    desc: 'Stronger and more stable than alternative minerals, with tenacity that exceeds steel rebar many times over — naturally returning to a straight state under load rather than staying permanently deformed.',
    tags: ['High Tenacity', 'Elastic Straightening'],
  },
]

export function MaterialScience() {
  return (
    <section className="ms-section" aria-labelledby="material-science-heading">
      {/* Full-Bleed Authentic Hexagonal Volcanic Basalt Columns Background */}
      <img
        src="/uploads/2014/11/Basalt_columns.jpg"
        alt=""
        className="ms-section__photo"
        loading="lazy"
      />
      <div className="ms-section__grid-lines" aria-hidden="true" />
      <div className="ms-section__scrim" aria-hidden="true" />

      <div className="wrap ms-section__wrap">
        {/* Split Architectural Header */}
        <div className="ms-head">
          <div className="ms-head__left">
            <div className="ms-kicker">
              <span className="ms-kicker__dot" aria-hidden="true" />
              <span>Material Science</span>
              <span className="ms-kicker__sep" aria-hidden="true" />
              <span className="ms-kicker__sub">1,700&deg;C Volcanic Extrusion</span>
            </div>

            <h2 id="material-science-heading" className="ms-title">
              What Makes <span className="ms-title__accent">Basalt Rebar</span> Special?
            </h2>

            <p className="ms-lead">
              Pure volcanic basalt rock melted at 1,700&deg;C and drawn through platinum bushings
              into resilient hexagonal mineral filaments.
            </p>
          </div>

          {/* Compact Frosted Extrusion Process Card */}
          <aside className="ms-process" aria-label="Volcanic basalt extrusion process">
            <div className="ms-process__head">
              <span className="ms-process__label">
                <Flame size={13} color="#fb7185" aria-hidden="true" />
                MINERAL FORMATION PIPELINE
              </span>
              <span className="ms-process__badge">SINGLE-ROCK</span>
            </div>
            <div className="ms-process__steps">
              {EXTRUSION_STEPS.map((item) => (
                <div key={item.step} className="ms-process__step">
                  <span className="ms-process__num">{item.step}</span>
                  <strong className={`ms-process__val ms-process__val--${item.accent}`}>
                    {item.value}
                  </strong>
                  <span className="ms-process__name">{item.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* 3 Frosted Obsidian Glass Pillars */}
        <div className="ms-grid">
          {SCIENCE_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article key={pillar.code} className={`ms-card ms-card--${pillar.accent}`}>
                <div className="ms-card__top">
                  <span className={`ms-card__icon ms-card__icon--${pillar.accent}`} aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span className={`ms-card__badge ms-card__badge--${pillar.accent}`}>
                    {pillar.badge}
                  </span>
                </div>

                <span className={`ms-card__code ms-card__code--${pillar.accent}`}>
                  {pillar.code}
                </span>
                <h3 className="ms-card__title">{pillar.title}</h3>
                <p className="ms-card__desc">{pillar.desc}</p>

                <div className="ms-card__tags">
                  {pillar.tags.map((tag) => (
                    <span key={tag} className="ms-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Frosted Spec Ribbon */}
        <div className="ms-ribbon">
          <div className="ms-ribbon__copy">
            <Sparkles size={15} color="#26a7ff" aria-hidden="true" />
            <span>
              <strong>Pure volcanic mineral chemistry</strong> — engineered from solidified basalt
              rock with zero toxic coatings or metallic corrosion pathways.
            </span>
          </div>
          <Link to="/technical-info" className="ms-ribbon__link">
            Explore Material Technical Info <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
