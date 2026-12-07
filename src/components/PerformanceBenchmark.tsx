import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Leaf,
  Minus,
  ShieldCheck,
  TrendingUp,
  Truck,
  XCircle,
  Zap,
} from 'lucide-react'

type FocusMode = 'all' | 'steel' | 'fiberglass'

interface BenchmarkRow {
  index: string
  icon: typeof TrendingUp
  metric: string
  basalt: string
  basaltTag: string
  steel: string
  steelStatus: 'fail' | 'neutral'
  fiberglass: string
  fiberglassStatus: 'warn' | 'neutral'
}

const BENCHMARK_ROWS: BenchmarkRow[] = [
  {
    index: '01',
    icon: TrendingUp,
    metric: 'Tensile Strength',
    basalt: '2.5× stronger than steel',
    basaltTag: '2.5×',
    steel: 'Baseline (Grade 60)',
    steelStatus: 'neutral',
    fiberglass: '1.5×–2× steel',
    fiberglassStatus: 'neutral',
  },
  {
    index: '02',
    icon: ShieldCheck,
    metric: 'Corrosion & Rust',
    basalt: '100% Immune (Zero Spalling)',
    basaltTag: '0% Rust',
    steel: 'Corrodes & expands in concrete',
    steelStatus: 'fail',
    fiberglass: 'Susceptible to concrete alkali',
    fiberglassStatus: 'warn',
  },
  {
    index: '03',
    icon: Truck,
    metric: 'Weight & Shipping',
    basalt: 'Nearly 4× more per truckload',
    basaltTag: '4× Load',
    steel: 'Heavy (41 lbs / 40ft #5)',
    steelStatus: 'fail',
    fiberglass: 'Lightweight',
    fiberglassStatus: 'neutral',
  },
  {
    index: '04',
    icon: Flame,
    metric: 'Thermal Expansion',
    basalt: 'Matches concrete coefficient',
    basaltTag: '1:1 Match',
    steel: 'Mismatched — induces cracks',
    steelStatus: 'fail',
    fiberglass: 'Requires coating / adjustments',
    fiberglassStatus: 'warn',
  },
  {
    index: '05',
    icon: Zap,
    metric: 'Electrical Conductivity',
    basalt: 'Non-conductive (10× better insulator)',
    basaltTag: '10×',
    steel: 'Highly conductive',
    steelStatus: 'fail',
    fiberglass: 'Low conductivity',
    fiberglassStatus: 'neutral',
  },
  {
    index: '06',
    icon: Activity,
    metric: 'Elastic Modulus & Impact',
    basalt: '18% better modulus, shatter-resistant',
    basaltTag: '+18%',
    steel: 'Stays permanently bent',
    steelStatus: 'fail',
    fiberglass: 'Lower modulus than basalt',
    fiberglassStatus: 'warn',
  },
  {
    index: '07',
    icon: Leaf,
    metric: 'Health & Environment',
    basalt: '100% natural, non-respirable, inert',
    basaltTag: '100% Inert',
    steel: 'High CO₂ production footprint',
    steelStatus: 'fail',
    fiberglass: 'Synthetic glass fibers',
    fiberglassStatus: 'warn',
  },
]

