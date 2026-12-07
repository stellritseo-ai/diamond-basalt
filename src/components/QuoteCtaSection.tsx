import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { SITE_INFO } from '../data/siteData'

const REGIONS = ['USA', 'Puerto Rico', 'Costa Rica', 'South America']

export function QuoteCtaSection() {
  return (
    <section className="qcta-section" aria-labelledby="quote-cta-heading">
      <div className="qcta-card">
        {/* Subtle Sparkling Diamond Bookend Backdrop + Grid + Scrim */}
        <img
          src="/uploads/hero-diamonds.jpg"
          alt=""
          className="qcta-card__photo"
          loading="lazy"
        />
        <div className="qcta-card__grid-lines" aria-hidden="true" />
        <div className="qcta-card__scrim" aria-hidden="true" />

        <div className="wrap">
          <div className="qcta-grid">
            {/* LEFT COLUMN — Conversion Manifesto & Corridor */}
            <div className="qcta-left">
              <div className="qcta-kicker">
                <span className="qcta-kicker__dot" aria-hidden="true" />
                <span>Direct Factory Supply</span>
                <span className="qcta-kicker__sep" aria-hidden="true" />
                <span className="qcta-kicker__loc">Nashville, TN</span>
              </div>

              <h2 id="quote-cta-heading" className="qcta-title">
                Ready to Specify <span className="qcta-title__accent">Diamond Basalt</span>
                <br />
                on Your Next Project?
              </h2>

              <p className="qcta-lead">
                Speak directly with <strong>{SITE_INFO.contactPerson}</strong> for engineering
                specifications, custom coil orders, and freight delivery across the USA, Puerto
                Rico, Costa Rica, and South America.
              </p>

              <div className="qcta-actions">
                <Link to="/contact" className="qcta-btn-primary">
                  <span>Request A Quote</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a href={`tel:${SITE_INFO.phoneFormatted}`} className="qcta-btn-secondary">
                  <Phone size={16} color="#26a7ff" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </div>

              <div className="qcta-corridor" aria-label="Active freight distribution regions">
                <span className="qcta-corridor__label">
                  <Globe size={13} color="#26a7ff" aria-hidden="true" />
                  Freight Corridor:
                </span>
                <div className="qcta-corridor__chips">
                  {REGIONS.map((region) => (
                    <span key={region} className="qcta-corridor__chip">
                      {region}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN — Frosted Obsidian Direct Specification Desk Card */}
            <aside className="qcta-desk" aria-label="Direct Engineering Sales Contact">
              <div className="qcta-desk__head">
                <div>
                  <span className="qcta-desk__tag">DIRECT SPECIFICATION DESK</span>
                  <h3 className="qcta-desk__name">{SITE_INFO.contactPerson}</h3>
                </div>
                <span className="qcta-desk__live">
                  <span className="qcta-desk__live-dot" aria-hidden="true" />
                  DIRECT LINE
                </span>
              </div>

              <div className="qcta-desk__rows">
                <a href={`tel:${SITE_INFO.phoneFormatted}`} className="qcta-desk__row">
                  <span className="qcta-desk__icon qcta-desk__icon--azure" aria-hidden="true">
                    <Phone size={15} />
                  </span>
                  <span className="qcta-desk__row-copy">
                    <span className="qcta-desk__row-label">Phone &amp; Freight Dispatch</span>
                    <strong>{SITE_INFO.phoneFormatted}</strong>
                  </span>
                  <ArrowRight size={14} className="qcta-desk__row-arrow" aria-hidden="true" />
                </a>

                <a href={`mailto:${SITE_INFO.email}`} className="qcta-desk__row">
                  <span className="qcta-desk__icon qcta-desk__icon--crimson" aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <span className="qcta-desk__row-copy">
                    <span className="qcta-desk__row-label">Specs &amp; Quote Requests</span>
                    <strong>{SITE_INFO.email}</strong>
                  </span>
                  <ArrowRight size={14} className="qcta-desk__row-arrow" aria-hidden="true" />
                </a>

                <div className="qcta-desk__row qcta-desk__row--static">
                  <span className="qcta-desk__icon qcta-desk__icon--azure" aria-hidden="true">
                    <MapPin size={15} />
                  </span>
                  <span className="qcta-desk__row-copy">
                    <span className="qcta-desk__row-label">Headquarters &amp; Warehouse</span>
                    <strong>{SITE_INFO.address}</strong>
                  </span>
                </div>
              </div>

              <div className="qcta-desk__foot">
                <span className="qcta-desk__hours">
                  <Clock size={12} color="#26a7ff" aria-hidden="true" />
                  {SITE_INFO.hours}
                </span>
                <span className="qcta-desk__spec">ISO 9001 &middot; ASTM D7957</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
