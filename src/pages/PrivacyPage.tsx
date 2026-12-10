import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../data/seoData'
import { SITE_INFO } from '../data/siteData'

const PRIVACY_TITLE = `Privacy Policy | ${SITE_INFO.name}`
const PRIVACY_DESC =
  'Privacy policy explaining how Diamond Basalt Rebar collects, uses, and protects personal and commercial inquiry data.'

export function PrivacyPage() {
  return (
    <article>
      <SeoHead
        title={PRIVACY_TITLE}
        description={PRIVACY_DESC}
        path="/privacy"
        jsonLd={[
          buildWebPageSchema({
            name: PRIVACY_TITLE,
            description: PRIVACY_DESC,
            path: '/privacy',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="Legal & Data Protection"
        eyebrowSub="Privacy Governance"
        title="Privacy"
        titleAccent="Policy"
        subtitle="This privacy policy describes how we collect, use, and protect your personal information when you use our website and services."
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap wrap--narrow ip-band__wrap">
          <div className="ip-docs-card">
            <div className="docs-prose">
              <h2>1. Information We Collect</h2>
              <p>
                We collect information that you provide directly to us, such as when you create an
                account, make a purchase, or contact us for support. This may include your name,
                email address, mailing address, phone number, and payment information.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Process and fulfill your orders</li>
                <li>Send you order confirmations and updates</li>
                <li>Respond to your comments and questions</li>
                <li>Improve our website and services</li>
                <li>Send you marketing communications (with your consent)</li>
              </ul>

              <h2>3. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may
                share your information with service providers who assist us in operating our website
                and conducting our business, as long as those parties agree to keep this information
                confidential.
              </p>

              <h2>4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2>5. Your Rights</h2>
              <p>
                You have the right to access, update, or delete your personal information at any
                time. You may also opt out of receiving marketing communications from us.
              </p>

              <h2>6. Cookies</h2>
              <p>
                We use cookies to enhance your experience on our website. You can choose to disable
                cookies through your browser settings, though this may affect the functionality of
                the site.
              </p>

              <h2>7. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any
                changes by posting the new policy on this page.
              </p>

              <h2>8. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please{' '}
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
