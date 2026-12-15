"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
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
        "sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 border-b",
        scrolled || menuOpen
          ? "bg-porcelain/85 backdrop-blur-xl border-line"
          : "bg-porcelain border-transparent"
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink"
          onClick={() => setMenuOpen(false)}
        >
          jeetshah<span className="text-cobalt">.dev</span>
        </Link>

        <ul className="hidden items-center gap-7 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative text-ink transition-colors hover:text-cobalt after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-cobalt after:transition-transform after:duration-300 hover:after:scale-x-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/#contact"
            className="hidden min-h-11 items-center rounded-full bg-ink px-5 text-[15px] font-semibold text-white transition-colors hover:bg-cobalt sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink md:hidden"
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
        <div id="mobile-menu" className="border-t border-line bg-porcelain px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-line py-4 font-display text-2xl font-bold text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-white"
          >
            Hire me
          </a>
        </div>
      )}
    </header>
  )
}
