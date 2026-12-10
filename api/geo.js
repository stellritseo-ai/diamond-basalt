import { resolveGeo } from '../server/geo.js'

export default function handler(req, res) {
  const geo = resolveGeo(req)
  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).json({
    allowed: geo.allowed,
    country: geo.country,
    allowedCountries: geo.allowedCountries,
    source: geo.source,
  })
}
