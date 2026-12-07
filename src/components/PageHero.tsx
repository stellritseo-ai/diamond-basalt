import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export interface PageHeroBreadcrumb {
  label: string
  to?: string
}

export interface PageHeroStat {
  label: string
  tone?: 'azure' | 'crimson'
}

interface PageHeroProps {
  breadcrumbs: PageHeroBreadcrumb[]
  eyebrow: string
  eyebrowSub?: string
  title: string
  titleAccent?: string
  subtitle: string
  backgroundImage?: string
  stats?: PageHeroStat[]
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  eyebrowSub,
  title,
  titleAccent,
  subtitle,
  backgroundImage = '/uploads/hero-diamonds.jpg',
  stats,
}: PageHeroProps) {
  return (
    <section className="ph-hero">
      <img
        src={backgroundImage}
        alt=""
        className="ph-hero__photo"
        fetchPriority="high"
      />
      <div className="ph-hero__grid-lines" aria-hidden="true" />
      <div className="ph-hero__scrim" aria-hidden="true" />

      <div className="wrap ph-hero__inner">
        {/* Centered Frosted Pill Breadcrumb */}
        <nav className="ph-breadcrumb" aria-label="Breadcrumb">
          <ol className="ph-breadcrumb__list">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1
              return (
                <li key={crumb.label} className="ph-breadcrumb__item">
                  {idx === 0 && (
                    <Home size={13} className="ph-breadcrumb__home-icon" aria-hidden="true" />
                  )}
                  {crumb.to && !isLast ? (
                    <Link to={crumb.to} className="ph-breadcrumb__link">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="ph-breadcrumb__current" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && (
                    <ChevronRight size={13} className="ph-breadcrumb__sep" aria-hidden="true" />
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        {/* Centered Eyebrow Pill */}
        <div className="ph-kicker">
          <span className="ph-kicker__dot" aria-hidden="true" />
          <span>{eyebrow}</span>
          {eyebrowSub && (
            <>
              <span className="ph-kicker__sep" aria-hidden="true" />
              <span className="ph-kicker__sub">{eyebrowSub}</span>
            </>
          )}
        </div>

        {/* Centered Display Headline */}
        <h1 className="ph-title">
          {title}
          {titleAccent ? (
            <>
              {' '}
              <span className="ph-title__accent">{titleAccent}</span>
            </>
          ) : null}
        </h1>

        {/* Centered Lead Subtitle */}
        <p className="ph-sub">{subtitle}</p>

        {/* Optional Centered Spec Micro-Bar */}
        {stats && stats.length > 0 && (
          <div className="ph-stats">
            {stats.map((stat) => (
              <span key={stat.label} className="ph-stat">
                <span
                  className={`ph-stat__dot ph-stat__dot--${stat.tone ?? 'azure'}`}
                  aria-hidden="true"
                />
                {stat.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
