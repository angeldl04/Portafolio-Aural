import ThreeScene from "./ThreeScene"

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-meta">
        <span>01 / AURAL ARTS — PORTAFOLIO</span>
        <span>DISEÑO · CÓDIGO · INTERACCIÓN</span>
        <span>EDICIÓN 2026</span>
      </div>

      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            DISPONIBLE PARA PROYECTOS
          </p>
          <h1 id="hero-title">
            <span>CREATIVE</span>
            <span className="outline-text">
              DEVELOPER<span className="hero-period">.</span>
            </span>
          </h1>
          <p className="hero-name">Ángel David Díaz López</p>
          <p className="hero-intro">
            Diseño digital, desarrollo web y experiencias interactivas WebAR.
            Exploro el punto de encuentro entre la identidad visual, el código y
            la interacción.
          </p>
          <div className="hero-actions">
            <a className="cta-button hero-primary" href="#projects">
              EXPLORAR PROYECTOS <span aria-hidden="true">↘</span>
            </a>
            <a className="hero-secondary" href="#stack">
              SOBRE MÍ <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="scene-frame">
          <div className="scene-label">
            <span>FIG. 01 — OBJ_001</span>
            <span>INTERACTIVE / 3D</span>
          </div>
          <span className="corner corner-tl" aria-hidden="true">┌</span>
          <span className="corner corner-tr" aria-hidden="true">┐</span>
          <span className="corner corner-bl" aria-hidden="true">└</span>
          <span className="corner corner-br" aria-hidden="true">┘</span>
          <ThreeScene />
          <div className="scene-caption">
            <span>FORMA / 01</span>
            <span>MUEVE EL CURSOR ↗</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-index">
          <span>01 — 04</span>
          <p>Proyectos seleccionados</p>
        </div>
        <div className="hero-index">
          <span>02 DISCIPLINAS</span>
          <p>Cine &amp; fotografía</p>
        </div>
        <a className="scroll-cue" href="#projects" aria-label="Ir a proyectos">
          <span>SCROLL PARA EXPLORAR</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
