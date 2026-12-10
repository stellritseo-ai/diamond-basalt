import geoip from 'geoip-lite'

const HEADER_CANDIDATES = [
  'cf-ipcountry',
  'x-vercel-ip-country',
  'cloudfront-viewer-country',
  'fly-client-country',
  'x-country-code',
  'x-geo-country',
]

export function getAllowedCountries() {
  const raw = process.env.ALLOWED_COUNTRIES || 'US,NP'
  return raw
    .split(',')
    .map((code) => code.trim().toUpperCase())
    .filter((code) => /^[A-Z]{2}$/.test(code))
}

export function extractClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  const rawIp =
    (typeof forwarded === 'string' && forwarded.split(',')[0].trim()) ||
    (Array.isArray(forwarded) && forwarded[0]) ||
    req.headers?.['cf-connecting-ip'] ||
    req.headers?.['x-real-ip'] ||
    req.ip ||
    req.socket?.remoteAddress ||
    ''

  return String(rawIp).replace(/^::ffff:/, '').trim()
}

export function isLocalOrPrivateIp(ip) {
  if (!ip) return true
  if (ip === '127.0.0.1' || ip === '::1' || ip === 'localhost') return true
  if (ip.startsWith('10.') || ip.startsWith('192.168.')) return true
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)) return true
  if (ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) return true
  return false
}

export function resolveGeo(req) {
  const allowedCountries = getAllowedCountries()
  const allowedSet = new Set(allowedCountries)
  const ip = extractClientIp(req)
  const isLocal = isLocalOrPrivateIp(ip)
  const allowLocalhost = (process.env.ALLOW_LOCALHOST ?? 'true').toLowerCase() !== 'false'

  // Local-only test override (never honored for non-localhost public traffic)
  if (isLocal && allowLocalhost) {
    const testHeader = req.headers?.['x-geo-test']
    const testQuery = req.query?.geo_test
    const override = String(testHeader || testQuery || '')
      .trim()
      .toUpperCase()
    if (/^[A-Z]{2}$/.test(override)) {
      return {
        allowed: allowedSet.has(override),
        country: override,
        ip,
        source: 'local-test',
        allowedCountries,
      }
    }
  }

  // 1. Check trusted CDN / edge country headers (Cloudflare, Vercel, CloudFront, Fly.io)
  for (const header of HEADER_CANDIDATES) {
    const val = req.headers?.[header]
    if (typeof val === 'string') {
      const code = val.trim().toUpperCase()
      if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'T1') {
        return {
          allowed: allowedSet.has(code),
          country: code,
          ip,
          source: header,
          allowedCountries,
        }
      }
    }
  }

  // 2. Allow localhost during local development when no override is passed
  if (isLocal && allowLocalhost) {
    return {
      allowed: true,
      country: 'US',
      ip,
      source: 'localhost',
      allowedCountries,
    }
  }

  // 3. Offline GeoIP lookup via geoip-lite
  const lookup = ip ? geoip.lookup(ip) : null
  const country = lookup?.country ? lookup.country.toUpperCase() : null

  return {
    allowed: Boolean(country && allowedSet.has(country)),
    country,
    ip,
    source: country ? 'geoip-lite' : 'unknown',
    allowedCountries,
  }
}

export function renderBlockedHtml(country) {
  const safeCode = country && /^[A-Z]{2}$/.test(country) ? country : 'UNAVAILABLE'
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Access Restricted | Diamond Basalt Rebar</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif;
      background: radial-gradient(circle at 20% 20%, rgba(38,167,255,0.16), transparent 45%),
                  radial-gradient(circle at 80% 80%, rgba(225,29,72,0.14), transparent 45%),
                  #070a10;
      color: #f8fafc;
    }
    .card {
      max-width: 520px;
      width: 100%;
      background: rgba(15, 23, 42, 0.88);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 18px;
      padding: 40px 34px;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(225, 29, 72, 0.14);
      border: 1px solid rgba(225, 29, 72, 0.35);
      color: #fda4af;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 20px;
    }
    h1 {
      font-size: 28px;
      line-height: 1.2;
      margin-bottom: 14px;
      letter-spacing: -0.02em;
    }
    p {
      color: #cbd5e1;
      font-size: 15px;
      line-height: 1.65;
      margin-bottom: 16px;
    }
    .meta {
      margin-top: 22px;
      padding-top: 18px;
      border-top: 1px solid rgba(148, 163, 184, 0.16);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      color: #94a3b8;
    }
    .meta strong { color: #38bdf8; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">HTTP 403 &middot; Geo-Restricted</div>
    <h1>Access Restricted in Your Region</h1>
    <p>
      <strong>Diamond Basalt Rebar</strong> is currently accessible only to visitors located in the
      <strong>United States</strong> and <strong>Nepal</strong>.
    </p>
    <p>
      If you are using a VPN or proxy outside these regions, please disconnect and reload this page.
    </p>
    <div class="meta">
      DETECTED REGION: <strong>${safeCode}</strong> &nbsp;|&nbsp; ALLOWED: <strong>US, NP</strong>
    </div>
  </main>
</body>
</html>`
}
