import Link from "next/link"
import { GithubIcon, LinkedinIcon } from "@/components/icons"

export function Footer() {
  return (
    <footer className="bg-ink text-mist">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-[#2C3550] px-5 py-7 text-sm sm:px-8">
        <p>© {new Date().getFullYear()} Jeet Shah</p>
        <p>Built with Next.js, Tailwind and Neon</p>
        <div className="flex items-center gap-1">
          <Link
            href="https://github.com/jeetshah47"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:text-white"
          >
            <GithubIcon size={17} />
          </Link>
          <Link
            href="https://www.linkedin.com/in/jeetworks4/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:text-white"
          >
            <LinkedinIcon size={17} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
