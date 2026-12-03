const stack = [
  { code: "R/19", name: "React", detail: "INTERFACES" },
  { code: "V/08", name: "Vite", detail: "TOOLING" },
  { code: "P/10", name: "pnpm", detail: "PACKAGES" },
  { code: "▲/01", name: "Vercel", detail: "DELIVERY" },
]

export default function StackSection() {
  return (
    <section
      id="stack"
      className="section stack-section"
      aria-labelledby="stack-title"
    >
      <div className="section-heading">
        <p>05 / SYSTEM</p>
        <h2 id="stack-title">STACK &amp; MÉTODO</h2>
        <p>BUILD FAST / SHIP WELL</p>
      </div>

      <div className="stack-layout">
        <div className="stack-grid">
          {stack.map((item) => (
            <div className="stack-cell" key={item.name}>
              <span>{item.code}</span>
              <strong>{item.name}</strong>
              <small>{item.detail}</small>
            </div>
          ))}
        </div>

        <div className="terminal">
          <div className="terminal-bar">
            <span>TERMINAL — PROFILE.LOG</span>
            <span>● ● ●</span>
          </div>
          <div className="terminal-content">
            <p>
              <span className="prompt">$</span> cat certifications.txt
            </p>
            <p className="terminal-result">
              → Scrum Foundation Professional Certification (SFPC)
            </p>
            <p>
              <span className="prompt">$</span> method --list
            </p>
            <p className="terminal-result">
              → Agile / Scrum / Iterative Prototyping
            </p>
            <p>
              <span className="prompt">$</span> status
            </p>
            <p className="terminal-result">
              → <span className="blink">READY_TO_BUILD_</span>
            </p>
          </div>
        </div>
      </div>

      <aside className="profile-cell" aria-labelledby="profile-title">
        <span className="corner corner-tl">┌</span>
        <span className="corner corner-tr">┐</span>
        <span className="corner corner-bl">└</span>
        <span className="corner corner-br">┘</span>
        <h3 id="profile-title">
          PERFIL // <b>ÁNGEL DAVID DÍAZ LÓPEZ</b>
        </h3>
        <p>
          Diseñador digital y desarrollador full-stack. Construyo interfaces,
          sistemas de gestión y experiencias interactivas WebAR con Three.js y
          MindAR, siempre sobre una identidad visual coherente: la de Aural
          Arts.
        </p>
        <ul aria-label="Especialidades">
          <li>Diseño Digital</li>
          <li>Full-Stack</li>
          <li>WebAR</li>
          <li>Three.js / MindAR</li>
          <li>Identidad Visual</li>
          <li>Scrum (SFPC)</li>
        </ul>
      </aside>

      <div className="closing-statement">
        <p>¿TIENES UNA IDEA?</p>
        <a href="mailto:andav53@gmail.com">
          CONSTRUYAMOS
          <br />
          ALGO <span>MEMORABLE.</span>
        </a>
      </div>
    </section>
  )
}
