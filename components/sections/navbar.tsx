"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#approach", label: "Approach" },
  { href: "/#experience", label: "Experience" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || menuOpen ? "border-hairline bg-night/80 backdrop-blur-xl" : "border-transparent bg-transparent"
      )}
    >
      <nav aria-label="Main" className="at-container flex h-[84px] items-center justify-between gap-4">
        <Link href="/" className="font-display text-[26px] leading-none text-ivory" onClick={() => setMenuOpen(false)}>
          Jeet Shah
        </Link>

        <div className="flex items-center gap-2 md:gap-10">
          <ul className="hidden items-center gap-10 text-[15px] text-smoke md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-champagne">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            className="hidden min-h-11 items-center rounded-full border border-ivory/30 px-5 text-[15px] text-ivory transition-colors hover:border-champagne hover:text-champagne sm:inline-flex"
          >
            Contact
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ivory md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-hairline px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-hairline py-4 font-display text-3xl text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
