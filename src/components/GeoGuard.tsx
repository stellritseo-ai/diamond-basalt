import { useEffect, useState, type ReactNode } from 'react'
import { Globe, ShieldAlert } from 'lucide-react'

const ALLOWED_COUNTRIES = new Set(['US', 'NP'])

interface GeoState {
  status: 'checking' | 'allowed' | 'blocked'
  country: string | null
}

async function detectCountryFromExternalFallback(): Promise<string | null> {
  const providers: Array<() => Promise<string | null>> = [
    async () => {
      const res = await fetch('https://api.country.is/', { cache: 'no-store' })
      if (!res.ok) return null
      const json = (await res.json()) as { country?: string }
      return json.country ? json.country.trim().toUpperCase() : null
    },
    async () => {
      const res = await fetch('https://ipapi.co/country/', { cache: 'no-store' })
      if (!res.ok) return null
      const code = (await res.text()).trim().toUpperCase()
      return /^[A-Z]{2}$/.test(code) ? code : null
    },
  ]

  for (const fn of providers) {
    try {
      const code = await fn()
      if (code && /^[A-Z]{2}$/.test(code)) return code
    } catch {
      // Try next fallback provider
    }
  }
  return null
}

export function GeoGuard({ children }: { children: ReactNode }) {
  const [geo, setGeo] = useState<GeoState>({ status: 'checking', country: null })

  useEffect(() => {
    let cancelled = false

    async function checkAccess() {
      const params = new URLSearchParams(window.location.search)
      const geoTest = params.get('geo_test')
      const apiUrl = geoTest
        ? `/api/geo?geo_test=${encodeURIComponent(geoTest)}`
        : '/api/geo'

      try {
        const res = await fetch(apiUrl, { cache: 'no-store' })
        if (res.ok) {
          const contentType = res.headers.get('content-type') || ''
          if (contentType.includes('application/json')) {
            const data = (await res.json()) as { allowed?: boolean; country?: string | null }
            if (!cancelled) {
              setGeo({
                status: data.allowed ? 'allowed' : 'blocked',
                country: data.country ?? null,
              })
            }
            return
          }
        } else if (res.status === 403) {
          if (!cancelled) setGeo({ status: 'blocked', country: null })
          return
        }
      } catch {
        // Backend API not available on static preview; fall back to client GeoIP lookup
      }

      const fallbackCountry = await detectCountryFromExternalFallback()
      if (!cancelled) {
        if (fallbackCountry && ALLOWED_COUNTRIES.has(fallbackCountry)) {
          setGeo({ status: 'allowed', country: fallbackCountry })
        } else {
          setGeo({ status: 'blocked', country: fallbackCountry })
        }
      }
    }

    checkAccess()
    return () => {
      cancelled = true
    }
  }, [])

  if (geo.status === 'checking') {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#070a10',
          color: '#94a3b8',
          fontFamily: 'var(--font-mono, ui-monospace, monospace)',
          fontSize: 13,
          letterSpacing: '0.08em',
        }}
      >
        VERIFYING REGIONAL ACCESS…
      </div>
    )
  }

  if (geo.status === 'blocked') {
    return (
      <main
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          background:
            'radial-gradient(circle at 20% 20%, rgba(38,167,255,0.16), transparent 45%), radial-gradient(circle at 80% 80%, rgba(225,29,72,0.14), transparent 45%), #070a10',
          color: '#f8fafc',
        }}
      >
        <section
          aria-labelledby="geo-blocked-title"
          style={{
            maxWidth: 520,
            width: '100%',
            background: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid rgba(148, 163, 184, 0.22)',
            borderRadius: 18,
            padding: '40px 32px',
            textAlign: 'center',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(225, 29, 72, 0.14)',
              border: '1px solid rgba(225, 29, 72, 0.36)',
              color: '#fda4af',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 20,
            }}
          >
            <ShieldAlert size={14} aria-hidden="true" />
            <span>HTTP 403 · Geo-Restricted</span>
          </div>

          <h1
            id="geo-blocked-title"
            style={{
              fontSize: 28,
              lineHeight: 1.2,
              margin: '0 0 14px',
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}
          >
            Access Restricted in Your Region
          </h1>

          <p style={{ color: '#cbd5e1', fontSize: 15, lineHeight: 1.65, margin: '0 0 14px' }}>
            <strong style={{ color: '#ffffff' }}>Diamond Basalt Rebar</strong> is only accessible
            to visitors located in the{' '}
            <strong style={{ color: '#38bdf8' }}>United States (US)</strong> and{' '}
            <strong style={{ color: '#38bdf8' }}>Nepal (NP)</strong>.
          </p>

          <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
            If you are using a VPN or proxy routed outside these countries, please disconnect and
            reload the page.
          </p>

          <div
            style={{
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid rgba(148, 163, 184, 0.16)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-mono, ui-monospace, monospace)',
              fontSize: 12,
              color: '#94a3b8',
            }}
          >
            <Globe size={14} color="#38bdf8" aria-hidden="true" />
            <span>
              REGION: <strong style={{ color: '#f8fafc' }}>{geo.country || 'RESTRICTED'}</strong>{' '}
              &nbsp;|&nbsp; ALLOWED: <strong style={{ color: '#38bdf8' }}>US, NP</strong>
            </span>
          </div>
        </section>
      </main>
    )
  }

  return <>{children}</>
}
