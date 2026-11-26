export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-cell footer-sticker">
          <span className="cell-tag">LOGO / 01</span>
          <img
            src="/assets/stickros.webp"
            alt="Aural Arts, sello circular"
            width={480}
            height={480}
            loading="lazy"
          />
        </div>
        <div className="footer-cell footer-dark">
          <span className="cell-tag">LOGO / 02</span>
          <img
            src="/assets/text56.png"
            alt="Aural Arts, versión vertical"
            width={150}
            height={802}
            loading="lazy"
          />
        </div>
        <div className="footer-cell footer-info">
          <span className="cell-tag">AURAL ARTS / INDEX</span>
          <p>
            Soy Ángel David Díaz López, diseñador digital (Universidad Sergio
            Arboleda) y desarrollador creativo especializado en UX/UI,
            desarrollo web full-stack, experiencias interactivas WebAR (Three.js
            / MindAR), identidad de marca y fotografía. Con dos años de
            experiencia construyendo sistemas digitales a medida, ganador de
            tres Premios Globo y certificado en Scrum (SFPC), integro diseño
            visual y código en soluciones funcionales.
          </p>
          <a className="footer-email" href="mailto:andav53@gmail.com">
            CONTACTO // andav53@gmail.com
          </a>
          <a
            className="footer-cta"
            href="https://www.instagram.com/drain_u7?evlk=MW8zaDVzYjFjeDJhNA%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
          >
            INSTAGRAM // @DRAIN_U7 ↗
          </a>
          <p className="footer-signature">POR: ÁNGEL DÍAZ // AURAL ARTS © 2026</p>
        </div>
      </div>
      <div className="footer-line">
        <span>© 2026 — AURAL ARTS / PORTFOLIO V1.1</span>
        <a href="#top">VOLVER ARRIBA ↑</a>
      </div>
    </footer>
  )
}