export function PerformanceBenchmark() {
  const [focus, setFocus] = useState<FocusMode>('all')

  return (
    <section className="bench-section" aria-labelledby="performance-benchmark-heading">
      <div className="bench-section__grid-bg" aria-hidden="true" />
      <div className="wrap bench-section__wrap">
        {/* Precision Centered Header */}
        <div className="bench-head">
          <div className="bench-kicker">
            <span className="bench-kicker__dot" aria-hidden="true" />
            <span>Performance Benchmark</span>
            <span className="bench-kicker__sep" aria-hidden="true" />
            <span className="bench-kicker__code">ASTM D7957 &middot; ACI 440</span>
          </div>

          <h2 id="performance-benchmark-heading" className="bench-title">
            <span className="bench-title__accent">Basalt Rebar</span> vs. Steel &amp; Fiberglass
          </h2>

          <p className="bench-lead">
            Direct structural comparison based on ASTM D7957, ACI 440, and independent civil
            engineering laboratory testing.
          </p>
        </div>

        {/* Architectural Benchmark Matrix Card */}
        <div className="bench-card">
          {/* Card Top Toolbar with Interactive Material Focus */}
          <div className="bench-toolbar">
            <div className="bench-toolbar__left">
              <Award size={15} color="#0284c7" aria-hidden="true" />
              <span className="bench-toolbar__label">
                HEAD-TO-HEAD STRUCTURAL MATRIX &middot; 7 LAB METRICS
              </span>
            </div>

            <div className="bench-toggle" role="group" aria-label="Comparison view filter">
              <button
                type="button"
                className="bench-toggle__btn"
                aria-pressed={focus === 'all'}
                onClick={() => setFocus('all')}
              >
                All Materials
              </button>
              <button
                type="button"
                className="bench-toggle__btn"
                aria-pressed={focus === 'steel'}
                onClick={() => setFocus('steel')}
              >
                vs. Steel
              </button>
              <button
                type="button"
                className="bench-toggle__btn"
                aria-pressed={focus === 'fiberglass'}
                onClick={() => setFocus('fiberglass')}
              >
                vs. Fiberglass
              </button>
            </div>
          </div>

          {/* Responsive Table Scroll Container */}
          <div className="bench-table-scroll">
            <table className={`bench-table bench-table--focus-${focus}`}>
              <thead>
                <tr>
                  <th scope="col" className="bench-col-metric">
                    <span className="bench-th-kicker">SPECIFICATION</span>
                    <span className="bench-th-title">Engineering Property</span>
                  </th>
                  <th scope="col" className="bench-col-basalt">
                    <span className="bench-winner-pill">
                      <span className="bench-winner-pill__dot" aria-hidden="true" />
                      SUPERIOR SPEC &middot; BFRP
                    </span>
                    <span className="bench-th-title bench-th-title--light">
                      Diamond Basalt Rebar
                    </span>
                  </th>
                  <th scope="col" className="bench-col-steel">
                    <span className="bench-th-kicker">GRADE 60 CARBON</span>
                    <span className="bench-th-title">Conventional Steel</span>
                  </th>
                  <th scope="col" className="bench-col-fiberglass">
                    <span className="bench-th-kicker">SYNTHETIC GLASS</span>
                    <span className="bench-th-title">Fiberglass (GFRP)</span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {BENCHMARK_ROWS.map((row) => {
                  const Icon = row.icon
                  return (
                    <tr key={row.metric}>
                      <th scope="row" className="bench-cell-metric">
                        <div className="bench-metric-wrap">
                          <span className="bench-metric-icon" aria-hidden="true">
                            <Icon size={15} strokeWidth={2} />
                          </span>
                          <div className="bench-metric-copy">
                            <span className="bench-metric-num">{row.index}</span>
                            <span className="bench-metric-name">{row.metric}</span>
                          </div>
                        </div>
                      </th>

                      <td className="bench-cell-basalt">
                        <div className="bench-basalt-wrap">
                          <span className="bench-basalt-main">
                            <CheckCircle2
                              size={16}
                              className="bench-icon-win"
                              aria-hidden="true"
                            />
                            <span>{row.basalt}</span>
                          </span>
                          <span className="bench-basalt-tag">{row.basaltTag}</span>
                        </div>
                      </td>

                      <td className="bench-cell-steel">
                        <div className="bench-comp-cell">
                          {row.steelStatus === 'fail' ? (
                            <XCircle size={15} className="bench-icon-fail" aria-hidden="true" />
                          ) : (
                            <Minus size={15} className="bench-icon-neutral" aria-hidden="true" />
                          )}
                          <span>{row.steel}</span>
                        </div>
                      </td>

                      <td className="bench-cell-fiberglass">
                        <div className="bench-comp-cell">
                          {row.fiberglassStatus === 'warn' ? (
                            <AlertCircle
                              size={15}
                              className="bench-icon-warn"
                              aria-hidden="true"
                            />
                          ) : (
                            <Minus size={15} className="bench-icon-neutral" aria-hidden="true" />
                          )}
                          <span>{row.fiberglass}</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Integrated Obsidian Verdict Footer */}
          <div className="bench-verdict">
            <div className="bench-verdict__copy">
              <span className="bench-verdict__badge">7 / 7 LAB ADVANTAGE</span>
              <p>
                Outperforms Grade 60 steel and GFRP fiberglass across tensile strength, corrosion
                immunity, truckload freight density, and total lifecycle cost.
              </p>
            </div>
            <Link to="/contact" className="btn btn--primary btn--sm bench-verdict__cta">
              Request Engineering Quote <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
