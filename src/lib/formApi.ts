export type FormType = 'quote' | 'contact' | 'legacy-quote'

export interface QuoteFormPayload {
  formType: 'quote'
  selectedProducts: string[]
  application: string
  diameter: string
  quantity: string
  timeline: string
  name: string
  company: string
  email: string
  phone: string
  region: string
  destination: string
  notes: string
  includeSubmittals: boolean
  requestSamples: boolean
  website?: string
  pageUrl?: string
}

export interface ContactFormPayload {
  formType: 'contact'
  name: string
  email: string
  phone: string
  product: string
  message: string
  website?: string
  pageUrl?: string
}

export interface LegacyQuoteFormPayload {
  formType: 'legacy-quote'
  name: string
  email: string
  phone: string
  bestTime: string
  comment: string
  website?: string
  pageUrl?: string
}

export type AnyFormPayload = QuoteFormPayload | ContactFormPayload | LegacyQuoteFormPayload

export interface FormSubmitResponse {
  ok: boolean
  messageId?: string
  error?: string
}

export async function submitForm(payload: AnyFormPayload): Promise<FormSubmitResponse> {
  const geoTest = new URLSearchParams(window.location.search).get('geo_test')
  const endpoint = geoTest
    ? `/api/submit-form?geo_test=${encodeURIComponent(geoTest)}`
    : '/api/submit-form'

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      pageUrl: window.location.href,
    }),
  })

  const data = (await response.json().catch(() => ({}))) as FormSubmitResponse

  if (!response.ok || !data.ok) {
    throw new Error(
      data.error ||
        'Unable to send your message right now. Please try again or call +1-615-568-3154.'
    )
  }

  return data
}
