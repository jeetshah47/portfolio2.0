"use client"

import { useActionState, useEffect, useRef } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Send } from "lucide-react"
import { submitContact } from "@/actions/contact"
import { CalButton } from "@/components/cal-button"
import { Reveal } from "@/components/reveal"

const initialState: { success: boolean; error?: string } = { success: false }

const links = [
  { label: "jeetshahajwa@gmail.com", href: "mailto:jeetshahajwa@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jeetworks4/" },
  { label: "GitHub", href: "https://github.com/jeetshah47" },
]

const field =
  "w-full rounded-[14px] border-[1.5px] border-[#3A4562] bg-ink px-4 text-white placeholder:text-[#7D879E] transition-colors focus:border-marigold focus:outline-none"

export function ContactSection() {
  const [state, action, pending] = useActionState(submitContact, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) {
      toast.success("Message sent. I'll get back to you within a day.")
      formRef.current?.reset()
    } else if (state.error) {
      toast.error(state.error)
    }
  }, [state])

  return (
    <section id="contact" className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-5 py-24 sm:px-8 sm:py-28">
        <Reveal className="min-w-0 flex-[1_1_420px]">
          <h2 className="mb-5 font-display text-[clamp(40px,5vw,68px)] font-extrabold leading-none tracking-[-0.035em]">
            Have something that has to work?
          </h2>
          <p className="mb-8 text-lg leading-[1.6] text-[#CBD2E2]">
            I&apos;m open to senior full-time roles and freelance contracts. I usually reply within a day.
          </p>
          <div className="flex flex-col gap-3 text-[17px]">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-fit text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-marigold"
              >
                {l.label}
              </Link>
            ))}
            <p className="text-mist">Vadodara, Gujarat, India</p>
          </div>
          <CalButton className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-white/40 px-6 font-semibold text-white transition-colors hover:border-marigold hover:text-marigold" />
        </Reveal>

        <Reveal className="min-w-0 flex-[1_1_420px]" delay={0.1}>
          <form ref={formRef} action={action} className="flex flex-col gap-4 rounded-[28px] bg-ink-2 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Your name
                <input name="name" required autoComplete="name" className={`${field} min-h-12 font-normal`} />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                Email
                <input name="email" type="email" required autoComplete="email" className={`${field} min-h-12 font-normal`} />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              <span>Subject <span className="font-normal text-mist">(optional)</span></span>
              <input
                name="subject"
                placeholder="A role, a contract, a project"
                className={`${field} min-h-12 font-normal`}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              What are you building?
              <textarea name="message" rows={5} required className={`${field} resize-y py-3 font-normal`} />
            </label>
            <button
              type="submit"
              disabled={pending}
              className="mt-1 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-marigold text-base font-bold text-ink transition-[filter,transform] hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} aria-hidden="true" />
              {pending ? "Sending…" : "Send message"}
            </button>
            <p aria-live="polite" className="text-sm text-mist">
              {state.success ? "Thanks, your message is on its way." : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
