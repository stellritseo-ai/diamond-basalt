import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { GalleryImage } from '../data/siteData'

interface DiviGalleryProps {
  images: GalleryImage[]
}

export function DiviGallery({ images }: DiviGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selectedIdx !== null && !dialog.open) {
      dialog.showModal()
    } else if (selectedIdx === null && dialog.open) {
      dialog.close()
    }
  }, [selectedIdx])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    let pressedOutside = false
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close()
    }
    dialog.addEventListener('pointerdown', onDown)
    dialog.addEventListener('pointerup', onUp)
    return () => {
      dialog.removeEventListener('pointerdown', onDown)
      dialog.removeEventListener('pointerup', onUp)
    }
  }, [])

  // Keyboard arrow navigation inside lightbox
  useEffect(() => {
    if (selectedIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length))
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((i) => (i === null ? null : (i + 1) % images.length))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx, images.length])

  const currentImage = selectedIdx !== null ? images[selectedIdx] : null

  return (
    <>
      <div className="gallery-grid">
        {images.map((img, idx) => (
          <button
            key={img.id}
            type="button"
            className="gallery-thumb"
            onClick={() => setSelectedIdx(idx)}
            aria-label={`Inspect ${img.alt} full size`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
            <span className="gallery-thumb__overlay" aria-hidden="true">
              <Maximize2 size={22} />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label={currentImage ? currentImage.alt : 'Image gallery viewer'}
        onClose={() => setSelectedIdx(null)}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {currentImage && (
          <div className="lightbox-frame">
            <img src={currentImage.src} alt={currentImage.alt} />
            <div className="lightbox-bar">
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((i) => (i === null ? 0 : (i - 1 + images.length) % images.length))
                }
                aria-label="Previous photo"
              >
                <ChevronLeft size={16} aria-hidden="true" /> Prev
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                {(selectedIdx ?? 0) + 1} / {images.length} &middot; {currentImage.alt}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((i) => (i === null ? 0 : (i + 1) % images.length))
                }
                aria-label="Next photo"
              >
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close lightbox"
                autoFocus
              >
                <X size={16} aria-hidden="true" /> Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
