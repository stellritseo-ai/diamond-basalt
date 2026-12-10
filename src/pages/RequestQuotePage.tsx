import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  Package,
  Phone,
  Send,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { SeoHead } from '../components/SeoHead'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../data/seoData'
import { SITE_INFO } from '../data/siteData'
import { submitForm } from '../lib/formApi'

const QUOTE_TITLE =
  'Request a Basalt Rebar Quote — Factory-Direct BFRP Pricing & Freight | Diamond Basalt'
const QUOTE_DESC =
  'Configure basalt rebar coils (4–12mm), chopped fiber, geo-mesh & fabric quantities for factory-direct pricing, ASTM D7957 / ACI 440 submittals, and 4x freight density estimates.'
const QUOTE_KEYWORDS = [
  'basalt rebar quote',
  'buy basalt rebar direct',
  'BFRP rebar price per foot',
  'basalt rebar coil wholesale pricing',
  'ASTM D7957 submittal request',
  'swimming pool shotcrete rebar quote',
  'marine seawall basalt rebar pricing',
  'Nashville TN basalt rebar freight',
]

const QUOTE_PROCESS = [
  {
    step: '01',
    accent: 'azure' as const,
    icon: Package,
    title: 'Select Basalt Systems & Specs',
    desc: 'Pick one or multiple basalt product lines, bar diameters, coil formats, and target delivery quantities.',
  },
  {
    step: '02',
    accent: 'crimson' as const,
    icon: Truck,
    title: 'Freight & Load Optimization',
    desc: 'Our Nashville desk calculates coil and pallet loading — nearly 4× more linear reinforcement per truckload vs. steel.',
  },
  {
    step: '03',
    accent: 'azure' as const,
    icon: FileCheck2,
    title: 'Itemized Proposal & Submittals',
    desc: 'Receive direct factory pricing alongside ASTM D7957, CSA S807, and ACI 440 engineering documentation.',
  },
]

const PRODUCT_OPTIONS = [
  { id: 'Basalt Rebar', label: 'Basalt Rebar', meta: '4mm – 12mm · 100m Coils' },
  { id: 'Chopped Fiber', label: 'Chopped Fiber', meta: '12mm – 50mm · 25kg Bags' },
  { id: 'Basalt Meshes', label: 'Basalt Meshes', meta: '5×5 – 50×50mm Geo-Mesh' },
  { id: 'Uni-Directional Fabrics', label: 'Uni-Directional Fabrics', meta: '200g – 300g/m² Rolls' },
  { id: 'Basalt Needle Felt Mat', label: 'Needle Felt Mat', meta: '6mm – 25mm · 950°C' },
  { id: 'Basalt Rigid Board', label: 'Basalt Rigid Board', meta: '8mm – 18mm Sheets' },
  { id: 'Basalt 3-Ply Rope', label: 'Basalt 3-Ply Rope', meta: '19,200 Tex · 7kg Bobbins' },
]

const ASSURANCE_POINTS = [
  {
    icon: Truck,
    accent: 'azure' as const,
    title: '4× Freight Density Advantage',
    desc: 'A legal truckload carries nearly 4× more basalt rebar than conventional steel, slashing shipping costs.',
  },
  {
    icon: ShieldCheck,
    accent: 'crimson' as const,
    title: '100% Zero-Rust Mineral Guarantee',
    desc: 'Impervious to saltwater, concrete alkalis, chlorides, and UV — engineered for pools, sea walls, and bridges.',
  },
  {
    icon: Award,
    accent: 'azure' as const,
    title: 'ASTM D7957 & ACI 440 Ready',
    desc: 'University of Sherbrooke lab-validated data packages available for civil engineers and DOT inspectors.',
  },
]

