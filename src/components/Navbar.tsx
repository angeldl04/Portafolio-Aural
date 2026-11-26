const links = [
  { label: "ÍNDICE", href: "#top" },
  { label: "PROYECTOS", href: "#projects" },
  { label: "CINE", href: "#film" },
  { label: "FOTOGRAFÍA", href: "#photo" },
  { label: "SISTEMA", href: "#stack" },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="Aural Arts — inicio">
        <img src="/assets/g122.png" alt="Aural Arts" width={459} height={106} />
      </a>

      <nav aria-label="Navegación principal">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a
        className="contact-button"
        href="https://www.instagram.com/drain_u7?evlk=MW8zaDVzYjFjeDJhNA%3D%3D&utm_source=qr"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>HABLEMOS</span>
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}
