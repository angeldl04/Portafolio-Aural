import { useState } from "react"
import Lightbox, { type LightboxItem } from "./Lightbox"

const corners = (
  <>
    <span className="corner corner-tl">┌</span>
    <span className="corner corner-tr">┐</span>
    <span className="corner corner-bl">└</span>
    <span className="corner corner-br">┘</span>
  </>
)

const REPROTEK_URL = "https://reprotek.tech"
const SLURP_URL = "https://slurpfinal.vercel.app"
const reprotek = Array.from({ length: 9 }, (_, i) => ({
  src: `/assets/reprotek/reprotek-${i + 1}.png`,
  alt: `REPROTEK: pantalla ${i + 1} del sistema de gestión`,
  caption: `REPROTEK / PANTALLA ${String(i + 1).padStart(2, "0")} DE 09`,
}))

const najor: LightboxItem = {
  src: "/assets/home-corregido.webp",
  alt: "Najor: diseño completo de la página de inicio de la tienda de café",
  caption: "NAJOR / HOME — VISTA COMPLETA (SCROLL)",
  tall: true,
}

const antiritmos: LightboxItem = {
  src: "/assets/antiritmos1.webp",
  alt: "Antirritmos: render 3D conceptual de una tienda de música",
  caption: "ANTIRRITMOS / RENDER 3D CONCEPTUAL",
}

