"use client"


import { useActionState, useEffect, useRef } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { submitContact } from "@/actions/contact"
import { CalButton } from "@/components/cal-button"
import { Ring } from "@/components/sections/ring"
import { Magnetic, Reveal, Stagger, StaggerItem, TextReveal } from "@/components/motion"

const initialState: { success: boolean; error?: string } = { success: false }

const links = [
  { label: "Email", href: "mailto:jeetshahajwa@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jeetworks4/" },
  { label: "GitHub", href: "https://github.com/jeetshah47" },
]

const field =
  "w-full border-0 border-b border-ivory/25 bg-transparent px-0 text-[17px] text-ivory placeholder:text-mist transition-colors focus:border-champagne focus:outline-none focus-visible:outline-none"

export function ContactSection() {
  const [state, action, pending] = useActionState(submitContact, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) {
      toast.success("Message sent. I'll get back to you within a working day.")
      formRef.current?.reset()
    } else if (state.error) {
      toast.error(state.error)
    }
  }, [state])

  return (
    <section id="contact" className="relative overflow-hidden border-t border-hairline bg-night-2">
      <Ring className="at-ring pointer-events-none absolute -right-36 top-28 hidden size-[560px] lg:block" />
      <div className="at-container relative grid gap-16 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-24">
        <div>
          <TextReveal
            text="Have something that has to work? Let's talk."
            className="font-display text-[clamp(52px,7vw,88px)] leading-[0.98] tracking-[-0.02em]"
          />
          <Reveal as="p" delay={0.3} className="mt-8 max-w-[480px] text-lg leading-[1.6] text-smoke">
            Open to senior roles and freelance contracts. I reply within a working day.
          </Reveal>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-4">
            <Magnetic>
            <CalButton className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-ivory/30 px-7 text-[15px] text-ivory transition-colors hover:border-champagne hover:text-champagne" />
            </Magnetic>
            <Magnetic>
            <a
              href="/doc/Jeet_Shah_Senior_Full_Stack_ATS_Resume.pdf"
              download
              className="inline-flex min-h-[52px] items-center rounded-full border border-ivory/30 px-7 text-[15px] text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              Download résumé
            </a>
            </Magnetic>
          </Reveal>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-champagne underline decoration-champagne/40 underline-offset-[6px] transition-colors hover:decoration-champagne"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="text-mist">Vadodara, Gujarat, India</li>
          </ul>
        </div>

        <Stagger className="lg:pt-3">
        <form ref={formRef} action={action} className="flex flex-col gap-6">
          <StaggerItem>
          <label className="flex flex-col text-sm text-mist">
            Your name
            <input name="name" required autoComplete="name" className={`${field} h-14`} />
          </label>
          </StaggerItem>
          <StaggerItem>
          <label className="flex flex-col text-sm text-mist">
            Email
            <input name="email" type="email" required autoComplete="email" className={`${field} h-14`} />
          </label>
          </StaggerItem>
          <StaggerItem>
          <label className="flex flex-col text-sm text-mist">
            Subject (optional)
            <input name="subject" placeholder="A role, a contract, a project" className={`${field} h-14`} />
          </label>
          </StaggerItem>
          <StaggerItem>
          <label className="flex flex-col text-sm text-mist">
            What are you building?
            <textarea name="message" rows={4} required className={`${field} resize-y py-4`} />
          </label>
          </StaggerItem>
          <StaggerItem className="mt-3 flex flex-wrap items-center gap-5">
            <Magnetic>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex min-h-[52px] items-center rounded-full bg-champagne px-8 text-[15px] font-semibold text-night transition-colors hover:bg-champagne-hi disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send message"}
            </button>
            </Magnetic>
            <p aria-live="polite" className="text-sm text-smoke">
              {state.success ? "Thanks, your message is on its way." : ""}
            </p>
          </StaggerItem>
        </form>
        </Stagger>
      </div>
    </section>
  )
}
