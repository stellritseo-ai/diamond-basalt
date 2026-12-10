import { Globe, MapPin, Truck } from 'lucide-react'
import { DiviMap } from '../components/DiviMap'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import { buildBreadcrumbSchema, buildWebPageSchema } from '../data/seoData'

const CLIENT_TITLE =
  'Basalt Rebar Distribution Network — USA, Puerto Rico, Costa Rica & South America | Diamond Basalt'
const CLIENT_DESC =
  'Factory-direct basalt rebar and composite distribution from our Nashville, TN home base across the United States, Puerto Rico, Costa Rica, and South American distributor partners.'
const CLIENT_KEYWORDS = [
  'basalt rebar distributors Americas',
  'Nashville TN basalt rebar warehouse',
  'Puerto Rico basalt rebar distributor',
  'Costa Rica BFRP rebar supply',
  'South America basalt rebar distributors',
  '4x truckload capacity basalt rebar freight',
]

const CLIENT_PINS = [
  {
    title: 'Customers',
    lat: -8.783195,
    lng: -55.491477,
    popupHtml: '<strong>SOUTH AMERICAN DISTRIBUTORS</strong>',
  },
  {
    title: 'HOME BASE',
    lat: 36.162664,
    lng: -86.781602,
    popupHtml: '<strong>Nashville, TN, USA — HOME</strong>',
  },
]

export function ClientListPage() {
  return (
    <article>
      <SeoHead
        title={CLIENT_TITLE}
        description={CLIENT_DESC}
        path="/client-list"
        keywords={CLIENT_KEYWORDS}
        jsonLd={[
          buildWebPageSchema({
            name: CLIENT_TITLE,
            description: CLIENT_DESC,
            path: '/client-list',
          }),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Distribution & Client List', path: '/client-list' },
          ]),
        ]}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Distribution & Clients' }]}
        eyebrow="Americas Supply Network"
        eyebrowSub="4× Truckload Density"
        title="Distribution &"
        titleAccent="Client Footprint"
        subtitle="From our Nashville, Tennessee home base to frequent shipments across Puerto Rico, Costa Rica, and South American distributors."
        stats={[
          { label: 'Nashville, TN Home Base', tone: 'crimson' },
          { label: 'Puerto Rico & Costa Rica', tone: 'azure' },
          { label: 'South American Distributors', tone: 'azure' },
        ]}
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap ip-band__wrap">
          <div className="bento-grid" style={{ marginBottom: 40 }}>
            <div className="bento-card">
              <div className="bento-card__icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <h3>North America Home Base</h3>
              <p>
                Headquartered in <strong>Nashville, TN</strong> (98 Vaden Drive) supporting
                nationwide commercial, residential, and DOT concrete reinforcement projects.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-card__icon" aria-hidden="true">
                <Truck size={20} />
              </div>
              <h3>Caribbean &amp; Central America</h3>
              <p>
                Frequent distribution corridors serving coastal and marine projects in{' '}
                <strong>Puerto Rico</strong> and <strong>Costa Rica</strong> where zero-rust basalt
                outperforms steel.
              </p>
            </div>
            <div className="bento-card">
              <div className="bento-card__icon" aria-hidden="true">
                <Globe size={20} />
              </div>
              <h3>South American Distributors</h3>
              <p>
                Partnering with regional <strong>South American distributors</strong> delivering
                coiled basalt rebar, meshes, chopped fiber, and industrial fabrics.
              </p>
            </div>
          </div>

          <div className="ip-card">
            <DiviMap
              centerLat={11.524429}
              centerLng={-79.395871}
              zoom={3}
              pins={CLIENT_PINS}
              ariaLabel="Diamond Basalt Rebar Distribution and Client Map"
            />
          </div>
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
