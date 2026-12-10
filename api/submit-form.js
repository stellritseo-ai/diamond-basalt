import { extractClientIp, resolveGeo } from '../server/geo.js'
import { sendFormEmail } from '../server/mailer.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' })
  }

  const geo = resolveGeo(req)
  if (!geo.allowed) {
    return res.status(403).json({
      ok: false,
      error: 'Access is restricted to the United States and Nepal.',
      country: geo.country,
    })
  }

  const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  if (payload.website && String(payload.website).trim() !== '') {
    return res.status(200).json({ ok: true, filtered: true })
  }

  try {
    const result = await sendFormEmail(payload, {
      country: geo.country || 'Unknown',
      ip: extractClientIp(req),
    })
    return res.status(200).json({ ok: true, messageId: result.messageId })
  } catch (err) {
    console.error('[api/submit-form] Error:', err?.message || err)
    const status = /required|valid email/i.test(err?.message || '') ? 400 : 500
    return res.status(status).json({
      ok: false,
      error:
        status === 400
          ? err.message
          : 'Unable to send your message right now. Please try again or call +1-615-568-3154.',
    })
  }
}
