import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Lock } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import { SITE_INFO } from '../data/siteData'

export function AccountPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setNotice(
      `Client portal orders and invoices are managed directly through our Nashville sales desk. Please contact ${SITE_INFO.email} or call ${SITE_INFO.phoneFormatted}.`
    )
  }

  return (
    <article>
      <SeoHead
        title={`Client Portal & My Account | ${SITE_INFO.name}`}
        description="Commercial and distributor client sign-in for Diamond Basalt Rebar orders, invoices, and repeat basalt rebar coil supply."
        path="/my-account"
        noindex
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'My Account' }]}
        eyebrow="Client Portal"
        eyebrowSub="Commercial & Distributor Access"
        title="Account"
        titleAccent="Sign In"
        subtitle="Access distributor pricing, repeat coil orders, and direct engineering support from our Nashville headquarters."
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div className="split-grid split-grid--equal" style={{ alignItems: 'stretch' }}>
            <div className="ip-card">
              <div className="ip-card__body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <Lock size={19} color="#0284c7" aria-hidden="true" />
                  <h2 style={{ fontSize: 24, margin: 0 }}>Existing Clients</h2>
                </div>

                {notice && (
                  <div className="alert-success" role="status" style={{ marginBottom: 20 }}>
                    {notice}
                  </div>
                )}

                <form className="form-grid" onSubmit={handleLogin}>
                  <div className="field">
                    <label htmlFor="account-username">Username or Email Address *</label>
                    <input
                      id="account-username"
                      type="text"
                      required
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="account-password">Password *</label>
                    <input
                      id="account-password"
                      type="password"
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div>
                    <button type="submit" className="btn btn--primary btn--lg">
                      Sign In
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="ip-card">
              <div className="ip-card__body">
                <div className="ip-kicker">
                  <span className="ip-kicker__dot" aria-hidden="true" />
                  <span>New Commercial Accounts</span>
                </div>
                <h2 className="ip-heading" style={{ fontSize: 26, marginBottom: 14 }}>
                  Request a Direct <span className="ip-heading__accent">Project Quote</span>
                </h2>
                <p style={{ color: '#475569' }}>
                  Ordering Basalt Rebar, Chopped Fiber, Basalt Meshes, Needle Felt Mat, Rigid Board,
                  3-Ply Rope, or Uni-Directional Fabrics?
                </p>
                <p style={{ color: '#475569' }}>
                  No account is required to request specifications or pricing. Browse our full
                  catalog or reach our Nashville sales desk directly.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
                  <Link to="/basalt-product-list" className="btn btn--dark">
                    Browse Products <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link to="/contact" className="btn btn--outline">
                    Contact Sales
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
