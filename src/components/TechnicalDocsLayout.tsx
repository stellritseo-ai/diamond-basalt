import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { PageHero } from './PageHero'
import { QuoteCtaSection } from './QuoteCtaSection'

const TECHNICAL_NAV = [
  { label: 'Technical Info', to: '/technical-info' },
  { label: 'Basalt Applications', to: '/basalt-applications' },
  { label: 'ACI Codes & Standards', to: '/basalt-rebar-aci-codes' },
  { label: 'More Info & Gallery', to: '/more-info' },
  { label: 'Basalt FAQs', to: '/faqs' },
]

interface TechnicalDocsLayoutProps {
  eyebrow: string
  title: string
  subtitle: string
  breadcrumb: string
  children: React.ReactNode
}

export function TechnicalDocsLayout({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  children,
}: TechnicalDocsLayoutProps) {
  const words = title.split(' ')
  const splitIdx = Math.max(1, Math.floor(words.length / 2))
  const titleMain = words.slice(0, splitIdx).join(' ')
  const titleAccent = words.slice(splitIdx).join(' ')

  return (
    <article>
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Technical', to: '/technical-info' },
          { label: breadcrumb },
        ]}
        eyebrow={eyebrow}
        eyebrowSub="Engineering Library"
        title={titleMain}
        titleAccent={titleAccent || undefined}
        subtitle={subtitle}
        stats={[
          { label: 'ASTM D7957 / D7205', tone: 'azure' },
          { label: 'ACI 440 Compliant', tone: 'crimson' },
          { label: 'ISO 9001 Verified', tone: 'azure' },
        ]}
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div className="docs-layout">
            <aside className="ip-docs-sidebar" aria-label="Technical documentation">
              <div className="ip-docs-sidebar__inner">
                <div className="ip-docs-sidebar__title">Technical Library</div>
                <nav>
                  {TECHNICAL_NAV.map((item) => (
                    <NavLink key={item.to} to={item.to}>
                      <span>{item.label}</span>
                      <ChevronRight size={14} style={{ opacity: 0.65 }} aria-hidden="true" />
                    </NavLink>
                  ))}
                </nav>
                <div className="ip-docs-sidebar__cta">
                  <p>Need ASTM D7957 test data or structural project pricing?</p>
                  <Link to="/contact" className="btn btn--primary btn--sm" style={{ width: '100%' }}>
                    Talk to Engineering <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="ip-docs-card">
              <div className="docs-prose">{children}</div>
            </div>
          </div>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
