import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Feather,
  Flame,
  Shield,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react'

const ADVANTAGE_ITEMS = [
  {
    index: '01',
    accent: 'crimson' as const,
    icon: Shield,
    stat: '2–3×',
    statLabel: 'Tensile vs. Steel',
    title: '2–3× Stronger Than Steel',
    desc: 'Higher tensile strength than both fiberglass and steel rebar, with an 18% better elastic modulus and superior impact resistance without shattering like carbon fiber.',
    proof: 'Shatter-resistant · +18% elastic modulus',
  },
  {
    index: '02',
    accent: 'azure' as const,
    icon: Feather,
    stat: '650 ft',
    statLabel: '1-Worker Coil',
    title: 'Ultra-Lightweight Handling',
    desc: 'Many times lighter than steel. One worker can lift a 650-foot coil without cranes or forklifts, cutting labor fatigue and transport costs dramatically.',
    proof: 'Zero cranes or forklifts on-site',
  },
  {
    index: '03',
    accent: 'azure' as const,
    icon: Zap,
    stat: '10×',
    statLabel: 'Better Insulator',
    title: '10× Better Electrical Insulator',
    desc: 'Completely non-conductive and non-magnetic — ten times better as an electrical insulator than fiberglass, ideal for substations, hospitals, and precision structures.',
    proof: 'Non-magnetic · MRI & substation safe',
  },
  {
    index: '04',
    accent: 'crimson' as const,
    icon: Flame,
    stat: 'Alkali',
    statLabel: 'Acid & Salt Shield',
    title: 'Chemical, Acid & Alkali Resistance',
    desc: 'Highly resistant to aggressive liquids, salts, acids, and concrete alkalis. Immune to nuclear radiation, biologic, microbial, and fungal growth.',
    proof: 'Radiation, microbial & fungal immune',
  },
  {
    index: '05',
    accent: 'azure' as const,
    icon: Sun,
    stat: '0%',
    statLabel: 'Rust & UV Decay',
    title: 'UV Immune & Zero Corrosion',
    desc: 'Naturally UV immune and impervious to rust. Eliminates concrete spalling in harsh marine environments, seawalls, road bridges, and pervious concrete.',
    proof: 'Zero spalling in marine & bridge pours',
  },
  {
    index: '06',
    accent: 'crimson' as const,
    icon: Sparkles,
    stat: '100%',
    statLabel: 'Natural Mineral',
    title: 'Safe, Inert & Economical',
    desc: 'Continuous volcanic basalt fibers are 100% natural, non-respirable, non-carcinogenic, and longer-lasting — delivering lower lifecycle cost than steel.',
    proof: 'Non-respirable · Lower lifecycle cost',
  },
]

const HEADER_SPECS = [
  { value: '3/4″', accent: 'azure' as const, label: 'ACI 440-6 Cover' },
  { value: '1:1', accent: 'crimson' as const, label: 'Thermal Match' },
  { value: '+18%', accent: 'azure' as const, label: 'Elastic Modulus' },
]

export function EngineeringAdvantages() {
  return (
    <section className="adv-section" aria-labelledby="engineering-advantages-heading">
      <div className="adv-section__grid-bg" aria-hidden="true" />
      <div className="wrap adv-section__wrap">
        {/* Top Architectural Split Header */}
        <div className="adv-head">
          <div className="adv-head__left">
            <div className="adv-kicker">
              <span className="adv-kicker__dot" aria-hidden="true" />
              <span>Engineering Advantages</span>
              <span className="adv-kicker__sep" aria-hidden="true" />
              <span className="adv-kicker__code">ACI 440-6 Spec</span>
            </div>

            <h2 id="engineering-advantages-heading" className="adv-title">
              Top Reasons to Choose{' '}
              <span className="adv-title__accent">Basalt Rebar.</span>
            </h2>

            <p className="adv-lead">
              Basalt rebar has the same thermal coefficient expansion as concrete — allowing
              thinner, lighter panels and decks while reducing concrete cover to just 3/4&Prime;
              under ACI 440-6. Smaller rods unlock tighter structural spacing and cut easily to
              length with standard tools.
            </p>
          </div>

          {/* Right Obsidian Structural Spec Highlight Card */}
          <aside className="adv-spec-card" aria-label="ACI 440-6 Structural Highlights">
            <div className="adv-spec-card__head">
              <span className="adv-spec-card__tag">CONCRETE COMPATIBILITY SPEC</span>
              <span className="adv-spec-card__live">ACI 440-6</span>
            </div>

            <div className="adv-spec-card__metrics">
              {HEADER_SPECS.map((s) => (
                <div key={s.label} className="adv-spec-card__metric">
                  <strong className={`adv-spec-card__val adv-spec-card__val--${s.accent}`}>
                    {s.value}
                  </strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="adv-spec-card__foot">
              <CheckCircle2 size={14} color="#26a7ff" aria-hidden="true" />
              <span>Tighter structural spacing &middot; Cuts cleanly with standard job-site tools</span>
            </div>
          </aside>
        </div>

        {/* 6-Card Architectural Engineering Bento Matrix */}
        <div className="adv-grid">
          {ADVANTAGE_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.index} className={`adv-card adv-card--${item.accent}`}>
                <div className="adv-card__top">
                  <div className={`adv-card__icon adv-card__icon--${item.accent}`} aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </div>

                  <div className="adv-card__kpi">
                    <span className="adv-card__index">{item.index}</span>
                    <div className={`adv-card__stat adv-card__stat--${item.accent}`}>
                      <strong>{item.stat}</strong>
                      <span>{item.statLabel}</span>
                    </div>
                  </div>
                </div>

                <h3 className="adv-card__title">{item.title}</h3>
                <p className="adv-card__desc">{item.desc}</p>

                <div className="adv-card__proof">
                  <span className={`adv-card__proof-dot adv-card__proof-dot--${item.accent}`} aria-hidden="true" />
                  <span>{item.proof}</span>
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Technical Action Bar */}
        <div className="adv-bar">
          <p className="adv-bar__text">
            <strong>Specifying for civil, marine, or precast concrete?</strong> Access full ASTM
            D7957 mechanical tables and ACI 440 design references.
          </p>
          <div className="adv-bar__links">
            <Link to="/technical-info" className="adv-bar__link">
              Technical Library <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/basalt-rebar-aci-codes" className="adv-bar__link adv-bar__link--azure">
              ACI Codes &amp; Standards <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
