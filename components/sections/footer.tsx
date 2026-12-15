import Link from "next/link"

const links = [
  { label: "GitHub", href: "https://github.com/jeetshah47" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jeetworks4/" },
  { label: "Résumé", href: "/doc/Jeet_Shah_Senior_Full_Stack_ATS_Resume.pdf" },
]

export function Footer() {
  return (
    <footer className="bg-night-2">
      <div className="at-container flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-hairline py-8 text-sm text-mist">
        <p className="font-display text-[22px] text-ivory">Jeet Shah</p>
        <p>© {new Date().getFullYear()}, built in Vadodara, India</p>
        <ul className="flex gap-7">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="transition-colors hover:text-champagne"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
