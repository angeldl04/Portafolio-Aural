const socials = [
  { label: "IG", name: "Instagram", href: "https://www.instagram.com/drain_u7" },
  { label: "GH", name: "GitHub", href: "https://github.com/angeldl04" },
  { label: "@", name: "Correo electrónico", href: "mailto:andav53@gmail.com" },
]

export default function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Redes sociales">
      <span className="rail-line" />
      {socials.map((social) => (
        <a
          href={social.href}
          key={social.label}
          target="_blank"
          rel="noreferrer"
          aria-label={social.name}
        >
          {social.label}
        </a>
      ))}
      <span className="rail-index">SOCIAL / 03</span>
    </aside>
  )
}
