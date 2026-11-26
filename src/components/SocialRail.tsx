const socials = [
  { label: "LI", name: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "GH", name: "GitHub", href: "https://github.com" },
  { label: "BE", name: "Behance", href: "https://www.behance.net" },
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
