import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../data/seoData'
import { SITE_INFO } from '../data/siteData'

const TERMS_TITLE = `Terms and Conditions | ${SITE_INFO.name}`
const TERMS_DESC =
  'Terms and conditions governing use of the Diamond Basalt Rebar website, technical documentation, and product inquiry services.'

export function TermsPage() {
  return (
    <article>
      <SeoHead
        title={TERMS_TITLE}
        description={TERMS_DESC}
        path="/terms"
        jsonLd={[
          buildWebPageSchema({
            name: TERMS_TITLE,
            description: TERMS_DESC,
            path: '/terms',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Terms and Conditions', path: '/terms' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]}
        eyebrow="Legal & Governance"
        eyebrowSub="Website Terms"
        title="Terms and"
        titleAccent="Conditions"
        subtitle="Please read these terms and conditions carefully before using our website and services."
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap wrap--narrow ip-band__wrap">
          <div className="ip-docs-card">
            <div className="docs-prose">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the terms
                and provision of this agreement.
              </p>

              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials on this
                website for personal, non-commercial transitory viewing only.
              </p>

              <h2>3. Disclaimer</h2>
              <p>
                The materials on this website are provided on an &quot;as is&quot; basis. We make no
                warranties, expressed or implied, and hereby disclaim and negate all other
                warranties including, without limitation, implied warranties or conditions of
                merchantability, fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </p>

              <h2>4. Limitations</h2>
              <p>
                In no event shall we or our suppliers be liable for any damages (including, without
                limitation, damages for loss of data or profit, or due to business interruption)
                arising out of the use or inability to use the materials on this website.
              </p>

              <h2>5. Revisions</h2>
              <p>
                We may revise these terms of service at any time without notice. By using this
                website you are agreeing to be bound by the then current version of these terms of
                service.
              </p>

              <h2>6. Contact Information</h2>
              <p>
                If you have any questions about these Terms and Conditions, please{' '}
                <Link to="/contact">contact us</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
