import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, FileCheck2, Layers, ShieldCheck } from 'lucide-react'

const STANDARDS = [
  {
    code: 'ASTM D7957',
    desc: 'Solid Round FRP Rebar',
    icon: Award,
    accent: 'azure' as const,
  },
  {
    code: 'CSA S807',
    desc: 'Canadian FRP Standard',
    icon: Layers,
    accent: 'crimson' as const,
  },
  {
    code: 'FDOT 932-3',
    desc: 'Florida DOT Approved',
    icon: ShieldCheck,
    accent: 'azure' as const,
  },
]

const LAB_METRICS = [
  {
    value: '2.5×',
    label: 'Steel Tensile Strength',
    note: 'ASTM D7957 tested',
    accent: 'crimson' as const,
  },
  {
    value: '~4×',
    label: 'Legal Truckload Volume',
    note: 'vs. conventional steel',
    accent: 'azure' as const,
  },
  {
    value: '100%',
    label: 'Acid & Alkali Immune',
    note: 'Non-conductive BFRP',
    accent: 'azure' as const,
  },
  {
    value: 'Top Tier',
    label: 'BFRP Field Standing',
    note: 'Sherbrooke Lab verdict',
    accent: 'crimson' as const,
  },
]

export function LabVerification() {
  return (
    <section className="lab-section" aria-labelledby="lab-verification-heading">
      <div className="lab-section__grid-bg" aria-hidden="true" />
      <div className="wrap lab-section__wrap">
        {/* Full-Width Single-Line Architectural Header */}
        <div className="lab-head">
          <div className="lab-kicker">
            <span className="lab-kicker__dot" aria-hidden="true" />
            <span>Independent Lab Verification</span>
            <span className="lab-kicker__sep" aria-hidden="true" />
            <span className="lab-kicker__sub">Quebec Civil Lab</span>
          </div>

          <h2 id="lab-verification-heading" className="lab-title">
            ASTM D7957 &amp; University of{' '}
            <span className="lab-title__accent">Sherbrooke Validated.</span>
          </h2>
        </div>

        <div className="lab-grid">
          {/* LEFT COLUMN — Independent Certification Narrative & Standards */}
          <div className="lab-left">
            {/* 3 Precision Standards Credential Cards */}
            <div className="lab-standards" aria-label="Validated engineering standards">
              {STANDARDS.map((std) => {
                const Icon = std.icon
                return (
                  <div key={std.code} className={`lab-std lab-std--${std.accent}`}>
                    <span className={`lab-std__icon lab-std__icon--${std.accent}`} aria-hidden="true">
                      <Icon size={15} strokeWidth={2.1} />
                    </span>
                    <div className="lab-std__copy">
                      <strong>{std.code}</strong>
                      <span>{std.desc}</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="lab-prose">
              Basanite Industries reports successful completion of testing to prove the concrete
              reinforcing potential of <strong>BasaFlex</strong>, a family of basalt fiber
              reinforced plastic bar products offering practitioners a lightweight, corrosion
              resistant alternative to conventional steel reinforcement.
            </p>

            {/* Highlighted Sherbrooke Lab Finding Pull-Quote */}
            <blockquote className="lab-quote">
              <p>
                Tests per ASTM D7957, Standard Specification for Solid Round Glass Fiber Reinforced
                Polymer Bars for Concrete Reinforcement, plus CSA S807 and FDOT 932-3, were
                performed in Quebec at the{' '}
                <strong>University of Sherbrooke Department of Civil Engineering</strong> materials
                and structures laboratories. Results demonstrate that a) BasaFlex tensile strength
                is <strong>2.5 times greater than steel</strong>, and b) its overall mechanical and
                performance attributes <strong>“place it at the top of the BFRP rebar field.”</strong>
              </p>
            </blockquote>

            <p className="lab-prose">
              Along with strength and corrosion-proof properties, Basanite officials cite their
              product’s resistance to acids and alkali exposure, non-conductive behavior, and
              transportation economy. The latter reflects a weight profile whereby a legal truckload
              can encompass nearly four times the amount of BasaFlex versus conventional steel
              rebar.
            </p>

            <div className="lab-actions">
              <Link to="/basalt-rebar-aci-codes" className="btn btn--primary">
                Explore ACI Codes &amp; ASTM Standards <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--outline">
                Request Lab Spec Sheet
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN — Architectural BasaFlex Specimen & Lab Certificate Card */}
          <aside className="lab-specimen" aria-label="BasaFlex BFRP Laboratory Specimen Summary">
            <div className="lab-specimen__head">
              <div className="lab-specimen__head-left">
                <FileCheck2 size={15} color="#0284c7" aria-hidden="true" />
                <span className="lab-specimen__code">SPECIMEN REPORT &middot; BASAFLEX BFRP</span>
              </div>
              <span className="lab-specimen__status">
                <span className="lab-specimen__status-dot" aria-hidden="true" />
                VERIFIED
              </span>
            </div>

            <div className="lab-specimen__media">
              <img
                src="/uploads/2022/06/Basaflex_i.jpg"
                alt="BasaFlex Basalt Fiber Reinforced Polymer Rebar helical bars"
                loading="lazy"
              />
              <div className="lab-specimen__caption">
                <CheckCircle2 size={13} color="#26a7ff" aria-hidden="true" />
                <span>Helical BasaFlex BFRP Bar Profile &middot; Solid Round Polymer Matrix</span>
              </div>
            </div>

            <div className="lab-specimen__metrics">
              {LAB_METRICS.map((m) => (
                <div key={m.label} className="lab-specimen__metric">
                  <strong className={`lab-specimen__val lab-specimen__val--${m.accent}`}>
                    {m.value}
                  </strong>
                  <span className="lab-specimen__label">{m.label}</span>
                  <span className="lab-specimen__note">{m.note}</span>
                </div>
              ))}
            </div>

            <div className="lab-specimen__foot">
              <div className="lab-specimen__lab-info">
                <span className="lab-specimen__lab-tag">INDEPENDENT TESTING FACILITY</span>
                <strong>University of Sherbrooke, Quebec</strong>
                <span>Dept. of Civil Engineering &middot; Materials &amp; Structures Labs</span>
              </div>
              <div className="lab-specimen__seals" aria-label="Passed standards codes">
                <span>D7957</span>
                <span>S807</span>
                <span>932-3</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
