import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Film, Flame, Play, ShieldCheck, TrendingUp, Truck } from 'lucide-react'

const TELEMETRY_METRICS = [
  {
    code: '01 / TENSILE',
    value: '2.5',
    unit: '×',
    label: 'Higher Tensile Strength',
    desc: 'Lab-verified stronger than Grade 60 steel rebar of equal diameter',
    icon: TrendingUp,
  },
  {
    code: '02 / LOGISTICS',
    value: '4',
    unit: '×',
    label: 'Truckload Capacity',
    desc: 'Nearly 4× more linear reinforcement per legal freight load vs. steel',
    icon: Truck,
  },
  {
    code: '03 / LONGEVITY',
    value: '0',
    unit: '%',
    label: 'Rust & Corrosion',
    desc: 'Eliminates concrete spalling in marine, bridge, and pervious pours',
    icon: ShieldCheck,
  },
  {
    code: '04 / THERMAL',
    value: '1,450',
    unit: '°C',
    label: 'Volcanic Melt Point',
    desc: 'Continuous operating range from −260°C to +982°C (1,800°F)',
    icon: Flame,
  },
]

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="hero-flagship" aria-label="Diamond Basalt Rebar Overview">
      {/* Layered Sparkling Diamond Backdrop + Architectural Grid + Lighting */}
      <img
        src="/uploads/hero-diamonds.jpg"
        alt=""
        className="hero-flagship__photo"
        width={1024}
        height={682}
        fetchPriority="high"
      />
      <div className="hero-flagship__grid-lines" aria-hidden="true" />
      <div className="hero-flagship__atmosphere" aria-hidden="true" />

      <div className="wrap hero-flagship__body">
        <div className="hero-flagship__columns">
          {/* Left Column — Monumental Value Proposition */}
          <div>
            <div className="hero-badge">
              <span className="hero-badge__dot" aria-hidden="true" />
              <span>Volcanic Basalt &middot; ACI 440 &middot; ASTM D7957</span>
            </div>

            <h1 className="hero-flagship__title">
              The Structural Component{' '}
              <br className="hero-title-mob-br" />
              <span className="hero-flagship__title-accent">of the Future.</span>
            </h1>

            <p className="hero-flagship__lead">
              Engineered from solidified volcanic basalt rock — delivering{' '}
              <strong>2.5&times; the tensile strength of steel</strong> at a fraction of the weight,
              with <strong>zero rust, zero corrosion</strong>, and decades longer service life for
              mission-critical concrete infrastructure.
            </p>

            <div className="hero-flagship__actions">
              <Link to="/contact" className="hero-btn-primary">
                <span>Request Project Quote</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/basalt-product-list" className="hero-btn-secondary">
                <span>Explore 7 Basalt Products</span>
              </Link>
            </div>

            <div className="hero-credentials">
              <span className="hero-credentials__item">
                <CheckCircle2 size={14} color="#26a7ff" aria-hidden="true" /> Sea Walls &amp; Marine
              </span>
              <span className="hero-credentials__item">
                <CheckCircle2 size={14} color="#26a7ff" aria-hidden="true" /> Bridges &amp; DOTs
              </span>
              <span className="hero-credentials__item">
                <CheckCircle2 size={14} color="#26a7ff" aria-hidden="true" /> Geo-Polymer Ready
              </span>
              <span className="hero-credentials__item">
                <ShieldCheck size={14} color="#26a7ff" aria-hidden="true" /> ISO 9001 Approved
              </span>
            </div>
          </div>

          {/* Right Column — Bespoke Click-to-Play Cinema Showcase */}
          <div className="hero-cinema">
            <div className="hero-cinema__stage">
              {isPlaying ? (
                <iframe
                  src="https://www.youtube.com/embed/aPThdkyhbJA?autoplay=1&rel=0"
                  title="Diamond Basalt Rebar — The Structural Component of the Future"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="hero-cinema__poster"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play Diamond Basalt Rebar overview film"
                >
                  <img
                    src="/uploads/2016/06/Basalt-Reinforcing-Bar-Pack2.jpg"
                    alt="Diamond Basalt Rebar structural bars"
                    className="hero-cinema__poster-img"
                    width={2448}
                    height={2448}
                    fetchPriority="high"
                  />
                  <span className="hero-cinema__poster-scrim" aria-hidden="true" />

                  <div className="hero-cinema__hud-top">
                    <span className="hero-cinema__chip">
                      <Film size={12} color="#26a7ff" aria-hidden="true" />
                      Overview Film
                    </span>
                    <span className="hero-cinema__chip">HD 1080P</span>
                  </div>

                  <div className="hero-cinema__play-wrap">
                    <span className="hero-cinema__play-btn" aria-hidden="true">
                      <Play size={26} fill="#ffffff" style={{ marginLeft: 3 }} />
                    </span>
                    <span className="hero-cinema__play-label">Watch Engineering Film</span>
                  </div>

                  <div className="hero-cinema__hud-bottom">
                    <div>
                      <div className="hero-cinema__caption-title">
                        Diamond Basalt Rebar in Concrete
                      </div>
                      <div className="hero-cinema__caption-sub">
                        Strength, handling &amp; corrosion immunity vs. steel
                      </div>
                    </div>
                  </div>
                </button>
              )}
            </div>

            <div className="hero-cinema__footer">
              <span className="hero-cinema__footer-stat">
                <strong>ASTM D7957</strong> Univ. of Sherbrooke Tested
              </span>
              <span className="hero-cinema__footer-stat">
                <strong>4mm – 12mm</strong> 100m Coils In Stock
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Light-Mode Engineering Telemetry Bar */}
      <div className="hero-telemetry" aria-label="Key Performance Metrics">
        <div className="wrap">
          <div className="hero-telemetry__grid">
            {TELEMETRY_METRICS.map((m) => {
              const Icon = m.icon
              return (
                <div key={m.code} className="hero-telemetry__cell">
                  <div className="hero-telemetry__top">
                    <span className="hero-telemetry__code">{m.code}</span>
                    <span className="hero-telemetry__icon" aria-hidden="true">
                      <Icon size={14} strokeWidth={2} />
                    </span>
                  </div>
                  <div className="hero-telemetry__value">
                    {m.value}
                    <em>{m.unit}</em>
                  </div>
                  <div className="hero-telemetry__rule" aria-hidden="true" />
                  <div className="hero-telemetry__label">{m.label}</div>
                  <p className="hero-telemetry__desc">{m.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
