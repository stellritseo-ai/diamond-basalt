import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { PRODUCT_PROJECTS, SITE_INFO } from '../data/siteData'

const ENGINEERING_LINKS = [
  { label: 'Basalt Rebar Overview', to: '/basalt-rebar' },
  { label: 'Technical Info', to: '/technical-info' },
  { label: 'Basalt Applications', to: '/basalt-applications' },
  { label: 'ACI Codes & ASTM Standards', to: '/basalt-rebar-aci-codes' },
  { label: 'Engineering Guide & Gallery', to: '/more-info' },
  { label: 'Basalt FAQs', to: '/faqs' },
  { label: 'Distribution Network', to: '/client-list' },
]

export function Footer() {
  return (
    <footer className="ftr-root">
      <div className="ftr-root__grid-lines" aria-hidden="true" />
      <div className="ftr-root__glow" aria-hidden="true" />

      <div className="wrap ftr-wrap">
        {/* Top Brand, Standards & Quick CTA Ribbon */}
        <div className="ftr-top">
          <div className="ftr-top__brand">
            <Link to="/" className="ftr-logo-plate" aria-label={SITE_INFO.name}>
              <img src={SITE_INFO.logo} alt={SITE_INFO.name} />
            </Link>
            <div className="ftr-top__tagline">
              <span className="ftr-top__kicker">VOLCANIC BFRP INFRASTRUCTURE</span>
              <strong>The Structural Component of the Future.</strong>
            </div>
          </div>

          <div className="ftr-top__right">
            <div className="ftr-certs" aria-label="Standards and certifications">
              <span className="ftr-cert">
                <ShieldCheck size={12} color="#26a7ff" aria-hidden="true" />
                ASTM D7957
              </span>
              <span className="ftr-cert">ACI 440</span>
              <span className="ftr-cert">ISO 9001</span>
            </div>
            <Link to="/request-quote" className="ftr-top__cta">
              Request Quote <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Main 4-Column Architectural Directory */}
        <div className="ftr-grid">
          {/* Col 1 — Brand Statement & Proof */}
          <div className="ftr-about">
            <p className="ftr-about__desc">
              The next-generation volcanic basalt alternative to steel and fiberglass for
              reinforcing concrete. Stronger, lighter, non-corrosive, and engineered to outlast
              conventional infrastructure.
            </p>

            <div className="ftr-about__stats" aria-label="Key basalt metrics">
              <div className="ftr-about__stat">
                <strong className="ftr-about__stat-val ftr-about__stat-val--crimson">2.5&times;</strong>
                <span>Steel Tensile Strength</span>
              </div>
              <div className="ftr-about__stat">
                <strong className="ftr-about__stat-val ftr-about__stat-val--azure">0%</strong>
                <span>Rust &amp; Corrosion</span>
              </div>
            </div>

            <div className="ftr-about__corridor">
              <Globe size={13} color="#26a7ff" aria-hidden="true" />
              <span>Supplying USA &middot; Puerto Rico &middot; Costa Rica &middot; South America</span>
            </div>
          </div>

          {/* Col 2 — Basalt Products */}
          <div className="ftr-col">
            <h4 className="ftr-col__heading">
              <span className="ftr-col__num ftr-col__num--azure">01</span>
              <span>Products</span>
            </h4>
            <ul className="ftr-list">
              <li>
                <Link to="/basalt-product-list" className="ftr-list__all">
                  All Basalt Products <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </li>
              {PRODUCT_PROJECTS.map((p) => (
                <li key={p.id}>
                  <Link to={`/project/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Engineering & Docs */}
          <div className="ftr-col">
            <h4 className="ftr-col__heading">
              <span className="ftr-col__num ftr-col__num--crimson">02</span>
              <span>Engineering &amp; Docs</span>
            </h4>
            <ul className="ftr-list">
              {ENGINEERING_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Headquarters & Sales Card */}
          <div className="ftr-col">
            <h4 className="ftr-col__heading">
              <span className="ftr-col__num ftr-col__num--azure">03</span>
              <span>Headquarters &amp; Sales</span>
            </h4>

            <div className="ftr-hq-card">
              <div className="ftr-hq-row">
                <span className="ftr-hq-icon ftr-hq-icon--azure" aria-hidden="true">
                  <MapPin size={14} />
                </span>
                <div className="ftr-hq-copy">
                  <strong>{SITE_INFO.contactPerson}</strong>
                  <span>{SITE_INFO.address}</span>
                </div>
              </div>

              <a href={`tel:${SITE_INFO.phoneFormatted}`} className="ftr-hq-row ftr-hq-row--link">
                <span className="ftr-hq-icon ftr-hq-icon--azure" aria-hidden="true">
                  <Phone size={14} />
                </span>
                <div className="ftr-hq-copy">
                  <span className="ftr-hq-label">Direct Phone</span>
                  <strong>{SITE_INFO.phoneFormatted}</strong>
                </div>
              </a>

              <a href={`mailto:${SITE_INFO.email}`} className="ftr-hq-row ftr-hq-row--link">
                <span className="ftr-hq-icon ftr-hq-icon--crimson" aria-hidden="true">
                  <Mail size={14} />
                </span>
                <div className="ftr-hq-copy">
                  <span className="ftr-hq-label">Sales &amp; Specs</span>
                  <strong>{SITE_INFO.email}</strong>
                </div>
              </a>

              <div className="ftr-hq-row">
                <span className="ftr-hq-icon ftr-hq-icon--azure" aria-hidden="true">
                  <Clock size={14} />
                </span>
                <div className="ftr-hq-copy">
                  <span className="ftr-hq-label">Operating Hours</span>
                  <span>{SITE_INFO.hours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Utility Bar */}
      <div className="ftr-bottom">
        <div className="wrap ftr-bottom__inner">
          <div className="ftr-bottom__copy">
            <span>
              &copy; {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved. Design By StellR IT
            </span>
            <span className="ftr-bottom__sep" aria-hidden="true" />
            <span className="ftr-bottom__loc">Nashville, Tennessee</span>
          </div>

          <nav className="ftr-bottom__links" aria-label="Footer utility and legal links">
            {/* <Link to="/my-account">Client Portal</Link>/ */}
            <Link to="/search">Site Search</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
