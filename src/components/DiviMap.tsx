import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export interface MapPin {
  title: string
  lat: number
  lng: number
  popupHtml: string
}

interface DiviMapProps {
  centerLat: number
  centerLng: number
  zoom: number
  pins: MapPin[]
  ariaLabel: string
}

export function DiviMap({ centerLat, centerLng, zoom, pins, ariaLabel }: DiviMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const map = L.map(el, {
      center: [centerLat, centerLng],
      zoom,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    const pinIcon = L.divIcon({
      className: 'divi-map-pin-wrapper',
      html: `<svg width="28" height="38" viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 24 14 24s14-13.5 14-24C28 6.268 21.732 0 14 0z" fill="#EB003D"/>
        <circle cx="14" cy="14" r="5.5" fill="#FFFFFF"/>
      </svg>`,
      iconSize: [28, 38],
      iconAnchor: [14, 38],
      popupAnchor: [0, -34],
    })

    pins.forEach((pin, idx) => {
      const marker = L.marker([pin.lat, pin.lng], { icon: pinIcon, title: pin.title }).addTo(map)
      marker.bindPopup(
        `<div style="font-family: Lora, Georgia, serif; text-align: center; min-width: 160px;">
          <div style="font-family: Cardo, Georgia, serif; font-weight: 700; font-size: 15px; margin-bottom: 4px; color: #333;">${pin.title}</div>
          <div style="font-size: 13px; color: #555;">${pin.popupHtml}</div>
        </div>`
      )
      if (idx === 0 && pins.length === 1) {
        marker.openPopup()
      }
    })

    return () => {
      map.remove()
    }
  }, [centerLat, centerLng, zoom, pins])

  return (
    <div
      ref={containerRef}
      className="et_pb_map_container"
      role="region"
      aria-label={ariaLabel}
    />
  )
}
