import { Reveal } from "@/components/reveal"

const facts = [
  { big: "4+ years", small: "building production software" },
  { big: "Vayana", small: "Software engineer since Jan 2023" },
  { big: "Freelance", small: "Sole engineer for SSIT Finserv since May 2026" },
  { big: "320+", small: "commits on Equitywala this year" },
]

/** The dark "at a glance" band under the hero. */
export function AboutSection() {
  return (
    <section id="about" aria-label="At a glance" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8 px-5 py-10 sm:px-8">
        {facts.map((f, i) => (
          <Reveal key={f.big} delay={i * 0.08}>
            <p className="font-display text-[44px] font-extrabold leading-tight">{f.big}</p>
            <p className="mt-1 text-[15px] text-mist">{f.small}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