export default function ProjectsGrid() {
  const [open, setOpen] = useState<LightboxItem | null>(null)
  const [shot, setShot] = useState(0)
  const go = (d: number) =>
    setShot((n) => (n + d + reprotek.length) % reprotek.length)

  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <p>02 / SELECTED WORK</p>
        <h2 id="projects-title">PROYECTOS</h2>
        <p>(04) CASOS SELECCIONADOS</p>
      </div>

      <div className="projects-grid">
        <article className="project-card">
          {corners}
          <div className="project-card-head">
            <span>01</span>
            <span>UI / UX DESIGN</span>
            <button
              onClick={() => setOpen(najor)}
              aria-label="Expandir diseño de Najor"
            >
              ⤢
            </button>
          </div>
          <div className="project-visual visual-shot">
            <div className="browser">
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span>najor.co/home</span>
              </div>
              <div
                className="browser-scroll"
                tabIndex={0}
                aria-label="Diseño de Najor, desplazable"
              >
                <img
                  src={najor.src}
                  alt={najor.alt}
                  width={1440}
                  height={4956}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <span className="visual-code">SCROLL ↓ / CLICK ⤢</span>
          </div>
          <div className="project-body">
            <h3>Najor</h3>
            <p>
              Diseño de interfaz para una tienda de café colombiano: identidad
              en azul profundo, jerarquía clara y recorrido de producto.
              Explora el diseño en el mockup o ábrelo completo.
            </p>
            <ul aria-label="Disciplinas">
              <li>UI/UX Design</li>
              <li>E-commerce</li>
              <li>Branding</li>
            </ul>
          </div>
        </article>

        <article className="project-card">
          {corners}
          <div className="project-card-head">
            <span>02</span>
            <span>RENDER 3D</span>
            <button
              onClick={() => setOpen(antiritmos)}
              aria-label="Ampliar render de Antirritmos"
            >
              ⤢
            </button>
          </div>
          <div className="project-visual visual-render">
            <img
              src={antiritmos.src}
              alt={antiritmos.alt}
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
            />
            <span className="axis axis-x">X</span>
            <span className="axis axis-y">Y</span>
            <span className="visual-code">RENDER/CONCEPT</span>
          </div>
          <div className="project-body">
            <h3>Antirritmos</h3>
            <p>
              Diseño y render 3D conceptual de una tienda para música: volumen
              arquitectónico, materiales brillantes y un lenguaje visual pop
              alrededor del vinilo.
            </p>
            <ul aria-label="Disciplinas">
              <li>3D</li>
              <li>Render</li>
              <li>Concepto de tienda</li>
            </ul>
          </div>
        </article>

        <article className="project-card is-wide slurp-card">
          {corners}
          <div className="project-card-head">
            <span>03</span>
            <span>WEBAR / LIVE</span>
            <a
              className="project-head-link"
              href={SLURP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir SLURP"
            >
              ↗
            </a>
          </div>
          <div className="project-visual visual-slurp">
            <span className="corner corner-tl slurp-mark">┌</span>
            <span className="corner corner-tr slurp-mark">┐</span>
            <span className="corner corner-bl slurp-mark">└</span>
            <span className="corner corner-br slurp-mark">┘</span>
            <span className="visual-code slurp-code-l">SCAN/MOBILE</span>
            <span className="visual-code slurp-code-r">LIVE PREVIEW // CLICK PARA ABRIR</span>
            <div className="slurp-phone w-[280px] sm:w-[300px] aspect-[9/19] mx-auto shadow-[6px_6px_0px_#000000]">
              <div className="phone-status">
                <i />
                <span>MOBILE WEBAR // 9:19</span>
              </div>
              <div className="slurp-stage">
                <iframe
                  src={SLURP_URL}
                  title="Previsualización en vivo de SLURP"
                  loading="lazy"
                  scrolling="no"
                  tabIndex={-1}
                  className="w-full h-full border-0 pointer-events-none"
                />
                <a
                  className="slurp-link"
                  href={SLURP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir SLURP en una pestaña nueva"
                >
                  <span className="slurp-tooltip">PROBAR WEBAR EN VIVO ↗</span>
                </a>
              </div>
              <div className="phone-nav" aria-hidden="true">
                <span />
              </div>
            </div>
          </div>
          <div className="project-body">
            <div>
              <h3>SLURP</h3>
              <p>
                Experiencia interactiva de Realidad Aumentada Web (WebAR)
                desarrollada con Three.js y MindAR.
              </p>
              <ul aria-label="Tecnologías">
                <li className="tag-live">Three.js</li>
                <li className="tag-green">MindAR</li>
                <li className="tag-live">WebAR</li>
                <li className="tag-green">Vercel</li>
              </ul>
            </div>
            <a
              className="cta-button"
              href={SLURP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              ABRIR SLURP ↗
            </a>
          </div>
        </article>

        <article className="project-card is-wide">
          {corners}
          <div className="project-card-head">
            <span>04</span>
            <span>FULL-STACK SYSTEM</span>
            <button
              onClick={() => setOpen(reprotek[shot])}
              aria-label="Ampliar captura de Reprotek"
            >
              ⤢
            </button>
          </div>
          <div className="reprotek-viewer">
            <div className="rv-window">
              <div className="rv-bar">
                <i />
                <i />
                <i />
                <a
                  className="rv-url"
                  href={REPROTEK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir reprotek.tech en una pestaña nueva"
                >
                  https://reprotek.tech ↗
                </a>
                <span className="rv-live">
                  <i />
                  LIVE
                </span>
                <span className="rv-count">
                  {String(shot + 1).padStart(2, "0")}/09
                </span>
              </div>
              <button
                className="rv-screen"
                onClick={() => setOpen(reprotek[shot])}
                aria-label="Ampliar captura a pantalla completa"
              >
                <img
                  src={reprotek[shot].src}
                  alt={reprotek[shot].alt}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <div className="rv-nav">
                <button onClick={() => go(-1)}>&lt; ANTERIOR</button>
                <button onClick={() => go(1)}>SIGUIENTE &gt;</button>
                <a
                  className="rv-cta"
                  href={REPROTEK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VISITAR REPROTEK.TECH ↗
                </a>
              </div>
            </div>
            <div className="rv-thumbs" role="group" aria-label="Miniaturas">
              {reprotek.map((item, i) => (
                <button
                  key={item.src}
                  onClick={() => setShot(i)}
                  aria-current={i === shot}
                  aria-label={`Ver pantalla ${i + 1}`}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
          <div className="project-body">
            <div>
              <h3>REPROTEK</h3>
              <p>
                Plataforma web full-stack para la gestión operativa de un taller
                automotriz: órdenes de trabajo, base de datos de clientes y
                vehículos, inventario de repuestos, facturación y control de
                roles (administrador y técnico).
              </p>
              <ul aria-label="Disciplinas">
                <li className="tag-live">Full-Stack</li>
                <li className="tag-green">Dashboard UI</li>
                <li className="tag-live">Gestión &amp; Facturación</li>
                <li className="tag-green">SaaS</li>
              </ul>
            </div>
          </div>
        </article>
      </div>

      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
