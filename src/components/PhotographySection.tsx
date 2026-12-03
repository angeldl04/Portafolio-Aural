import { useState } from "react"
import Lightbox, { type LightboxItem } from "./Lightbox"

type Photo = {
  src: string
  alt: string
  series: "CONCIERTO" | "AUTÓDROMO"
  code: string
  w: number
  h: number
}

const pad = (n: number) => String(n).padStart(2, "0")

const concert: Photo[] = Array.from({ length: 6 }, (_, i) => ({
  src: `/assets/concierto-${pad(i + 1)}.png`,
  alt: `Concierto de banda emergente con iluminación de colores, foto ${i + 1}`,
  series: "CONCIERTO",
  code: `C-${pad(i + 1)}`,
  w: 576,
  h: 576,
}))

// Dimensiones reales de cada archivo para evitar saltos de layout.
const trackSizes = [
  [1280, 640],
  [1280, 854],
  [1280, 854],
  [1280, 640],
  [1600, 800],
  [1280, 854],
  [1280, 854],
  [1280, 854],
  [1280, 640],
  [1280, 640],
  [1280, 640],
  [1280, 640],
]

const track: Photo[] = trackSizes.map(([w, h], i) => ({
  src: `/assets/autodromo-${pad(i + 1)}.jpeg`,
  alt: `Sesión fotográfica en el autódromo, foto ${i + 1}`,
  series: "AUTÓDROMO",
  code: `A-${pad(i + 1)}`,
  w,
  h,
}))

// Intercalado: concierto, autódromo, autódromo, concierto...
const mixed: Photo[] = []
concert.forEach((c, i) => mixed.push(c, track[i * 2], track[i * 2 + 1]))

// [columnas, filas] por posición; el patrón cierra la cuadrícula de 4 columnas sin huecos.
const spans = [
  [2, 2],
  [2, 1],
  [1, 1],
  [1, 2],
  [2, 1],
  [1, 1],
  [1, 1],
  [2, 1],
  [2, 2],
  [1, 2],
  [1, 1],
  [2, 1],
  [2, 2],
  [1, 1],
  [1, 2],
  [1, 2],
  [2, 1],
  [1, 1],
]

const sheet = [
  ["SERIE A", "Concierto — banda emergente"],
  ["SERIE B", "Sesión en el autódromo"],
  ["FRAMES", "06 + 12 = 18"],
  ["LUZ", "Escénica multicolor / luz natural"],
  ["ENFOQUE", "Atmósfera, movimiento y color"],
  ["USO", "Portafolio / material visual"],
]

export default function PhotographySection() {
  const [open, setOpen] = useState<LightboxItem | null>(null)
  const [paused, setPaused] = useState(false)

  const openPhoto = (p: Photo) =>
    setOpen({ src: p.src, alt: p.alt, caption: `${p.series} / ${p.code}` })

  return (
    <section
      id="photo"
      className="section photo-section"
      aria-labelledby="photo-title"
    >
      <div className="section-heading">
        <p>04 / PHOTOGRAPHY</p>
        <h2 id="photo-title">FOTOGRAFÍA</h2>
        <p>(18) FRAMES / 2 SERIES</p>
      </div>

      <div className="marquee-controls">
        <span>CONTACT SHEET / 18 FOTOGRAFÍAS</span>
        <button type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
          {paused ? "REPRODUCIR ▶" : "PAUSAR Ⅱ"}
        </button>
      </div>
      <div className={`marquee ${paused ? "is-paused" : ""}`} aria-label="Carrusel de fotografías">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul className="marquee-set" key={copy} aria-hidden={copy === 1}>
              {mixed.map((p) => (
                <li key={`${copy}-${p.code}`}>
                  <button
                    onClick={() => openPhoto(p)}
                    tabIndex={copy === 1 ? -1 : 0}
                    aria-label={`Ampliar ${p.alt}`}
                  >
                    <img
                      src={p.src}
                      alt=""
                      width={p.w}
                      height={p.h}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{p.code}</span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="marquee-hint">
        Explora las series en movimiento o abre una fotografía para verla en detalle.
      </p>

      <div className="photo-layout">
        <aside className="photo-sheet">
          <div className="terminal-bar">
            <span>FICHA TÉCNICA — PHOTO.SPEC</span>
            <span>01</span>
          </div>
          <dl>
            {sheet.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p>
            Dos escenarios opuestos: la luz artificial y saturada de un
            escenario frente a la velocidad y el contraste de una pista. La
            galería los mezcla para leerlos como un solo ritmo visual.
          </p>
        </aside>

        <ul className="bento">
          {mixed.map((p, i) => (
            <li
              key={p.code}
              style={
                {
                  "--cs": spans[i][0],
                  "--rs": spans[i][1],
                } as React.CSSProperties
              }
            >
              <button
                onClick={() => openPhoto(p)}
                aria-label={`Ampliar ${p.alt}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  {p.series} / {p.code}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