export function RequestQuotePage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['Basalt Rebar'])
  const [application, setApplication] = useState('Pool / Shotcrete / Marine Structure')
  const [diameter, setDiameter] = useState('#3 / 8mm (100m Coil)')
  const [quantity, setQuantity] = useState('')
  const [timeline, setTimeline] = useState('Within 2–4 Weeks')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [region, setRegion] = useState('United States')
  const [destination, setDestination] = useState('')
  const [notes, setNotes] = useState('')
  const [includeSubmittals, setIncludeSubmittals] = useState(true)
  const [requestSamples, setRequestSamples] = useState(false)
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaError, setCaptchaError] = useState(false)
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const captcha = useMemo(() => ({ a: 6, b: 4, answer: 10 }), [])

  const toggleProduct = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    )
  }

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
        formType: 'quote',
        selectedProducts,
        application,
        diameter,
        quantity,
        timeline,
        name,
        company,
        email,
        phone,
        region,
        destination,
        notes,
        includeSubmittals,
        requestSamples,
        website,
      })
      setSubmitted(true)
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your quote request right now. Please try again or call +1-615-568-3154.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmitted(false)
    setSubmitError('')
    setQuantity('')
    setNotes('')
    setCaptchaInput('')
  }

  return (
    <article>
      <SeoHead
        title={QUOTE_TITLE}
        description={QUOTE_DESC}
        path="/request-quote"
        keywords={QUOTE_KEYWORDS}
        jsonLd={[
          buildWebPageSchema({
            name: QUOTE_TITLE,
            description: QUOTE_DESC,
            path: '/request-quote',
            type: 'ContactPage',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Request a Quote', path: '/request-quote' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Request Quote' }]}
        eyebrow="Direct Factory Quotation"
        eyebrowSub="24–48 Hr Engineering Response"
        title="Request a Custom"
        titleAccent="Basalt Project Quote"
        subtitle="Configure your basalt rebar, chopped fiber, geo-mesh, or composite fabric specifications for factory-direct pricing, ASTM D7957 submittals, and Americas freight delivery."
        stats={[
          { label: '4× Freight Load Capacity', tone: 'crimson' },
          { label: '27+ Active SKUs In Stock', tone: 'azure' },
          { label: 'USA · PR · CR · South America', tone: 'azure' },
        ]}
      />

      {/* BAND 1 — 3-Step Quotation Process Strip */}
      <section className="rq-steps-band" aria-label="How factory-direct quoting works">
        <div className="wrap">
          <div className="rq-steps-grid">
            {QUOTE_PROCESS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.step} className={`rq-step rq-step--${item.accent}`}>
                  <div className="rq-step__top">
                    <span className={`rq-step__icon rq-step__icon--${item.accent}`} aria-hidden="true">
                      <Icon size={17} strokeWidth={2} />
                    </span>
                    <span className="rq-step__num">STEP {item.step}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* BAND 2 — Interactive Project Quote Builder + Obsidian Direct Desk */}
      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div className="rq-layout">
            {/* LEFT COLUMN — Interactive Quote Specification Form */}
            <div className="ip-card">
              <div className="ip-card__body">
                <div className="ip-kicker">
                  <span className="ip-kicker__dot" aria-hidden="true" />
                  <span>Project Specification Form</span>
                  <span className="ip-kicker__sep" aria-hidden="true" />
                  <span className="ip-kicker__sub">Factory-Direct</span>
                </div>

                <h2 className="ip-heading" style={{ fontSize: 'clamp(23px, 2.35vw, 30px)' }}>
                  Configure Your <span className="ip-heading__accent">Quote Request</span>
                </h2>
                <p className="ip-lead" style={{ marginBottom: 28, fontSize: 14.5 }}>
                  Select the basalt systems required for your build and share estimated quantities
                  and delivery destination for an itemized proposal.
                </p>

                {submitted ? (
                  <div className="rq-success" role="status">
                    <div className="rq-success__head">
                      <span className="rq-success__icon" aria-hidden="true">
                        <CheckCircle2 size={24} />
                      </span>
                      <div>
                        <h3>Project Quote Request Received</h3>
                        <p>
                          Thank you, <strong>{name || 'valued partner'}</strong>. Please allow
                          24–48 business hours for our Nashville engineering desk to prepare your
                          itemized quote and freight estimate.
                        </p>
                      </div>
                    </div>

                    <div className="rq-success__summary">
                      <div>
                        <span>Selected Systems</span>
                        <strong>{selectedProducts.join(', ')}</strong>
                      </div>
                      <div>
                        <span>Application</span>
                        <strong>{application}</strong>
                      </div>
                      <div>
                        <span>Delivery Destination</span>
                        <strong>
                          {destination ? `${destination} (${region})` : region}
                        </strong>
                      </div>
                      <div>
                        <span>Immediate Priority Desk</span>
                        <strong>
                          <a href={`tel:${SITE_INFO.phoneFormatted}`}>{SITE_INFO.phoneFormatted}</a>{' '}
                          &middot;{' '}
                          <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                        </strong>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                      <button type="button" className="btn btn--outline btn--sm" onClick={handleReset}>
                        Submit Another Quote
                      </button>
                      <Link to="/basalt-product-list" className="btn btn--primary btn--sm">
                        Browse Full Product Catalog <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form className="rq-form" onSubmit={handleSubmit}>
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
                    {/* Step 1: Multi-Select Product Selector */}
                    <fieldset className="rq-fieldset">
                      <legend className="rq-legend">
                        <span className="rq-legend__num">01</span>
                        <span>Select Basalt Product Lines *</span>
                      </legend>
                      <div className="rq-product-picker" role="group" aria-label="Basalt products">
                        {PRODUCT_OPTIONS.map((opt) => {
                          const isSelected = selectedProducts.includes(opt.id)
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              className={`rq-prod-chip${isSelected ? ' is-selected' : ''}`}
                              aria-pressed={isSelected}
                              onClick={() => toggleProduct(opt.id)}
                            >
                              <span className="rq-prod-chip__check" aria-hidden="true">
                                {isSelected && <Check size={12} strokeWidth={3} />}
                              </span>
                              <span className="rq-prod-chip__copy">
                                <strong>{opt.label}</strong>
                                <span>{opt.meta}</span>
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>

                    {/* Step 2: Project & Volume Specs */}
                    <fieldset className="rq-fieldset">
                      <legend className="rq-legend">
                        <span className="rq-legend__num">02</span>
                        <span>Project &amp; Volume Specifications</span>
                      </legend>
                      <div className="form-grid">
                        <div className="form-row-2">
                          <div className="field">
                            <label htmlFor="rq-application">Project Application</label>
                            <select
                              id="rq-application"
                              value={application}
                              onChange={(e) => setApplication(e.target.value)}
                            >
                              <option value="Pool / Shotcrete / Marine Structure">
                                Pool / Shotcrete / Marine Structure
                              </option>
                              <option value="Sea Wall / Coastal Infrastructure">
                                Sea Wall / Coastal Infrastructure
                              </option>
                              <option value="Bridge Deck / Highway / DOT">
                                Bridge Deck / Highway / DOT
                              </option>
                              <option value="Commercial / Residential Concrete Slab">
                                Commercial / Residential Concrete Slab
                              </option>
                              <option value="Precast / Geo-Polymer Concrete">
                                Precast / Geo-Polymer Concrete
                              </option>
                              <option value="High-Temp Thermal / Fire Protection">
                                High-Temp Thermal / Fire Protection
                              </option>
                              <option value="Distributor / Bulk Wholesale Order">
                                Distributor / Bulk Wholesale Order
                              </option>
                            </select>
                          </div>

                          <div className="field">
                            <label htmlFor="rq-diameter">Bar Diameter / Grade Preference</label>
                            <select
                              id="rq-diameter"
                              value={diameter}
                              onChange={(e) => setDiameter(e.target.value)}
                            >
                              <option value="4mm Micro Rebar (100m Coil)">
                                4mm Micro Rebar (100m Coil)
                              </option>
                              <option value="#2 / 6mm (100m Coil)">#2 / 6mm (100m Coil)</option>
                              <option value="#3 / 8mm (100m Coil)">#3 / 8mm (100m Coil)</option>
                              <option value="#4 / 10mm (100m Coil)">#4 / 10mm (100m Coil)</option>
                              <option value="#5 / 12mm (100m Coil)">#5 / 12mm (100m Coil)</option>
                              <option value="Custom Straight Cut Lengths">
                                Custom Straight Cut Lengths
                              </option>
                              <option value="Not Applicable / Need Recommendation">
                                Not Applicable / Need Recommendation
                              </option>
                            </select>
                          </div>
                        </div>

                        <div className="form-row-2">
                          <div className="field">
                            <label htmlFor="rq-quantity">Estimated Quantity / Volume *</label>
                            <input
                              id="rq-quantity"
                              type="text"
                              placeholder="e.g. 20 coils (2,000m), 40 bags, or 1 truckload"
                              required
                              value={quantity}
                              onChange={(e) => setQuantity(e.target.value)}
                            />
                            <span className="field-error">
                              Please provide an estimated quantity or footage.
                            </span>
                          </div>

                          <div className="field">
                            <label htmlFor="rq-timeline">Target Delivery Timeline</label>
                            <select
                              id="rq-timeline"
                              value={timeline}
                              onChange={(e) => setTimeline(e.target.value)}
                            >
                              <option value="Immediate / Rush Dispatch">
                                Immediate / Rush Dispatch
                              </option>
                              <option value="Within 2–4 Weeks">Within 2–4 Weeks</option>
                              <option value="1–3 Months">1–3 Months</option>
                              <option value="Bid / Engineering Budget Estimate">
                                Bid / Engineering Budget Estimate
                              </option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </fieldset>

                    {/* Step 3: Contact & Delivery Destination */}
                    <fieldset className="rq-fieldset">
                      <legend className="rq-legend">
                        <span className="rq-legend__num">03</span>
                        <span>Contact &amp; Delivery Destination</span>
                      </legend>
                      <div className="form-grid">
                        <div className="form-row-2">
                          <div className="field">
                            <label htmlFor="rq-name">Full Name *</label>
                            <input
                              id="rq-name"
                              type="text"
                              placeholder="Your full name"
                              required
                              autoComplete="name"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                            />
                            <span className="field-error">Please enter your name.</span>
                          </div>
                          <div className="field">
                            <label htmlFor="rq-company">Company / Firm (Optional)</label>
                            <input
                              id="rq-company"
                              type="text"
                              placeholder="Contractor, builder, or distributor"
                              autoComplete="organization"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="form-row-2">
                          <div className="field">
                            <label htmlFor="rq-email">Email Address *</label>
                            <input
                              id="rq-email"
                              type="email"
                              placeholder="you@company.com"
                              required
                              autoComplete="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                            <span className="field-error">
                              Enter a valid email address (e.g. you@company.com).
                            </span>
                          </div>
                          <div className="field">
                            <label htmlFor="rq-phone">Phone Number *</label>
                            <input
                              id="rq-phone"
                              type="tel"
                              placeholder="+1 (555) 000-0000"
                              required
                              autoComplete="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                            />
                            <span className="field-error">Please enter a phone number.</span>
                          </div>
                        </div>

                        <div className="form-row-2">
                          <div className="field">
                            <label htmlFor="rq-region">Delivery Corridor</label>
                            <select
                              id="rq-region"
                              value={region}
                              onChange={(e) => setRegion(e.target.value)}
                            >
                              <option value="United States">United States</option>
                              <option value="Puerto Rico">Puerto Rico</option>
                              <option value="Costa Rica">Costa Rica</option>
                              <option value="South America">South America</option>
                              <option value="Other International">Other International</option>
                            </select>
                          </div>
                          <div className="field">
                            <label htmlFor="rq-destination">Delivery City &amp; ZIP / Postal *</label>
                            <input
                              id="rq-destination"
                              type="text"
                              placeholder="e.g. Miami, FL 33101"
                              required
                              value={destination}
                              onChange={(e) => setDestination(e.target.value)}
                            />
                            <span className="field-error">
                              Enter delivery city and postal code for freight calculation.
                            </span>
                          </div>
                        </div>

                        <div className="field">
                          <label htmlFor="rq-notes">
                            Additional Specs, Cut Lengths &amp; Project Notes (Optional)
                          </label>
                          <textarea
                            id="rq-notes"
                            placeholder="Share custom bar lengths, resin/concrete mix details, unloading constraints, or structural drawing notes..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                          />
                        </div>

                        <div className="rq-addons">
                          <label className="rq-checkbox">
                            <input
                              type="checkbox"
                              checked={includeSubmittals}
                              onChange={(e) => setIncludeSubmittals(e.target.checked)}
                            />
                            <span>Include ASTM D7957 &amp; ACI 440 engineering submittal sheets</span>
                          </label>
                          <label className="rq-checkbox">
                            <input
                              type="checkbox"
                              checked={requestSamples}
                              onChange={(e) => setRequestSamples(e.target.checked)}
                            />
                            <span>Request physical Basalt Rebar / Fiber sample kit</span>
                          </label>
                        </div>
                      </div>
                    </fieldset>

                    <div className="rq-submit-bar">
                      <div className="rq-captcha">
                        <label htmlFor="rq-captcha">
                          Verify: {captcha.a} + {captcha.b} =
                        </label>
                        <input
                          id="rq-captcha"
                          type="text"
                          inputMode="numeric"
                          required
                          aria-invalid={captchaError}
                          value={captchaInput}
                          onChange={(e) => {
                            setCaptchaInput(e.target.value)
                            if (captchaError) setCaptchaError(false)
                          }}
                        />
                      </div>

                      <button type="submit" className="btn btn--primary btn--lg" disabled={submitting}>
                        <Send size={16} aria-hidden="true" />
                        <span>{submitting ? 'Sending Request…' : 'Submit Quote Request'}</span>
                      </button>
                    </div>

                    {captchaError && (
                      <p className="field-error" style={{ display: 'block', marginTop: 10 }}>
                        Please enter the correct verification sum ({captcha.a} + {captcha.b}).
                      </p>
                    )}

                    {submitError && (
                      <p
                        role="alert"
                        className="field-error"
                        style={{ display: 'block', marginTop: 10 }}
                      >
                        {submitError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN — Sticky Obsidian Direct Quote Desk & Assurance */}
            <aside className="rq-rail" aria-label="Direct Quotation Desk and Supply Benefits">
              <div className="ip-obsidian-card">
                <div className="rq-desk-head">
                  <div>
                    <span className="rq-desk-tag">DIRECT SPECIFICATION DESK</span>
                    <h3 className="rq-desk-name">{SITE_INFO.contactPerson}</h3>
                  </div>
                  <span className="rq-desk-live">
                    <span className="rq-desk-live__dot" aria-hidden="true" />
                    DIRECT LINE
                  </span>
                </div>

                <div className="ip-contact-list" style={{ marginTop: 16 }}>
                  <a href={`tel:${SITE_INFO.phoneFormatted}`} className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <Phone size={15} />
                    </span>
                    <div>
                      <span className="rq-contact-label">Phone &amp; Freight Dispatch</span>
                      <strong style={{ color: '#ffffff', fontSize: 14.5, display: 'block' }}>
                        {SITE_INFO.phoneFormatted}
                      </strong>
                    </div>
                  </a>

                  <a href={`mailto:${SITE_INFO.email}`} className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--crimson" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    <div>
                      <span className="rq-contact-label">Direct Quotation Email</span>
                      <strong
                        style={{
                          color: '#ffffff',
                          fontSize: 13.5,
                          display: 'block',
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {SITE_INFO.email}
                      </strong>
                    </div>
                  </a>

                  <div className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <MapPin size={15} />
                    </span>
                    <div>
                      <span className="rq-contact-label">Nashville Headquarters</span>
                      <span style={{ fontSize: 13, display: 'block', color: '#e2e8f0' }}>
                        {SITE_INFO.address}
                      </span>
                    </div>
                  </div>

                  <div className="ip-contact-row">
                    <span className="ip-contact-icon ip-contact-icon--azure" aria-hidden="true">
                      <Clock size={15} />
                    </span>
                    <div>
                      <span className="rq-contact-label">Business Hours</span>
                      <span style={{ fontSize: 13, display: 'block', color: '#e2e8f0' }}>
                        {SITE_INFO.hours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ip-card">
                <div className="ip-card__body" style={{ padding: '24px' }}>
                  <span className="rq-aside-kicker">WHY SPECIFY DIRECT</span>
                  <h3 style={{ fontSize: 18, marginBottom: 16 }}>
                    Factory-Direct Supply Advantages
                  </h3>
                  <div className="rq-assurance-list">
                    {ASSURANCE_POINTS.map((pt) => {
                      const Icon = pt.icon
                      return (
                        <div key={pt.title} className="rq-assurance-item">
                          <span
                            className={`rq-assurance-icon rq-assurance-icon--${pt.accent}`}
                            aria-hidden="true"
                          >
                            <Icon size={16} />
                          </span>
                          <div>
                            <strong>{pt.title}</strong>
                            <p>{pt.desc}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="rq-aside-links">
                    <Link to="/basalt-product-list">
                      View All 7 Basalt Products <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link to="/basalt-rebar-aci-codes">
                      ACI Codes &amp; ASTM Standards <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </article>
  )
}
