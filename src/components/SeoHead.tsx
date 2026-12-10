import { useEffect } from 'react'
import { DEFAULT_OG_IMAGE, toAbsoluteUrl } from '../data/seoData'

export interface SeoHeadProps {
  title: string
  description: string
  path: string
  canonicalPath?: string
  keywords?: string[]
  ogType?: 'website' | 'article' | 'product'
  ogImage?: string
  ogImageAlt?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function SeoHead({
  title,
  description,
  path,
  canonicalPath,
  keywords,
  ogType = 'website',
  ogImage,
  ogImageAlt,
  noindex = false,
  jsonLd,
}: SeoHeadProps) {
  const jsonLdSerialized = jsonLd ? JSON.stringify(jsonLd) : ''
  const keywordsSerialized = keywords?.join(', ') ?? ''

  useEffect(() => {
    const canonicalUrl = toAbsoluteUrl(canonicalPath ?? path)
    const imageUrl = toAbsoluteUrl(ogImage ?? DEFAULT_OG_IMAGE)
    const imageAlt = ogImageAlt ?? title
    const robotsDirective = noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

    document.title = title

    upsertMeta('name', 'description', description)
    if (keywordsSerialized) {
      upsertMeta('name', 'keywords', keywordsSerialized)
    }
    upsertMeta('name', 'robots', robotsDirective)
    upsertMeta('name', 'googlebot', robotsDirective)

    upsertLink('canonical', canonicalUrl)

    upsertMeta('property', 'og:type', ogType)
    upsertMeta('property', 'og:site_name', 'Diamond Basalt Rebar')
    upsertMeta('property', 'og:locale', 'en_US')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:alt', imageAlt)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)
    upsertMeta('name', 'twitter:image:alt', imageAlt)

    const existingScript = document.getElementById('ld-route')
    if (jsonLdSerialized) {
      const parsed = JSON.parse(jsonLdSerialized)
      const graph = Array.isArray(parsed) ? parsed : [parsed]
      const payload = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      })

      let script = existingScript as HTMLScriptElement | null
      if (!script) {
        script = document.createElement('script')
        script.type = 'application/ld+json'
        script.id = 'ld-route'
        document.head.appendChild(script)
      }
      script.textContent = payload
    } else if (existingScript) {
      existingScript.remove()
    }

    return () => {
      const routeScript = document.getElementById('ld-route')
      if (routeScript) {
        routeScript.remove()
      }
    }
  }, [
    title,
    description,
    path,
    canonicalPath,
    keywordsSerialized,
    ogType,
    ogImage,
    ogImageAlt,
    noindex,
    jsonLdSerialized,
  ])

  return null
}
