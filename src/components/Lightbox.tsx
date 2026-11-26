import { useEffect, useRef } from "react"

export type LightboxItem = {
  src: string
  alt: string
  caption: string
  tall?: boolean
}

type LightboxProps = {
  item: LightboxItem | null
  onClose: () => void
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!item) return
    const previous = document.activeElement as HTMLElement | null
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      previous?.focus()
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
    >
      <button
        className="lightbox-backdrop"
        onClick={onClose}
        aria-label="Cerrar"
        tabIndex={-1}
      />
      <div className="lightbox-panel">
        <div className="lightbox-bar">
          <span>{item.caption}</span>
          <button ref={closeRef} onClick={onClose}>
            CERRAR [ESC] ×
          </button>
        </div>
        <div className={`lightbox-body ${item.tall ? "is-tall" : ""}`}>
          <img src={item.src} alt={item.alt} decoding="async" />
        </div>
      </div>
    </div>
  )
}
