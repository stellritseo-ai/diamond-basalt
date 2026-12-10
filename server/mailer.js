import nodemailer from 'nodemailer'

let cachedTransporter = null

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sanitizeHeaderLine(value) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
}

export function getTransporter() {
  if (cachedTransporter) return cachedTransporter

  const host = process.env.ZOHO_SMTP_HOST || 'smtp.zoho.com'
  const port = Number(process.env.ZOHO_SMTP_PORT || 465)
  const secure =
    process.env.ZOHO_SMTP_SECURE !== undefined
      ? process.env.ZOHO_SMTP_SECURE.toLowerCase() === 'true'
      : port === 465
  const user = process.env.ZOHO_SMTP_USER
  const pass = process.env.ZOHO_SMTP_PASS

  if (!user || !pass) {
    throw new Error('Missing ZOHO_SMTP_USER or ZOHO_SMTP_PASS in environment variables.')
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  })

  return cachedTransporter
}

export async function verifySmtpConnection() {
  const transporter = getTransporter()
  await transporter.verify()
  return true
}

function buildFormEmailContent(payload, meta = {}) {
  const formType = String(payload.formType || 'contact')
  const name = sanitizeHeaderLine(payload.name)
  const email = sanitizeHeaderLine(payload.email)
  const phone = sanitizeHeaderLine(payload.phone || 'Not provided')
  const submittedAt = new Date().toISOString()

  const rows = []
  let subject = `New Website Inquiry from ${name}`
  let heading = 'New Website Inquiry'

  if (formType === 'quote') {
    const products = Array.isArray(payload.selectedProducts)
      ? payload.selectedProducts.join(', ')
      : String(payload.selectedProducts || 'Basalt Rebar')
    subject = `[Quote Request] ${products} — ${name}`
    heading = 'New Custom Basalt Project Quote Request'
    rows.push(
      ['Selected Products', products],
      ['Project Application', payload.application || '—'],
      ['Bar Diameter / Grade', payload.diameter || '—'],
      ['Estimated Quantity', payload.quantity || '—'],
      ['Target Delivery Timeline', payload.timeline || '—'],
      ['Full Name', name],
      ['Company / Firm', payload.company || 'Not provided'],
      ['Email Address', email],
      ['Phone Number', phone],
      ['Delivery Corridor', payload.region || '—'],
      ['Delivery Destination', payload.destination || '—'],
      ['ASTM D7957 / ACI 440 Submittals', payload.includeSubmittals ? 'Yes — Requested' : 'No'],
      ['Physical Sample Kit', payload.requestSamples ? 'Yes — Requested' : 'No'],
      ['Additional Notes', payload.notes || 'None']
    )
  } else if (formType === 'legacy-quote') {
    subject = `[Quote Inquiry] Diamond Basalt Rebar — ${name}`
    heading = 'New Basalt Rebar Quote Inquiry'
    rows.push(
      ['Full Name', name],
      ['Email Address', email],
      ['Phone Number', phone],
      ['Best Time to Contact', payload.bestTime || 'Not specified'],
      ['Question / Comment', payload.comment || '—']
    )
  } else {
    const product = sanitizeHeaderLine(payload.product || 'General Inquiry')
    subject = `[Contact Form] ${product} — ${name}`
    heading = 'New Contact & Project Requirements'
    rows.push(
      ['Full Name', name],
      ['Email Address', email],
      ['Phone Number', phone],
      ['Primary Product Interest', product],
      ['Project Details / Message', payload.message || '—']
    )
  }

  rows.push(
    ['Source Page', payload.pageUrl || '—'],
    ['Visitor Country', meta.country || 'Unknown'],
    ['Submitted At (UTC)', submittedAt]
  )

  const text = [
    `${heading}`,
    '='.repeat(heading.length),
    '',
    ...rows.map(([label, val]) => `${label}: ${val}`),
  ].join('\n')

  const tableRowsHtml = rows
    .map(
      ([label, val], idx) => `
      <tr style="background:${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
        <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0f172a;width:210px;vertical-align:top;font-size:13px;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;color:#334155;font-size:14px;white-space:pre-wrap;word-break:break-word;">
          ${escapeHtml(val)}
        </td>
      </tr>`
    )
    .join('')

  const html = `<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
    <div style="background:#070a10;padding:22px 26px;border-bottom:3px solid #26a7ff;">
      <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;font-weight:700;margin-bottom:6px;">
        Diamond Basalt Rebar &middot; Website Lead
      </div>
      <h1 style="margin:0;color:#ffffff;font-size:20px;line-height:1.3;">${escapeHtml(heading)}</h1>
    </div>
    <div style="padding:20px 26px;">
      <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
        ${tableRowsHtml}
      </table>
      <p style="margin:18px 0 0;font-size:12px;color:#64748b;">
        Reply directly to this email to respond to <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}).
      </p>
    </div>
  </div>
</body>
</html>`

  return { subject: sanitizeHeaderLine(subject), text, html, replyTo: email }
}

export async function sendFormEmail(payload, meta = {}) {
  const email = sanitizeHeaderLine(payload?.email)
  const name = sanitizeHeaderLine(payload?.name)

  if (!name) {
    throw new Error('Name is required.')
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('A valid email address is required.')
  }

  const transporter = getTransporter()
  const { subject, text, html, replyTo } = buildFormEmailContent(payload, meta)

  const fromAddress =
    process.env.MAIL_FROM || `Diamond Basalt Rebar <${process.env.ZOHO_SMTP_USER}>`
  const toAddress = process.env.MAIL_TO || process.env.ZOHO_SMTP_USER

  const info = await transporter.sendMail({
    from: fromAddress,
    to: toAddress,
    replyTo,
    subject,
    text,
    html,
  })

  return { messageId: info.messageId, accepted: info.accepted }
}
