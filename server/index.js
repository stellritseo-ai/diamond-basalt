import 'dotenv/config'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { extractClientIp, renderBlockedHtml, resolveGeo } from './geo.js'
import { sendFormEmail } from './mailer.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DIST_DIR = path.resolve(__dirname, '../dist')
const PORT = Number(process.env.PORT || 3001)

const app = express()
app.set('trust proxy', true)
app.use(express.json({ limit: '64kb' }))

// Simple per-IP rate limiter for form submissions (10 requests per 15 minutes)
const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX = 10
const rateBuckets = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  const entry = rateBuckets.get(ip)
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > RATE_MAX
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

// Geo-check endpoint (always responds so frontend GeoGuard can render block state)
app.get('/api/geo', (req, res) => {
  const geo = resolveGeo(req)
  res.setHeader('Cache-Control', 'no-store')
  res.json({
    allowed: geo.allowed,
    country: geo.country,
    allowedCountries: geo.allowedCountries,
    source: geo.source,
  })
})

// Unified Zoho SMTP form delivery endpoint (geo-restricted to US & NP)
app.post('/api/submit-form', async (req, res) => {
  const geo = resolveGeo(req)
  if (!geo.allowed) {
    return res.status(403).json({
      ok: false,
      error: 'Access is restricted to the United States and Nepal.',
      country: geo.country,
    })
  }

  const clientIp = extractClientIp(req)
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many submissions. Please wait a few minutes or call +1-615-568-3154.',
    })
  }

  const payload = req.body || {}

  // Honeypot anti-spam trap (silently accept if a bot fills the hidden field)
  if (payload.website && String(payload.website).trim() !== '') {
    return res.json({ ok: true, filtered: true })
  }

  try {
    const result = await sendFormEmail(payload, {
      country: geo.country || 'Unknown',
      ip: clientIp,
    })
    return res.json({ ok: true, messageId: result.messageId })
  } catch (err) {
    console.error('[submit-form] Email delivery error:', err?.message || err)
    const status = /required|valid email/i.test(err?.message || '') ? 400 : 500
    return res.status(status).json({
      ok: false,
      error:
        status === 400
          ? err.message
          : 'Unable to send your message right now. Please try again or call +1-615-568-3154.',
    })
  }
})

// Serve built SPA in production with strict server-side US & NP geo-blocking
if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use((req, res, next) => {
    const geo = resolveGeo(req)
    if (!geo.allowed) {
      res.status(403).setHeader('Cache-Control', 'no-store')
      if (req.path.startsWith('/api/')) {
        return res.json({
          ok: false,
          error: 'Access is restricted to the United States and Nepal.',
          country: geo.country,
        })
      }
      return res.type('html').send(renderBlockedHtml(geo.country))
    }
    return next()
  })

  app.use(express.static(DIST_DIR))

  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'))
  })
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[diamond-basalt-server] Listening on http://127.0.0.1:${PORT}`)
  console.log(`[diamond-basalt-server] Allowed countries: ${process.env.ALLOWED_COUNTRIES || 'US,NP'}`)
})
