import ThreeScene from "./ThreeScene"

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-meta">
        <span className="author-tag">
          <i />
          AUTOR // ÁNGEL DÍAZ — DIGITAL DESIGNER &amp; WEBAR DEV
        </span>
        <span>[ PORTFOLIO — 2026 ]</span>
        <span>40.4168° N / 3.7038° W</span>
      </div>

      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          DISPONIBLE PARA PROYECTOS
        </p>
        <h1 id="hero-title">
          <span>CREATIVE</span>
          <span className="outline-text">DEVELOPER</span>
        </h1>
      </div>

      <div className="scene-frame">
        <span className="corner corner-tl">┌</span>
        <span className="corner corner-tr">┐</span>
        <span className="corner corner-bl">└</span>
        <span className="corner corner-br">┘</span>
        <div className="scene-label">
          <span>OBJ_001</span>
          <span>DRAG / MOVE</span>
        </div>
        <ThreeScene />
      </div>

      <div className="hero-bottom">
        <p>
          FRONTEND &amp; <strong>WEBAR</strong> DEVELOPER
        </p>
        <p className="hero-intro">
          Archivo de proyectos de <em>Ángel David Díaz López</em>: experiencias
          digitales experimentales donde código, espacio e interacción
          convergen.
        </p>
        <a className="scroll-cue" href="#projects" aria-label="Ir a proyectos">
          <span>SCROLL</span>
          <span>↓</span>
        </a>
      </div>
    </section>
  )
}
