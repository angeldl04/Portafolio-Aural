import { useState } from "react"
import Lightbox, { type LightboxItem } from "./Lightbox"

const certificate: LightboxItem = {
  src: "/assets/premio-globo-certificado.webp",
  alt: "Certificado Premios Globo: primer puesto en Corto de Ficción para El ruido del silencio",
  caption: "PREMIOS GLOBO / PRIMER PUESTO — CORTO DE FICCIÓN",
}

export default function FilmSection() {
  const [open, setOpen] = useState<LightboxItem | null>(null)

  return (
    <section
      id="film"
      className="section film-section"
      aria-labelledby="film-title"
    >
      <div className="section-heading">
        <p>03 / CINE</p>
        <h2 id="film-title">EL RUIDO DEL SILENCIO</h2>
        <p>PRIMER PUESTO // PREMIOS GLOBO</p>
      </div>

      <div className="film-layout">
        <div className="cinema-frame">
          <span className="corner corner-tl">┌</span>
          <span className="corner corner-tr">┐</span>
          <span className="corner corner-bl">└</span>
          <span className="corner corner-br">┘</span>
          <div className="cinema-bar">
            <i />
            <span>PROYECCIÓN // CORTOMETRAJE DE FICCIÓN (04:43)</span>
          </div>
          <div className="aspect-video w-full">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/rFTQUBRl9Xo?si=iO6VqwO6Ovf5wYy7"
              title="El ruido del silencio - Cortometraje"
              frameBorder={0}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <aside className="film-side">
          <button
            className="film-cert"
            onClick={() => setOpen(certificate)}
            aria-label="Ampliar certificado de Premios Globo"
          >
            <img
              src={certificate.src}
              alt={certificate.alt}
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <span>CERTIFICADO ⤢</span>
          </button>
          <div className="film-info">
            <p className="live-badge">
              <i />
              PRIMER PUESTO // CORTO DE FICCIÓN
            </p>
            <p>
              Cortometraje de ficción galardonado con el primer puesto en los
              Premios Globo (Universidad Sergio Arboleda, 2026).
            </p>
            <ul aria-label="Disciplinas">
              <li className="tag-live">Ficción</li>
              <li className="tag-green">Dirección</li>
              <li className="tag-live">Premios Globo</li>
            </ul>
          </div>
        </aside>
      </div>

      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
