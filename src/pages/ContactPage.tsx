import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Globe, Mail, MapPin, Phone, Send, User } from 'lucide-react'
import { DiviMap } from '../components/DiviMap'
import { PageHero } from '../components/PageHero'
import { SeoHead } from '../components/SeoHead'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../data/seoData'
import { PRODUCT_PROJECTS, SITE_INFO } from '../data/siteData'
import { submitForm } from '../lib/formApi'

const CONTACT_TITLE =
  'Contact Diamond Basalt Rebar — Nashville, TN HQ & Americas Supply Desk'
const CONTACT_DESC =
  'Contact Jonathan Rodriguez at Diamond Basalt Rebar (98 Vaden Drive, Nashville, TN 37211; +1-615-568-3154) for factory-direct BFRP rebar, chopped fiber, geo-mesh & Americas freight.'
const CONTACT_KEYWORDS = [
  'contact Diamond Basalt Rebar',
  'Nashville TN basalt rebar distributor',
  'basalt rebar supplier USA',
  'Puerto Rico basalt rebar delivery',
  'Costa Rica basalt rebar supplier',
  'South America basalt rebar distributor',
  'buy BFRP rebar direct',
]

const CONTACT_PINS = [
  {
    title: 'Diamond Basalt Headquarters',
    lat: 36.100352,
    lng: -86.720113,
    popupHtml: '<strong>98 Vaden Drive, Nashville, TN 37211</strong>',
  },
]

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [product, setProduct] = useState('Basalt Rebar')
  const [message, setMessage] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaError, setCaptchaError] = useState(false)
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const captcha = useMemo(() => ({ a: 7, b: 5, answer: 12 }), [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (parseInt(captchaInput.trim(), 10) !== captcha.answer) {
      setCaptchaError(true)
      return
    }
    setCaptchaError(false)
    setSubmitError('')
    setSubmitting(true)

    try {
      await submitForm({
        formType: 'contact',
        name,
        email,
        phone,
        product,
        message,
        website,
      })
      setSubmitted(true)
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again or call +1-615-568-3154.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <article>
      <SeoHead
        title={CONTACT_TITLE}
        description={CONTACT_DESC}
        path="/contact"
        keywords={CONTACT_KEYWORDS}
        jsonLd={[
          buildWebPageSchema({
            name: CONTACT_TITLE,
            description: CONTACT_DESC,
            path: '/contact',
            type: 'ContactPage',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Direct Sales & Engineering Desk"
        eyebrowSub="Nashville, TN"
        title="Request a"
        titleAccent="Project Quote"
        subtitle="Connect directly with our Nashville headquarters for Basalt Rebar, Chopped Fiber, Meshes, and Fabrics pricing, specification sheets, and international freight logistics."
        stats={[
          { label: SITE_INFO.phoneFormatted, tone: 'crimson' },
          { label: SITE_INFO.email, tone: 'azure' },
          { label: 'USA · PR · CR · South America', tone: 'azure' },
        ]}
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div className="ip-contact-grid">
            <div className="ip-card">
              <div className="ip-card__body">
                <div className="ip-kicker">
                  <span className="ip-kicker__dot" aria-hidden="true" />
                  <span>Get In Touch</span>
                  <span className="ip-kicker__sep" aria-hidden="true" />
                  <span className="ip-kicker__sub">48-Hr Response</span>
                </div>
                <h2 className="ip-heading" style={{ fontSize: 'clamp(22px, 2.3vw, 28px)' }}>
                  Send Project <span className="ip-heading__accent">Requirements</span>
                </h2>
                <p className="ip-lead" style={{ marginBottom: 26, fontSize: 14.5 }}>
                  Tell us your product sizes, linear footage or roll volume, and delivery
                  destination.
                </p>

                {submitted ? (
                  <div className="alert-success" role="status">
                    <h3 style={{ color: '#166534', fontSize: 18, marginBottom: 8 }}>
                      Thank you, please allow 48 hours for a response.
                    </h3>
                    <p style={{ marginBottom: 0 }}>
                      For immediate assistance, call{' '}
                      <a href={`tel:${SITE_INFO.phoneFormatted}`} style={{ fontWeight: 700 }}>
                        {SITE_INFO.phoneFormatted}
                      </a>{' '}
                      or email{' '}
                      <a href={`mailto:${SITE_INFO.email}`} style={{ fontWeight: 700 }}>
                        {SITE_INFO.email}
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form className="form-grid" onSubmit={handleSubmit}>
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                    />
                    <div className="form-row-2">
                      <div className="field">
                        <label htmlFor="contact-name">Full Name *</label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="Your name"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                        <span className="field-error">Please enter your name.</span>
                      </div>
                      <div className="field">
                        <label htmlFor="contact-email">Email Address *</label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="you@company.com"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <span className="field-error">
                          Enter an email address in the format you@company.com.
                        </span>
                      </div>
                    </div>

                    <div className="form-row-2">
                      <div className="field">
                        <label htmlFor="contact-phone">Phone Number (Optional)</label>
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="contact-product">Primary Product Interest</label>
                        <select
                          id="contact-product"
                          value={product}
                          onChange={(e) => setProduct(e.target.value)}
                        >
                          {PRODUCT_PROJECTS.map((p) => (
                            <option key={p.id} value={p.title}>
                              {p.title}
                            </option>
                          ))}
                          <option value="Multiple / Custom Engineering Inquiry">
                            Multiple / Custom Engineering Inquiry
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-message">Project Details / Message *</label>
                      <textarea
                        id="contact-message"
                        placeholder="Include quantities, diameters, delivery city, or questions..."
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                      <span className="field-error">Please enter your message.</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 16,
                        paddingTop: 6,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <label
                          htmlFor="contact-captcha"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: 'var(--ink-primary)',
                          }}
                        >
                          Verify: {captcha.a} + {captcha.b} =
                        </label>
                        <input
                          id="contact-captcha"
                          type="text"
                          inputMode="numeric"
                          required
                          aria-invalid={captchaError}
                          value={captchaInput}
                          onChange={(e) => {
                            setCaptchaInput(e.target.value)
                            if (captchaError) setCaptchaError(false)
                          }}
                          style={{
                            width: 72,
                            padding: '10px 12px',
                            border: '1px solid var(--border-strong)',
                            borderRadius: 'var(--radius-xs)',
                            textAlign: 'center',
                            fontFamily: 'var(--font-mono)',
                            fontSize: 15,
                          }}
                        />
                      </div>

                      <button type="submit" className="btn btn--primary btn--lg" disabled={submitting}>
                        <Send size={16} aria-hidden="true" />{' '}
                        {submitting ? 'Sending Inquiry…' : 'Submit Inquiry'}
                      </button>
                    </div>

                    {captchaError && (
                      <p className="field-error" style={{ display: 'block' }}>
                        Please enter the correct verification sum ({captcha.a} + {captcha.b}).
                      </p>
                    )}

                    {submitError && (
                      <p role="alert" className="field-error" style={{ display: 'block' }}>
                        {submitError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            <aside style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="ip-obsidian-card">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.13em',
                    textTransform: 'uppercase',
                    color: '#7dd3fc',
                    display: 'block',
                    marginBottom: 6,
                  }}
                >
                  HEADQUARTERS &amp; SALES DESK
                </span>
                <h3 style={{ color: '#ffffff', fontSize: 21, margin: 0 }}>
                  Direct Contact Details
                </h3>

                <div className="ip-contact-list">
                  <div className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <User size={15} />
                    </span>
                    <div>
                      <strong style={{ color: '#ffffff', display: 'block', fontSize: 14 }}>
                        {SITE_INFO.contactPerson}
                      </strong>
                      <span style={{ fontSize: 12.5, color: '#94a3b8' }}>
                        Director of Supply &amp; Specs
                      </span>
                    </div>
                  </div>

                  <div className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <MapPin size={15} />
                    </span>
                    <span style={{ fontSize: 13.5, lineHeight: 1.45 }}>{SITE_INFO.address}</span>
                  </div>

                  <a href={`tel:${SITE_INFO.phoneFormatted}`} className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <Phone size={15} />
                    </span>
                    <strong style={{ color: '#ffffff', fontSize: 14.5 }}>
                      {SITE_INFO.phoneFormatted}
                    </strong>
                  </a>

                  <a href={`mailto:${SITE_INFO.email}`} className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--crimson" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    <strong style={{ color: '#ffffff', fontSize: 14 }}>{SITE_INFO.email}</strong>
                  </a>

                  <div className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <Clock size={15} />
                    </span>
                    <span style={{ fontSize: 13.5 }}>{SITE_INFO.hours}</span>
                  </div>
                </div>
              </div>

              <div className="ip-card">
                <div className="ip-card__body" style={{ padding: '22px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <Globe size={18} color="#0284c7" aria-hidden="true" />
                    <h3 style={{ fontSize: 17, margin: 0 }}>Frequent Distribution Locations</h3>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 16 }}>
                    Active freight lanes serving the <strong>United States</strong>,{' '}
                    <strong>Puerto Rico</strong>, <strong>Costa Rica</strong>, and{' '}
                    <strong>South American Distributors</strong>.
                  </p>
                  <Link to="/client-list" className="btn btn--outline btn--sm">
                    View Distribution Map
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 0 }}>
        <div className="map-frame map-frame--full">
          <DiviMap
            centerLat={33.571078}
            centerLng={-97.380066}
            zoom={4}
            pins={CONTACT_PINS}
            ariaLabel="Diamond Basalt Rebar Headquarters Map — Nashville, TN"
          />
        </div>
      </section>
    </article>
  )
}
