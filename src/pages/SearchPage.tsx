import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { QuoteCtaSection } from '../components/QuoteCtaSection'
import { SeoHead } from '../components/SeoHead'
import { SEARCHABLE_PAGES, SITE_INFO } from '../data/siteData'

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''
  const [input, setInput] = useState(initialQuery)

  useEffect(() => {
    setInput(initialQuery)
  }, [initialQuery])

  const query = initialQuery.trim().toLowerCase()
  const results = query
    ? SEARCHABLE_PAGES.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt.toLowerCase().includes(query) ||
          p.path.toLowerCase().includes(query)
      )
    : SEARCHABLE_PAGES

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams(input.trim() ? { q: input.trim() } : {})
  }

  return (
    <article>
      <SeoHead
        title={
          initialQuery
            ? `Search: ${initialQuery} | ${SITE_INFO.name}`
            : `Search Catalog & Engineering Docs | ${SITE_INFO.name}`
        }
        description="Search Diamond Basalt Rebar products, SKUs, ACI 440 building codes, ASTM D7957 specs, FAQs, and distribution coverage."
        path="/search"
        noindex
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Site Search' }]}
        eyebrow="Site Index"
        eyebrowSub={`${results.length} ${results.length === 1 ? 'Match' : 'Matches'}`}
        title={initialQuery ? 'Search Results for' : 'Search'}
        titleAccent={initialQuery ? `“${initialQuery}”` : 'Diamond Basalt'}
        subtitle="Find basalt rebar specifications, SKU tables, ACI 440 building codes, technical documentation, FAQs, and distribution coverage."
      />

      <section className="ip-band">
        <div className="ip-band__grid-bg" aria-hidden="true" />
        <div className="wrap wrap--narrow ip-band__wrap">
          <form onSubmit={handleSubmit} role="search" className="ip-search-bar">
            <label htmlFor="page-search-input" className="visually-hidden">
              Search site
            </label>
            <div className="ip-search-bar__input-wrap">
              <Search size={18} color="#0284c7" aria-hidden="true" />
              <input
                id="page-search-input"
                type="search"
                placeholder="Search products, ACI codes, rebar, chopped fiber, meshes..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn--primary">
              Search
            </button>
          </form>

          {results.length === 0 ? (
            <div className="ip-card">
              <div className="ip-card__body">
                <h2 style={{ fontSize: 22, marginBottom: 8 }}>No matches found</h2>
                <p style={{ color: '#475569', margin: 0 }}>
                  No pages matched &ldquo;{initialQuery}&rdquo;. Try searching for rebar, fiber,
                  mesh, fabric, or ACI codes.
                </p>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {results.map((item) => (
                <Link key={item.path} to={item.path} className="ip-search-result">
                  <div className="ip-search-result__head">
                    <h3 style={{ fontSize: 17.5, margin: 0 }}>{item.title}</h3>
                    <span className="ip-search-result__cat">{item.path}</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>{item.excerpt}</p>
                    <ArrowRight
                      size={16}
                      color="#0284c7"
                      style={{ flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <QuoteCtaSection />
    </article>
  )
}
